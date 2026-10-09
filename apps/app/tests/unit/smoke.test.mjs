import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { smoke, smokeOnce, staticFileOfBuild, APP_ROOT, INNER_PAGES } from '../../scripts/post-deploy-smoke.mjs';

const headline = '<h1>Any data.<br>Your questions.<br><span>Real answers.</span></h1>';
const english = `<!doctype html><html lang="en"><head><link rel="canonical" href="https://datatug.app/"></head><body>${headline}</body></html>`;
const russian = '<!doctype html><html lang="ru"><body><h1>Любые данные.</h1></body></html>';
const appPage = `<!doctype html><html lang="en"><head><title>DataTug.app</title></head><body class="dark"><sneat-datatug-root></sneat-datatug-root></body></html>`;
const NOINDEX = { 'x-robots-tag': 'noindex' };
/** An inner page as the landing builds it: its title, its own canonical address and one h1. */
const innerPage = (slug, title = INNER_PAGES[slug]) => `<!doctype html><html lang="en"><head><title>${title}</title><link rel="canonical" href="https://datatug.app/en/${slug}/"></head><body><header class="site-header"></header><main><h1>${title}</h1></main></body></html>`;
const innerRoutes = Object.fromEntries(Object.keys(INNER_PAGES).map((slug) => [`/en/${slug}/`, [200, 'text/html', innerPage(slug), NOINDEX]]));

/** A stand-in for datatug.app with the landing in front of the app; `overrides` break individual paths. */
function site(overrides = {}, { root = 'app' } = {}) {
  const routes = {
    '/': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    '/?utm_source=smoke': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    '/en/': [200, 'text/html', english, NOINDEX],
    '/ru/': [200, 'text/html', russian, NOINDEX],
    ...innerRoutes,
    '/en': [308, 'text/plain', '', { location: '/en/' }],
    '/ru': [308, 'text/plain', '', { location: '/ru/' }],
    '/static/_astro/app.css': [200, 'text/css', 'a{}', {}],
    '/robots.txt': [200, 'text/plain', 'User-agent: *\nAllow: /\n', {}],
    '/favicon.svg': [200, 'image/svg+xml', '<svg/>', {}],
    '/favicon.ico': [200, 'image/vnd.microsoft.icon', 'ico', {}],
    '/en/no-such-page/': [404, 'text/html', english, NOINDEX],
    '/ru/no-such-page/': [404, 'text/html', russian, NOINDEX],
    '/static/no-such-file.png': [404, 'text/html', english, NOINDEX],
    '/my': [200, 'text/html', appPage, {}],
    '/home': [200, 'text/html', appPage, {}],
    '/login': [200, 'text/html', appPage, {}],
    '/__/firebase/init.json': [200, 'application/json; charset=utf-8', '{"projectId":"p"}', {}],
    ...overrides,
  };
  const server = http.createServer((req, res) => {
    const [status, type, body, headers] = routes[req.url] ?? [200, 'text/html', appPage, {}]; // anything unknown is the app, as on the real domain
    res.writeHead(status, { 'content-type': type, ...headers }).end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}
/** One pass, quiet: the retry has its own tests below. */
const options = { staticFile: '/static/_astro/app.css', attempts: 1, log: () => {} };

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
    'ways to use is the app (the Worker is not attached)': { '/en/ways-to-use/': [200, 'text/html', appPage, {}] },
    'the knowledge graph is missing (a 404)': { '/en/knowledge-graph/': [404, 'text/html', english, NOINDEX] },
    'compare is another page (the home page)': { '/en/compare/': [200, 'text/html', english, NOINDEX] },
    'terms has no noindex header': { '/en/terms/': [200, 'text/html', innerPage('terms'), {}] },
    'privacy names another canonical address': { '/en/privacy/': [200, 'text/html', innerPage('privacy').replace('/en/privacy/', '/privacy/'), NOINDEX] },
    'terms has two h1': { '/en/terms/': [200, 'text/html', innerPage('terms').replace('</main>', '<h1>again</h1></main>'), NOINDEX] },
    'privacy is in Russian': { '/en/privacy/': [200, 'text/html', innerPage('privacy').replace('lang="en"', 'lang="ru"'), NOINDEX] },
    'a page is untitled': { '/en/compare/': [200, 'text/html', innerPage('compare', 'DataTug'), NOINDEX] },
    '/en does not redirect': { '/en': [200, 'text/html', appPage, {}] },
    '/en redirects elsewhere': { '/en': [308, 'text/plain', '', { location: '/ru/' }] },
    '/ru does not redirect (the app answers it)': { '/ru': [200, 'text/html', appPage, {}] },
    '/ru redirects elsewhere': { '/ru': [308, 'text/plain', '', { location: '/en/' }] },
    'a static file is HTML (the app answers it)': { '/static/_astro/app.css': [200, 'text/html', appPage, {}] },
    'a static file is missing': { '/static/_astro/app.css': [404, 'text/html', appPage, {}] },
    'robots.txt is the app\'s page': { '/robots.txt': [200, 'text/html', appPage, {}] },
    'the favicon is the app\'s page': { '/favicon.svg': [200, 'text/html', appPage, {}] },
    'favicon.ico is the app\'s page': { '/favicon.ico': [200, 'text/html', appPage, {}] },
    'a missing page answers 200': { '/en/no-such-page/': [200, 'text/html', english, NOINDEX] },
    'a missing page under /ru/ answers 200': { '/ru/no-such-page/': [200, 'text/html', russian, NOINDEX] },
    'a missing page under /ru/ is the English 404': { '/ru/no-such-page/': [404, 'text/html', english, NOINDEX] },
    'a missing file under /static/ answers 200 (the app)': { '/static/no-such-file.png': [200, 'text/html', appPage, {}] },
    'the app lost its page': { '/my': [200, 'text/html', english, NOINDEX] },
    'the app\'s start page is gone': { '/home': [200, 'text/html', english, NOINDEX] },
    'the app\'s sign-in page is gone': { '/login': [404, 'text/html', english, NOINDEX] },
    'the root is no longer the app\'s (and --root-is-landing is not passed)': { '/': [200, 'text/html', english, NOINDEX] },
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
  assert.equal((await run({}, { indexable: true })).length, 7, '/en/, /ru/ and the five inner pages still say noindex');
  const clean = { '/en/': [200, 'text/html', english, {}], '/ru/': [200, 'text/html', russian, {}], '/en/no-such-page/': [404, 'text/html', russian, {}], ...Object.fromEntries(Object.keys(INNER_PAGES).map((slug) => [`/en/${slug}/`, [200, 'text/html', innerPage(slug), {}]])) };
  // (the 404 pages stay noindex on an indexable build too, but the smoke test does not look at them)
  assert.deepEqual(await run(clean, { indexable: true }), []);
});

