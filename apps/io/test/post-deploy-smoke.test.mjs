import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { smoke } from '../scripts/post-deploy-smoke.mjs';

const installer = readFileSync(fileURLToPath(new URL('../public/install/get-cli', import.meta.url)), 'utf8');
const pricing = (armed = false) => '<html><title>Pricing</title>' + ['pro', 'business'].flatMap((plan) => ['monthly', 'yearly'].map((period) => plan === 'pro' && armed ? `<a data-plan="${plan}" data-period="${period}" data-subscribe="available" href="https://datatug.app/subscribe?plan=pro&amp;period=${period}">Subscribe</a>` : `<button data-plan="${plan}" data-period="${period}" data-subscribe="unavailable" disabled>Unavailable</button>`)).join('') + '</html>';
const page = '<!doctype html><html><head><title>DataTug</title></head><body>DataTug</body></html>';

/** A stand-in for the deployed site; `overrides` break individual paths. */
function site(overrides = {}) {
  const routes = {
    '/': [200, 'text/html', page],
    '/docs/': [200, 'text/html', page],
    '/pricing/': [200, 'text/html', pricing()],
    '/install/get-cli': [200, 'application/octet-stream', installer],
    ...overrides,
  };
  const server = http.createServer((req, res) => {
    const [status, type, body] = routes[req.url] ?? [404, 'text/html', '<html>not found</html>'];
    res.writeHead(status, { 'content-type': type }).end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}

test('smoke passes against a site that serves the page, the docs, the installer and a real 404', async () => {
  const s = await site();
  try {
    assert.deepEqual(await smoke(s.base, fetch, pricing()), []);
  } finally {
    s.close();
  }
});

test('smoke fails on each kind of mismatch', async () => {
  const cases = {
    'home is an error': { '/': [500, 'text/html', 'oops'] },
    'docs missing': { '/docs/': [404, 'text/html', page] },
    'installer replaced by an HTML page (a catch-all route)': { '/install/get-cli': [200, 'text/html', page] },
    'installer stale': { '/install/get-cli': [200, 'text/plain', installer + '\n# old'] },
    'a missing path answers 200': { '/no-such-page-smoke-check/': [200, 'text/html', page] },
  };
  for (const [name, overrides] of Object.entries(cases)) {
    const s = await site(overrides);
    try {
      const failures = await smoke(s.base, fetch, pricing());
      assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
    } finally {
      s.close();
    }
  }
});

test('smoke reports an unreachable site as a failure', async () => {
  const failures = await smoke('http://127.0.0.1:1', fetch, pricing());
  assert.equal(failures.length, 5);
});


test('pricing smoke accepts either activation state only when it matches the built artifact', async () => {
  for (const armed of [false, true]) {
    const s = await site({ '/pricing/': [200, 'text/html', pricing(armed)] });
    try {
      assert.deepEqual(await smoke(s.base, fetch, pricing(armed)), []);
      const failures = await smoke(s.base, fetch, pricing(!armed));
      assert.equal(failures.length, 1);
      assert.match(failures[0], /checkout controls differ/);
    } finally { s.close(); }
  }
});

test('pricing smoke rejects wrong destinations, missing controls, redirects and non-HTML', async () => {
  for (const route of [
    [200, 'text/html', pricing(true).replaceAll('datatug.app', 'example.com')],
    [200, 'text/html', page],
    [302, 'text/html', pricing(true)],
    [200, 'application/json', pricing(true)],
    [200, 'text/html', pricing(true).replace('data-plan="business"', 'data-plan="enterprise"')],
  ]) {
    const s = await site({ '/pricing/': route });
    try { assert.equal((await smoke(s.base, fetch, pricing(true))).length, 1); }
    finally { s.close(); }
  }
});

test('pricing smoke fails closed when the local pricing artifact has no controls', async () => {
  const s = await site();
  try { assert.match((await smoke(s.base, fetch, page))[0], /invalid or missing local build/); }
  finally { s.close(); }
});
