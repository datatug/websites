import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { CHECKS, CUTOVER_REDIRECT_CHECKS, INSTALL_REDIRECT_CHECKS, PRICING_CHECKS, smoke } from '../scripts/post-deploy-smoke.mjs';
import { landingPricing } from './landing-fixture.mjs';

const handoff = '<!doctype html><html><head><title>Continue to DataTug</title></head><body><section data-checkout-handoff></section></body></html>';
const localizedPage = (path) => {
  const lang = path.startsWith('/ru/') ? 'ru' : 'en';
  return `<!doctype html><html lang="${lang}"><head><title>DataTug</title><link rel="canonical" href="https://datatug.io${path}" /></head><body>DataTug</body></html>`;
};
const page = localizedPage('/');
const ruPage = localizedPage('/ru/');
const notFound = '<!doctype html><html lang="en"><head><meta name="robots" content="noindex, nofollow" /></head><body><a href="/">English</a><a href="/ru/">Русский</a></body></html>';

const appPage = '<!doctype html><html lang="en"><head><title>DataTug</title></head><body><sneat-datatug-root></sneat-datatug-root></body></html>';

/**
 * The network of the smoke test: the stand-in site for datatug.io's host, and a stand-in for datatug.app (where the redirect leads), which answers `landing` for the pricing page.
 * Nothing leaves the machine. `seen` records what was asked of datatug.app.
 */
function network(landing = () => [200, 'text/html; charset=utf-8', landingPricing({ pro: 'open' })]) {
  const seen = [];
  const fetchImpl = async (url, init) => {
    const u = new URL(url);
    if (u.hostname !== 'datatug.app') return fetch(url, init);
    seen.push({ url: String(url), redirect: init?.redirect });
    const [status, type, body] = landing(u);
    return new Response(body, { status, headers: { 'content-type': type } });
  };
  return { fetchImpl, seen };
}