test('smoke reports an unreachable site as failures, not as a crash', async () => {
  const failures = await smoke('http://127.0.0.1:1', options);
  assert.equal(failures.length, 21);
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

test('a failure of an app-side check says that the app is another repository\'s', async () => {
  const failures = await run({ '/my': [200, 'text/html', english, NOINDEX] });
  assert.match(failures[0], /^\/my: .*datatug\/datatug-apps/);
  const own = await run({ '/robots.txt': [200, 'text/html', appPage, {}] });
  assert.doesNotMatch(own[0], /datatug-apps/);
});

test('a fetch that hangs is a failure after the timeout, not a stuck job', async () => {
  const hang = (url, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(new Error('timed out'))));
  const failures = await smokeOnce('http://127.0.0.1:1', { ...options, timeoutMs: 20 }, hang);
  assert.equal(failures.length, 21);
  assert.ok(failures.every((f) => /timed out/.test(f)));
});

// ---- wait and retry: the routes of a first deploy take a while to reach the edge ----

/** A fetch that answers the landing's paths with the app's page for the first `n` passes (each pass asks `/en/` once), then as the real stand-in does. */
function routesArriveAfter(n) {
  let passes = 0;
  const landing = /^\/(en|ru|static|robots\.txt|favicon)/;
  return async (url, init) => {
    const u = new URL(url);
    if (u.pathname === '/en/') passes++;
    if (passes <= n && landing.test(u.pathname)) return new Response(appPage, { status: 200, headers: { 'content-type': 'text/html' } });
    return fetch(url, init);
  };
}
const retryOptions = (extra = {}) => ({ staticFile: '/static/_astro/app.css', delayMs: 10_000, ...extra });

test('retry: routes that reach the edge on the third pass pass the run on attempt 3, and it says so', async () => {
  const s = await site();
  const lines = [];
  const sleeps = [];
  try {
    const failures = await smoke(s.base, retryOptions({ attempts: 5, log: (l) => lines.push(l), sleep: async (ms) => sleeps.push(ms) }), routesArriveAfter(2));
    assert.deepEqual(failures, []);
  } finally {
    s.close();
  }
  assert.ok(lines.includes('passed on attempt 3 of 5'), lines.join('\n'));
  assert.deepEqual(sleeps, [10_000, 10_000], 'it waited between the failed attempts, and not after the one that passed');
  assert.equal(lines.filter((l) => /^attempt \d of 5: \d+ check\(s\) failed/.test(l)).length, 2);
  assert.ok(!lines.some((l) => /^ok /.test(l)), 'the lines of attempts that failed are not printed');
});

test('retry: a run that passes first time does not wait', async () => {
  const s = await site();
  const lines = [];
  const sleeps = [];
  try {
    assert.deepEqual(await smoke(s.base, retryOptions({ attempts: 5, log: (l) => lines.push(l), sleep: async (ms) => sleeps.push(ms) })), []);
  } finally {
    s.close();
  }
  assert.deepEqual(sleeps, []);
  assert.ok(lines.includes('passed on attempt 1 of 5'));
});

test('retry: it fails only when the LAST attempt fails, with that attempt\'s failures', async () => {
  const s = await site();
  const lines = [];
  const sleeps = [];
  let failures;
  try {
    failures = await smoke(s.base, retryOptions({ attempts: 4, log: (l) => lines.push(l), sleep: async (ms) => sleeps.push(ms) }), routesArriveAfter(99));
  } finally {
    s.close();
  }
  assert.ok(failures.length >= 5, failures.join(' | '));
  assert.ok(failures.some((f) => f.startsWith('/en/:')));
  assert.equal(sleeps.length, 3, 'four attempts, three waits');
  assert.ok(lines.includes('failed on the last attempt (4 of 4)'));
});

test('retry: the defaults are about two minutes (13 attempts, 10 seconds apart), and --attempts 1 is a single pass', async () => {
  const sleeps = [];
  const failures = await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', log: () => {}, sleep: async (ms) => sleeps.push(ms), timeoutMs: 50 });
  assert.equal(failures.length, 21);
  assert.equal(sleeps.length, 12);
  assert.ok(sleeps.every((ms) => ms === 10_000));
  assert.equal(sleeps.length * 10, 120, 'two minutes of waiting');
  sleeps.length = 0;
  await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', log: () => {}, sleep: async (ms) => sleeps.push(ms), attempts: 1, timeoutMs: 50 });
  assert.deepEqual(sleeps, []);
});

test('--bare-root-is-landing: the bare / must be the English home page with the canonical https://datatug.app/; the query-string root is not looked at', async () => {
  const bare = { bareRootIsLanding: true };
  assert.deepEqual(await run({}, bare, { root: 'landing' }), []);
  // the exact route matches the bare root only: with a query string the app still answers, and that is fine
  assert.deepEqual(await run({ '/?utm_source=smoke': [200, 'text/html', appPage, {}] }, bare, { root: 'landing' }), []);
  // the app still answering the bare root is a failure, and so is a home page without the canonical address
  const app = await run({}, bare, { root: 'app' });
  assert.equal(app.length, 1, app.join(' | '));
  assert.ok(app[0].startsWith('/:'));
  const noCanonical = await run({ '/': [200, 'text/html', english.replace('<link rel="canonical" href="https://datatug.app/">', ''), NOINDEX] }, bare, { root: 'landing' });
  assert.equal(noCanonical.length, 1, noCanonical.join(' | '));
  assert.match(noCanonical[0], /canonical/);
  const wrong = await run({ '/': [200, 'text/html', english.replace('https://datatug.app/', 'https://datatug.app/en/'), NOINDEX] }, bare, { root: 'landing' });
  assert.equal(wrong.length, 1);
  // --root-is-landing is unchanged: it still wants the query-string root too
  assert.equal((await run({ '/?utm_source=smoke': [200, 'text/html', appPage, {}] }, { rootIsLanding: true }, { root: 'landing' })).length, 1);
});
