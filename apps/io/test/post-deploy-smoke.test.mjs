import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { smoke } from '../scripts/post-deploy-smoke.mjs';

const installer = readFileSync(fileURLToPath(new URL('../public/install/get-cli', import.meta.url)), 'utf8');
const page = '<!doctype html><html><head><title>DataTug</title></head><body>DataTug</body></html>';

/** A stand-in for the deployed site; `overrides` break individual paths. */
function site(overrides = {}) {
  const routes = {
    '/': [200, 'text/html', page],
    '/docs/': [200, 'text/html', page],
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
    assert.deepEqual(await smoke(s.base), []);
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
      const failures = await smoke(s.base);
      assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
    } finally {
      s.close();
    }
  }
});

test('smoke reports an unreachable site as a failure', async () => {
  const failures = await smoke('http://127.0.0.1:1');
  assert.equal(failures.length, 4);
});
