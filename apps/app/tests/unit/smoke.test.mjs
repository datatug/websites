import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { smoke, staticFileOfBuild, APP_ROOT } from '../../scripts/post-deploy-smoke.mjs';

const headline = '<h1>Any data.<br>Your questions.<br><span>Real answers.</span></h1>';
const english = `<!doctype html><html lang="en"><head><link rel="canonical" href="https://datatug.app/"></head><body>${headline}</body></html>`;
const russian = '<!doctype html><html lang="ru"><body><h1>Любые данные.</h1></body></html>';
const appPage = `<!doctype html><html lang="en"><head><title>DataTug.app</title></head><body class="dark"><sneat-datatug-root></sneat-datatug-root></body></html>`;
const NOINDEX = { 'x-robots-tag': 'noindex' };

/** A stand-in for datatug.app with the landing in front of the app; `overrides` break individual paths. */
function site(overrides = {}, { root = 'app' } = {}) {
  const routes = {
    '/': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    '/?utm_source=smoke': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    '/en/': [200, 'text/html', english, NOINDEX],
    '/ru/': [200, 'text/html', russian, NOINDEX],
    '/en': [308, 'text/plain', '', { location: '/en/' }],
    '/static/_astro/app.css': [200, 'text/css', 'a{}', {}],
    '/robots.txt': [200, 'text/plain', 'User-agent: *\nAllow: /\n', {}],
    '/favicon.svg': [200, 'image/svg+xml', '<svg/>', {}],
    '/en/no-such-page/': [404, 'text/html', russian, NOINDEX],
    '/my': [200, 'text/html', appPage, {}],
    '/__/firebase/init.json': [200, 'application/json; charset=utf-8', '{"projectId":"p"}', {}],
    ...overrides,
  };
  const server = http.createServer((req, res) => {
    const [status, type, body, headers] = routes[req.url] ?? [200, 'text/html', appPage, {}]; // anything unknown is the app, as on the real domain
    res.writeHead(status, { 'content-type': type, ...headers }).end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}
const options = { staticFile: '/static/_astro/app.css' };

async function run(overrides, o = {}, siteOptions) {
  const s = await site(overrides, siteOptions);
  try {
    return await smoke(s.base, { ...options, ...o });
  } finally {
    s.close();
  }
}

test('smoke passes against a domain where the landing answers its paths and the app answers the rest', async () => {
  assert.deepEqual(await run({}), []);
});

test('smoke fails on each kind of mismatch, and only on that one', async () => {
  const cases = {
    '/en/ is the app (the Worker is not attached)': { '/en/': [200, 'text/html', appPage, {}] },
    '/en/ has no noindex header': { '/en/': [200, 'text/html', english, {}] },
    '/en/ lost its headline': { '/en/': [200, 'text/html', english.replace('Real answers.', ''), NOINDEX] },
    '/ru/ is English': { '/ru/': [200, 'text/html', english.replace('lang="en"', 'lang="ru"'), NOINDEX] },
    '/en does not redirect': { '/en': [200, 'text/html', appPage, {}] },
    '/en redirects elsewhere': { '/en': [308, 'text/plain', '', { location: '/ru/' }] },
    'a static file is HTML (the app answers it)': { '/static/_astro/app.css': [200, 'text/html', appPage, {}] },
    'a static file is missing': { '/static/_astro/app.css': [404, 'text/html', appPage, {}] },
    'robots.txt is the app\'s page': { '/robots.txt': [200, 'text/html', appPage, {}] },
    'the favicon is the app\'s page': { '/favicon.svg': [200, 'text/html', appPage, {}] },
    'a missing page answers 200': { '/en/no-such-page/': [200, 'text/html', english, NOINDEX] },
    'the app lost its page': { '/my': [200, 'text/html', english, NOINDEX] },
    'the sign-in helper is HTML': { '/__/firebase/init.json': [200, 'text/html', appPage, {}] },
    'the sign-in helper is not JSON': { '/__/firebase/init.json': [200, 'application/json', 'nope', {}] },
  };
  for (const [name, overrides] of Object.entries(cases)) {
    const failures = await run(overrides);
    assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
  }
});

test('the app\'s marker is the root element of the live app\'s page', () => {
  assert.equal(APP_ROOT, '<sneat-datatug-root');
});

test('--root-is-landing: / and /?utm_source=smoke must be the English home page, which the app\'s page is not', async () => {
  assert.deepEqual(await run({}, { rootIsLanding: true }, { root: 'landing' }), []);
  const failures = await run({}, { rootIsLanding: true }, { root: 'app' });
  assert.equal(failures.length, 2, failures.join(' | '));
  assert.ok(failures.some((f) => f.startsWith('/:')) && failures.some((f) => f.startsWith('/?utm_source=smoke:')));
  // without the flag the root is not looked at at all: the app may still own it
  assert.deepEqual(await run({}, {}, { root: 'app' }), []);
});

test('--indexable expects the opposite: no noindex header anywhere', async () => {
  assert.equal((await run({}, { indexable: true })).length, 2, '/en/ and /ru/ still say noindex');
  const clean = { '/en/': [200, 'text/html', english, {}], '/ru/': [200, 'text/html', russian, {}], '/en/no-such-page/': [404, 'text/html', russian, {}] };
  assert.deepEqual(await run(clean, { indexable: true }), []);
});

test('smoke reports an unreachable site as failures, not as a crash', async () => {
  const failures = await smoke('http://127.0.0.1:1', options);
  assert.equal(failures.length, 9);
});

test('smoke names a file of the build under /static/, and fails if it has none to ask for', async () => {
  assert.match(staticFileOfBuild() ?? '/static/_astro/none.css', /^\/static\/_astro\/.+\.css$/);
  assert.equal(staticFileOfBuild('/nonexistent/dist/'), undefined);
  const s = await site();
  try {
    const failures = await smoke(s.base, { staticFile: null });
    assert.deepEqual(failures, ['no file of this build under /static/ to ask for (is dist/ built?)']);
  } finally {
    s.close();
  }
});
