import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// The install scripts live on datatug.app (apps/app/public/install is the one source). datatug.io/install/get-cli and get-cli.ps1 are in
// the CLI's older READMEs, blog posts and shell history, so they must redirect for ever. This test asks the real Workers Assets router
// (`wrangler dev` over dist/) rather than trusting the _redirects file: status, Location, query string, body and content type.
const root = fileURLToPath(new URL('..', import.meta.url));
const built = existsSync(new URL('../dist/_redirects', import.meta.url));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');

const freePort = () => new Promise((resolve, reject) => {
  const s = createServer();
  s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
  s.on('error', reject);
});

async function startWrangler() {
  const port = await freePort();
  const wrangler = join(dirname(createRequire(import.meta.url).resolve('wrangler/package.json')), 'bin', 'wrangler.js');
  const child = spawn(process.execPath, [wrangler, 'dev', '--ip', '127.0.0.1', '--port', String(port)], {
    cwd: root,
    detached: true, // its own process group, so the whole tree (wrangler and workerd) can be stopped
    env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false', NO_COLOR: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let log = '';
  child.stdout.on('data', (d) => (log += d));
  child.stderr.on('data', (d) => (log += d));
  const stop = () => new Promise((resolve) => {
    const done = () => { child.stdout.destroy(); child.stderr.destroy(); resolve(); };
    if (child.exitCode !== null) return done();
    child.once('exit', done);
    for (const [signal, after] of [['SIGTERM', 0], ['SIGKILL', 5000]]) setTimeout(() => { try { process.kill(-child.pid, signal); } catch { /* already gone */ } }, after).unref();
  });
  const base = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 90_000;
  for (;;) {
    if (child.exitCode !== null) throw new Error(`wrangler dev exited early:\n${log}`);
    if (Date.now() > deadline) { await stop(); throw new Error(`wrangler dev did not start in 90 s:\n${log}`); }
    try { await fetch(`${base}/`, { redirect: 'manual' }); break; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  return { base, stop };
}

test('datatug.io/install/get-cli and get-cli.ps1 answer 301 to datatug.app, query string kept, no body, never HTML', { skip: built ? false : 'dist/ not built (run `pnpm build`)', timeout: 120_000 }, async () => {
  const site = await startWrangler();
  try {
    for (const name of ['get-cli', 'get-cli.ps1']) {
      for (const query of ['', '?ref=readme', '?a=1&b=two%20words']) {
        const r = await fetch(`${site.base}/install/${name}${query}`, { redirect: 'manual' });
        const label = `${name}${query}`;
        assert.equal(r.status, 301, label);
        assert.equal(r.headers.get('location'), `https://datatug.app/install/${name}${query}`, label);
        assert.doesNotMatch(r.headers.get('content-type') ?? '', /html/i, label);
        assert.equal(await r.text(), '', `${label}: an empty body`);
      }
      // a method other than GET is a redirect too (301 is what the other rules of this site use; the installers are only ever fetched with GET)
      const head = await fetch(`${site.base}/install/${name}`, { method: 'HEAD', redirect: 'manual' });
      assert.equal(head.status, 301, `HEAD ${name}`);
    }
    // the redirect is the whole story: nothing else under /install/get-cli* is a script
    const other = await fetch(`${site.base}/install/get-cli.sh`, { redirect: 'manual' });
    assert.equal(other.status, 404);
  } finally {
    await site.stop();
  }
});