/** A stand-in for the deployed site; `overrides` break individual paths. */
function site(overrides = {}) {
  const routes = {
    '/': [200, 'text/html', page],
    '/ru/': [200, 'text/html', ruPage],
    ...Object.fromEntries(['/en/docs/', '/ru/docs/', '/en/docs/quickstart/', '/ru/docs/quickstart/', '/en/ai/', '/ru/ai/', '/en/ai/skills/', '/ru/ai/skills/', '/en/apps/cli/', '/ru/apps/cli/', '/en/install/', '/ru/install/', '/en/built-with/', '/ru/built-with/', '/en/blog/', '/ru/blog/', '/en/agent-instructions/install/', '/ru/agent-instructions/install/'].map((path) => [path, [200, 'text/html', localizedPage(path)]])),
    '/pricing/': [301, 'text/plain', '', { location: 'https://datatug.app/en/pricing/' }],
    '/pricing': [301, 'text/plain', '', { location: 'https://datatug.app/en/pricing/' }],
    '/pricing/?checkout=test': [301, 'text/plain', '', { location: 'https://datatug.app/en/pricing/?checkout=test' }],
    '/pricing/?period=yearly&checkout=test': [301, 'text/plain', '', { location: 'https://datatug.app/en/pricing/?period=yearly&checkout=test' }],
    '/subscribe/': [200, 'text/html', handoff],
    '/pricing/return/': [200, 'text/html', handoff],
    '/install/get-cli': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli' }],
    '/install/get-cli?ref=smoke': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli?ref=smoke' }],
    '/install/get-cli.ps1': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli.ps1' }],
    '/install/get-cli.ps1?ref=smoke': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli.ps1?ref=smoke' }],
    '/compare/': [301, 'text/plain', '', { location: 'https://datatug.app/en/compare/' }],
    '/ways-to-use/': [301, 'text/plain', '', { location: 'https://datatug.app/en/ways-to-use/' }],
    '/knowledge-graph/': [301, 'text/plain', '', { location: 'https://datatug.app/en/knowledge-graph/' }],
    '/terms/': [301, 'text/plain', '', { location: 'https://datatug.app/en/terms/' }],
    '/privacy/': [301, 'text/plain', '', { location: 'https://datatug.app/en/privacy/' }],
    '/apps/web/': [301, 'text/plain', '', { location: 'https://datatug.app/' }],
    '/apps/ios/': [301, 'text/plain', '', { location: 'https://datatug.app/' }],
    '/apps/android/': [301, 'text/plain', '', { location: 'https://datatug.app/' }],
    ...overrides,
  };
  const server = http.createServer((req, res) => {
    const [status, type, body, headers] = routes[req.url] ?? [404, 'text/html', notFound];
    res.writeHead(status, { 'content-type': type, ...headers }).end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}

test('smoke passes against a site that serves the page, the docs, the installer and a real 404', async () => {
  const s = await site();
  try {
    assert.deepEqual(await smoke(s.base, network().fetchImpl), []);
  } finally {
    s.close();
  }
});

test('smoke fails on each kind of mismatch', async () => {
  const cases = {
    'home is an error': { '/': [500, 'text/html', 'oops'] },
    'English docs missing': { '/en/docs/': [404, 'text/html', page] },
    'Russian page fell back to English': { '/ru/ai/': [200, 'text/html', page] },
    'localized page has the wrong canonical URL': { '/en/docs/': [200, 'text/html', localizedPage('/en/docs/quickstart/')] },
    'installer replaced by an HTML page (a catch-all route)': { '/install/get-cli': [200, 'text/html', page] },
    'installer served again from datatug.io (a copy that can go stale)': { '/install/get-cli': [200, 'text/plain', '#!/bin/sh\n'] },
    'installer redirect is temporary': { '/install/get-cli': [302, 'text/plain', '', { location: 'https://datatug.app/install/get-cli' }] },
    'installer redirect has an HTML body': { '/install/get-cli': [301, 'text/html', '<html>moved</html>', { location: 'https://datatug.app/install/get-cli' }] },
    'installer redirect goes to datatug.io again': { '/install/get-cli': [301, 'text/plain', '', { location: 'https://datatug.io/en/install/' }] },
    'installer redirect loses the query string': { '/install/get-cli?ref=smoke': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli' }] },
    'ps1 installer replaced by an HTML page': { '/install/get-cli.ps1': [200, 'text/html', page] },
    'ps1 installer redirects to the shell script': { '/install/get-cli.ps1': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli' }] },
    'ps1 installer redirect is gone': { '/install/get-cli.ps1': [404, 'text/html', notFound] },
    'ps1 installer redirect loses the query string': { '/install/get-cli.ps1?ref=smoke': [301, 'text/plain', '', { location: 'https://datatug.app/install/get-cli.ps1' }] },
    'a missing path answers 200': { '/no-such-page-smoke-check/': [200, 'text/html', page] },
    '404 is missing noindex and bilingual home links': { '/no-such-page-smoke-check/': [404, 'text/html', '<html>not found</html>'] },
  };
  for (const [name, overrides] of Object.entries(cases)) {
    const s = await site(overrides);
    try {
      const failures = await smoke(s.base, network().fetchImpl);
      assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
    } finally {
      s.close();
    }
  }
});

test('smoke reports an unreachable site as a failure', async () => {
  const failures = await smoke('http://127.0.0.1:1', network().fetchImpl);
  assert.equal(failures.length, CHECKS.length + PRICING_CHECKS.length + INSTALL_REDIRECT_CHECKS.length + CUTOVER_REDIRECT_CHECKS.length);
});


test('the pricing redirect is checked: a temporary (302) redirect, a lost query string, the wrong place, a page in place of the redirect and a hand-off page turned into a redirect each fail', async () => {
  const to = 'https://datatug.app/en/pricing/';
  const cases = {
    'a 302 (temporary) instead of a 301': { '/pricing/': [302, 'text/plain', '', { location: to }] },
    'the query string is dropped': { '/pricing/?checkout=test': [301, 'text/plain', '', { location: to }] },
    'the redirect goes to datatug.io again': { '/pricing': [301, 'text/plain', '', { location: 'https://datatug.io/pricing/' }] },
    'the old page is still served': { '/pricing/': [200, 'text/html', page] },
    'the page redirects to the old address of the app': { '/pricing/?period=yearly&checkout=test': [301, 'text/plain', '', { location: 'https://datatug.app/pricing/?period=yearly&checkout=test' }] },
    'the subscribe hand-off became a redirect (it must stay the page with the closed allowlist)': { '/subscribe/': [301, 'text/plain', '', { location: 'https://datatug.app/subscribe/' }] },
    'the return hand-off is missing': { '/pricing/return/': [404, 'text/html', page] },
  };
  for (const [name, overrides] of Object.entries(cases)) {
    const s = await site(overrides);
    try {
      const failures = await smoke(s.base, network().fetchImpl);
      assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
    } finally {
      s.close();
    }
  }
});

test('the redirect is followed: the four old addresses of the pricing page are each asked for at the landing, which must answer with its pricing page', async () => {
  const s = await site();
  const n = network();
  try {
    assert.deepEqual(await smoke(s.base, n.fetchImpl), []);
    assert.deepEqual(n.seen.map((x) => x.url), [
      'https://datatug.app/en/pricing/',
      'https://datatug.app/en/pricing/',
      'https://datatug.app/en/pricing/?checkout=test',
      'https://datatug.app/en/pricing/?period=yearly&checkout=test',
    ]);
    assert.ok(n.seen.every((x) => x.redirect === 'manual'), 'one hop, by hand');
  } finally {
    s.close();
  }
});

test('the landing\'s pricing page is accepted whatever its checkout state: the state is the gate\'s check, before the deploy', async () => {
  for (const pro of ['open', 'closed']) {
    const s = await site();
    try {
      assert.deepEqual(await smoke(s.base, network(() => [200, 'text/html', landingPricing({ pro })]).fetchImpl), [], pro);
    } finally {
      s.close();
    }
  }
});

test('a redirect that leads to anything but the landing\'s pricing page fails, once for each of the four addresses', async () => {
  const cases = {
    'the app\'s page (the app answers 200 on every path it does not know)': () => [200, 'text/html', appPage],
    'a 404': () => [404, 'text/html', 'not found'],
    'another page of the landing': () => [200, 'text/html', landingPricing({ title: 'Terms — DataTug' })],
    'a redirect again': () => [302, 'text/html', ''],
    'not HTML': () => [200, 'application/json', '{}'],
  };
  for (const [name, landing] of Object.entries(cases)) {
    const s = await site();
    try {
      const failures = await smoke(s.base, network(landing).fetchImpl);
      assert.equal(failures.length, 4, `${name}: ${failures.join(' | ')}`);
      assert.match(failures[0], /redirects to https:\/\/datatug\.app\/en\/pricing\/, which is not the landing's pricing page/, name);
    } finally {
      s.close();
    }
  }
});

test('a request to datatug.app that fails is a failure of the check, not a crash', async () => {
  const s = await site();
  try {
    const fetchImpl = async (url, init) => {
      if (new URL(url).hostname === 'datatug.app') throw new Error('getaddrinfo ENOTFOUND datatug.app');
      return fetch(url, init);
    };
    const failures = await smoke(s.base, fetchImpl);
    assert.equal(failures.length, 4);
    assert.match(failures[0], /ENOTFOUND/);
  } finally {
    s.close();
  }
});
