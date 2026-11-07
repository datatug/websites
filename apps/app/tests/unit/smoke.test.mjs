import assert from 'node:assert/strict';
import http from 'node:http';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { smoke, smokeOnce, staticFileOfBuild, APP_ROOT, INNER_PAGES, landingPageError, parseArgs, pricingCheckoutState, pricingControlsOfBuild } from '../../scripts/post-deploy-smoke.mjs';
import { PAGES } from '../../scripts/zone-config.mjs';
import { PAGES as RULE_PAGES } from '../../scripts/zone-rules.mjs';
import { LOCALES } from '../../locales.mjs';

const headline = '<h1>Query multiple<br>databases<br><span>at once.</span></h1>';
const english = `<!doctype html><html lang="en"><head><link rel="canonical" href="https://datatug.app/"></head><body>${headline}</body></html>`;
const russian = '<!doctype html><html lang="ru"><body><h1>Любые данные.</h1></body></html>';
const appPage = `<!doctype html><html lang="en"><head><title>DataTug.app</title></head><body class="dark"><sneat-datatug-root></sneat-datatug-root></body></html>`;
const NOINDEX = { 'x-robots-tag': 'noindex' };
/** An inner page as the landing builds it: its title, its own canonical address and one h1. */
const innerPage = (slug, title = INNER_PAGES[slug]) => `<!doctype html><html lang="en"><head><title>${title}</title><link rel="canonical" href="https://datatug.app/en/${slug}/"></head><body><header class="site-header"></header><main><h1>${title}</h1></main></body></html>`;
/** The pricing page's checkout controls, unarmed (as a build without the arm makes them): a disabled button for each period of each paid plan. */
const controlsHtml = (armed = false) => ['pro', 'business'].flatMap((plan) => ['monthly', 'yearly'].map((period) => (plan === 'pro' && armed
  ? `<a class="btn btn-primary" href="https://datatug.app/subscribe?plan=pro&amp;period=${period}" data-subscribe="available" data-plan="pro" data-period="${period}">Subscribe ${period}</a>`
  : `<button type="button" class="btn btn-soon" data-subscribe="unavailable" data-plan="${plan}" data-period="${period}" disabled>Unavailable</button>`))).join('');
const pricingPage = (armed = false) => innerPage('pricing').replace('</main>', `${controlsHtml(armed)}</main>`);
const PRICING_CONTROLS = pricingCheckoutState(pricingPage());
/** The demo's landing page as the landing builds it: its language, and the button to the app's short opening address. */
const demoPage = (lang) => `<!doctype html><html lang="${lang}"><body><h1>${lang === 'ru' ? 'DataTug на настоящем проекте' : 'See DataTug on a real project'}</h1><a class="demo-cta" href="https://datatug.app/demo/start" data-demo-cta>Open</a></body></html>`;
const demoRoutes = {
  '/demo': [302, 'text/plain', '', { location: '/en/demo/' }],
  '/en/demo/': [200, 'text/html', demoPage('en'), NOINDEX],
  '/ru/demo/': [200, 'text/html', demoPage('ru'), NOINDEX],
};
const innerRoutes = Object.fromEntries(Object.keys(INNER_PAGES).map((slug) => [`/en/${slug}/`, [200, 'text/html', slug === 'pricing' ? pricingPage() : innerPage(slug), NOINDEX]]));

/** A stand-in for datatug.app with the landing in front of the app; `overrides` break individual paths. */
function site(overrides = {}, { root = 'app' } = {}) {
  const localeRoutes = Object.fromEntries(LOCALES.flatMap((l) => [
    [`/${l}/`, [200, 'text/html', l === 'ru' ? russian : english, NOINDEX]],
    [`/${l}`, [308, 'text/plain', '', { location: `/${l}/` }]],
    [`/${l}/no-such-page/`, [404, 'text/html', l === 'ru' ? russian : english, NOINDEX]],
  ]));
  const routes = {
    '/': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    '/?utm_source=smoke': root === 'landing' ? [200, 'text/html', english, NOINDEX] : [200, 'text/html', appPage, {}],
    ...localeRoutes,
    ...innerRoutes,
    ...demoRoutes,
    '/static/_astro/app.css': [200, 'text/css', 'a{}', {}],
    '/robots.txt': [200, 'text/plain', 'User-agent: *\nAllow: /\n\nSitemap: https://datatug.app/sitemap-index.xml\n', {}],
    '/llms.txt': [200, 'text/plain; charset=utf-8', '# DataTug.app\n\n> DataTug is a data exploration tool.\n\n- [Home](https://datatug.app/)\n', {}],
    '/get-cli': [200, 'text/plain; charset=utf-8', '#!/bin/sh\nmain() { :; }\nmain "$@"\n', { 'x-robots-tag': 'noindex, nofollow' }],
    '/get-cli.ps1': [200, 'text/plain; charset=utf-8', '# Install an official DataTug CLI release\nfunction Install-DataTugCli {}\n\nInstall-DataTugCli\n', { 'x-robots-tag': 'noindex, nofollow' }],
    '/run-cli': [200, 'text/plain; charset=utf-8', '#!/bin/sh\nmain() { :; }\nmain "$@"\n', { 'x-robots-tag': 'noindex, nofollow' }],
    '/run-cli.ps1': [200, 'text/plain; charset=utf-8', '# Run the DataTug CLI\nfunction Invoke-DataTugCli {}\n\nInvoke-DataTugCli @args\n', { 'x-robots-tag': 'noindex, nofollow' }],
    '/install/get-cli': [301, 'text/plain', '', { location: '/get-cli' }],
    '/install/get-cli.ps1': [301, 'text/plain', '', { location: '/get-cli.ps1' }],
    '/install/no-such-script': [404, 'text/plain; charset=utf-8', 'datatug install: not found', { 'x-robots-tag': 'noindex, nofollow' }],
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
    const origin = `http://${req.headers.host}`;
    const resolved = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k, String(v).replace('@BASE@', origin)]));
    res.writeHead(status, { 'content-type': type, ...resolved }).end(body);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}
/** One pass, quiet: the retry has its own tests below. */
const options = { staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, attempts: 1, log: () => {} };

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
    '/en/ lost its headline': { '/en/': [200, 'text/html', english.replace('at once.', ''), NOINDEX] },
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
    'the install script is the app\'s page': { '/get-cli': [200, 'text/html', appPage, {}] },
    'the install script is served as octet-stream': { '/get-cli': [200, 'application/octet-stream', '', {}] },
    'the install script is cut short': { '/get-cli': [200, 'text/plain', '#!/bin/sh\nmain() {', { 'x-robots-tag': 'noindex' }] },
    'the PowerShell script is indexable': { '/get-cli.ps1': [200, 'text/plain', '# Install an official DataTug CLI release\nfunction Install-DataTugCli {}\n\nInstall-DataTugCli\n', {}] },
    'the run script is the app\'s page (the exact route is missing)': { '/run-cli': [200, 'text/html', appPage, {}] },
    'the PowerShell run script is the install script': { '/run-cli.ps1': [200, 'text/plain', '# Install an official DataTug CLI release\nfunction Install-DataTugCli {}\n\nInstall-DataTugCli\n', { 'x-robots-tag': 'noindex' }] },
    'the old install address serves the script again': { '/install/get-cli': [200, 'text/plain', '#!/bin/sh\nmain "$@"\n', { 'x-robots-tag': 'noindex' }] },
    'the old install address redirects temporarily': { '/install/get-cli': [302, 'text/plain', '', { location: '/get-cli' }] },
    'the old PowerShell address redirects to the shell script': { '/install/get-cli.ps1': [301, 'text/plain', '', { location: '/get-cli' }] },
    'a miss under /install/ is the HTML 404 page': { '/install/no-such-script': [404, 'text/plain', '<!doctype html><html></html>', {}] },
    'a miss under /install/ is the app\'s page': { '/install/no-such-script': [200, 'text/html', appPage, {}] },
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
    // the demo's landing page (founder 2026-10-24)
    'bare /demo is the app (the exact route is missing)': { '/demo': [200, 'text/html', appPage, {}] },
    'bare /demo redirects to the app\'s /demo/start': { '/demo': [302, 'text/plain', '', { location: '/demo/start' }] },
    '/en/demo/ is the app': { '/en/demo/': [200, 'text/html', appPage, {}] },
    '/en/demo/ lost its button to /demo/start': { '/en/demo/': [200, 'text/html', demoPage('en').replace('/demo/start', '/demo'), NOINDEX] },
    '/ru/demo/ is English': { '/ru/demo/': [200, 'text/html', demoPage('en').replace('lang="en"', 'lang="ru"'), NOINDEX] },
    '/ru/demo/ is missing (a 404)': { '/ru/demo/': [404, 'text/html', russian, NOINDEX] },
    '/demo with a query string is the landing (a rule or route took the hand-off from the app)': { '/demo?utm_source=smoke': [302, 'text/plain', '', { location: '/en/demo/' }] },
    '/demo/start is not the app': { '/demo/start': [404, 'text/html', english, NOINDEX] },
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
  assert.equal((await run({}, { indexable: true })).length, 10, "/en/, /ru/, the six inner pages and the two demo pages still say noindex");
  const clean = { '/en/': [200, 'text/html', english, {}], '/ru/': [200, 'text/html', russian, {}], '/en/no-such-page/': [404, 'text/html', russian, {}], ...Object.fromEntries(Object.keys(INNER_PAGES).map((slug) => [`/en/${slug}/`, [200, 'text/html', (slug === 'pricing' ? pricingPage() : innerPage(slug)), {}]])), '/en/demo/': [200, 'text/html', demoPage('en'), {}], '/ru/demo/': [200, 'text/html', demoPage('ru'), {}] };
  // (the 404 pages stay noindex on an indexable build too, but the smoke test does not look at them)
  assert.deepEqual(await run(clean, { indexable: true }), []);
});

test('smoke reports an unreachable site as failures, not as a crash', async () => {
  const failures = await smoke('http://127.0.0.1:1', options);
  assert.equal(failures.length, 36);
});

test('smoke names a file of the build under /static/, and fails if it has none to ask for', async () => {
  assert.match(staticFileOfBuild() ?? '/static/_astro/none.css', /^\/static\/_astro\/.+\.css$/);
  assert.equal(staticFileOfBuild('/nonexistent/dist/'), undefined);
  const s = await site();
  try {
    const failures = await smoke(s.base, { staticFile: null, pricingControls: PRICING_CONTROLS, attempts: 1, log: () => {} });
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
  assert.equal(failures.length, 36);
  assert.ok(failures.every((f) => /timed out/.test(f)));
});

// ---- wait and retry: the routes of a first deploy take a while to reach the edge ----

/** A fetch that answers the landing's paths with the app's page for the first `n` passes (each pass asks `/en/` once), then as the real stand-in does. */
function routesArriveAfter(n) {
  let passes = 0;
  const landing = /^\/(en|ru|static|install|robots\.txt|favicon)/;
  return async (url, init) => {
    const u = new URL(url);
    if (u.pathname === '/en/') passes++;
    if (passes <= n && landing.test(u.pathname)) return new Response(appPage, { status: 200, headers: { 'content-type': 'text/html' } });
    return fetch(url, init);
  };
}
const retryOptions = (extra = {}) => ({ staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, delayMs: 10_000, ...extra });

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
  const failures = await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, log: () => {}, sleep: async (ms) => sleeps.push(ms), timeoutMs: 50 });
  assert.equal(failures.length, 36);
  assert.equal(sleeps.length, 12);
  assert.ok(sleeps.every((ms) => ms === 10_000));
  assert.equal(sleeps.length * 10, 120, 'two minutes of waiting');
  sleeps.length = 0;
  await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, log: () => {}, sleep: async (ms) => sleeps.push(ms), attempts: 1, timeoutMs: 50 });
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


// ---- the zone rules' checks, each behind its own flag ----

const redirect = (location) => [301, 'text/plain', '', { location }];
/** The routes a domain with every zone rule applied adds (the app answers everything else). */
function withRules() {
  const routes = {
    '/?utm_source=smoke': redirect('@BASE@/en/?utm_source=smoke'),
    '/en/?utm_source=smoke': [200, 'text/html', english, NOINDEX],
    ...Object.fromEntries(LOCALES.map((l) => [`/${l}?x=1`, redirect(`@BASE@/${l}/?x=1`)])),
    '/home?utm_source=smoke': redirect('@BASE@/home?utm_source=smoke'),
    '/smoke?utm_source=smoke': redirect('@BASE@/demo/start?utm_source=smoke'),
  };
  for (const name of PAGES) {
    routes[`/en/${name}/`] = [200, 'text/html', name === 'pricing' ? pricingPage() : innerPage(name), NOINDEX]; // the landing's page the rule sends to: one of the inner pages (every name in PAGES is one, tested below)
    for (const from of [`/${name}`, `/${name}/`]) routes[from] = redirect(`@BASE@/en/${name}/`);
    for (const from of [`/${name}?x=1`, `/${name}/?x=1`]) routes[from] = redirect(`@BASE@/en/${name}/?x=1`);
  }
  return routes;
}
const flagged = (extra = {}, siteOpts = { root: 'landing' }) => ({ overrides: { ...withRules(), ...extra }, siteOpts });
async function runWith(flags, extra = {}) {
  const { overrides, siteOpts } = flagged(extra);
  const s = await site(overrides, siteOpts);
  try {
    return await smoke(s.base, { ...options, wwwBase: s.base, demoBase: s.base, bareRootIsLanding: true, ...flags });
  } finally {
    s.close();
  }
}

test('the zone-rule flags are off by default: a domain without the rules passes, and the checks are not even asked for', async () => {
  const asked = [];
  const s = await site({}, { root: 'landing' });
  try {
    const failures = await smoke(s.base, { ...options, bareRootIsLanding: true }, (u, i) => (asked.push(new URL(u).pathname + new URL(u).search), fetch(u, i)));
    assert.deepEqual(failures, []);
  } finally {
    s.close();
  }
  for (const p of ['/en?x=1', '/terms', '/?utm_source=smoke', '/home?utm_source=smoke']) assert.ok(!asked.includes(p), p);
});

test('--root-fallback: /?utm_source=smoke redirects ONCE to /en/ with the query string, which is the home page', async () => {
  assert.deepEqual(await runWith({ rootFallback: true }), []);
  const cases = {
    'the app still answers the root with a query string (the rule is missing)': { '/?utm_source=smoke': [200, 'text/html', appPage, {}] },
    'the query string is dropped': { '/?utm_source=smoke': redirect('@BASE@/en/') },
    'it redirects to the wrong page': { '/?utm_source=smoke': redirect('@BASE@/ru/?utm_source=smoke') },
    'it takes two hops (via /en?utm_source)': { '/?utm_source=smoke': redirect('@BASE@/en?utm_source=smoke') },
    '/en/ with the query string is not the home page': { '/en/?utm_source=smoke': [200, 'text/html', appPage, {}] },
  };
  for (const [name, extra] of Object.entries(cases)) {
    const failures = await runWith({ rootFallback: true }, extra);
    assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
  }
});

test('--root-fallback and --root-is-landing are alternatives and are refused together', async () => {
  await assert.rejects(() => smokeOnce('http://127.0.0.1:1', { ...options, rootIsLanding: true, rootFallback: true }), /alternatives/);
});

test('--locale-slash: /en?x=1 and /ru?x=1 redirect to the slash form with the query string kept', async () => {
  assert.deepEqual(await runWith({ localeSlash: true }), []);
  const cases = {
    '/en?x=1 is answered by the app (no rule)': { '/en?x=1': [200, 'text/html', appPage, {}] },
    '/en?x=1 loses its query string': { '/en?x=1': redirect('@BASE@/en/') },
    '/ru?x=1 goes to /en/': { '/ru?x=1': redirect('@BASE@/en/?x=1') },
  };
  for (const [name, extra] of Object.entries(cases)) {
    const failures = await runWith({ localeSlash: true }, extra);
    assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
  }
});

test('--pages-redirects: every page, with and without the slash and with a query string, redirects to /en/<page>/ (the list is the one constant)', async () => {
  assert.equal(RULE_PAGES, PAGES, 'the rules and the smoke test read one constant');
  assert.deepEqual(await runWith({ pagesRedirects: true }), []);
  for (const name of PAGES) {
    for (const from of [`/${name}`, `/${name}/`, `/${name}?x=1`, `/${name}/?x=1`]) {
      const failures = await runWith({ pagesRedirects: true }, { [from]: [200, 'text/html', appPage, {}] });
      assert.equal(failures.length, 1, `${from}: ${failures.join(' | ')}`);
      assert.ok(failures[0].startsWith(`${from}:`));
    }
    const dropped = await runWith({ pagesRedirects: true }, { [`/${name}?x=1`]: redirect(`@BASE@/en/${name}/`) });
    assert.equal(dropped.length, 1, 'a query string that is dropped');
    // the redirect is right but its target is not a page of the landing: a 404, or the app's page (it answers 200 on every path)
    for (const [what, answer] of [['a 404', [404, 'text/html', english, NOINDEX]], ['the app\'s page with 200', [200, 'text/html', appPage, {}]], ['a 200 that is not HTML', [200, 'text/plain', 'x', {}]]]) {
      const bad = await runWith({ pagesRedirects: true }, { [`/en/${name}/`]: answer });
      // two checks see it: the inner page's own (title, canonical, one h1) and the pages rule's target check; the pricing page has a third, its checkout controls
      assert.equal(bad.length, name === 'pricing' ? 3 : 2, `${name} target is ${what}: ${bad.join(' | ')}`);
      assert.ok(bad.every((b) => b.startsWith(`/en/${name}/:`)));
    }
  }
  assert.equal(PAGES.length * 4, (await runWith({ pagesRedirects: true }, Object.fromEntries(PAGES.flatMap((n) => [[`/${n}`, [200, 'text/html', appPage, {}]], [`/${n}/`, [200, 'text/html', appPage, {}]], [`/${n}?x=1`, [200, 'text/html', appPage, {}]], [`/${n}/?x=1`, [200, 'text/html', appPage, {}]]])))).length);
});

test('every page the zone rules redirect to (zone-config.mjs PAGES) is an inner page this site builds, with the name it is redirected under: the targets of the pages rule exist', () => {
  for (const name of PAGES) {
    assert.ok(name in INNER_PAGES, `${name}: the pages rule sends /${name} to /en/${name}/, which this site does not build`);
    assert.ok(existsSync(fileURLToPath(new URL(`../../src/pages/en/${name}.astro`, import.meta.url))), name);
  }
  // pricing joined PAGES (and INNER_PAGES) when its page moved here
  assert.ok(PAGES.includes('pricing') && 'pricing' in INNER_PAGES);
});

test('--www: www.<domain>/home?utm_source=smoke redirects to the bare domain with path and query string; no answer, or the wrong place, fails', async () => {
  assert.deepEqual(await runWith({ www: true }), []);
  const cases = {
    'www answers with the app (no redirect)': { '/home?utm_source=smoke': [200, 'text/html', appPage, {}] },
    'the query string is dropped': { '/home?utm_source=smoke': redirect('@BASE@/home') },
    'the path is dropped': { '/home?utm_source=smoke': redirect('@BASE@/?utm_source=smoke') },
    'it redirects to www again': { '/home?utm_source=smoke': redirect('http://www.example.test/home?utm_source=smoke') },
  };
  for (const [name, extra] of Object.entries(cases)) {
    const failures = await runWith({ www: true }, extra);
    assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
  }
  // "does not resolve" is a failure, not a crash
  const { overrides, siteOpts } = flagged();
  const s = await site(overrides, siteOpts);
  try {
    const noWww = (u, i) => (new URL(u).host.startsWith('www.') ? Promise.reject(new TypeError('fetch failed')) : fetch(u, i));
    const failures = await smoke(s.base, { ...options, bareRootIsLanding: true, www: true, wwwBase: 'https://www.datatug.app' }, noWww);
    assert.equal(failures.length, 1);
    assert.match(failures[0], /^www\.datatug\.app\/home\?utm_source=smoke: fetch failed/);
  } finally {
    s.close();
  }
});

test('--demo: demo.<domain>/smoke?utm_source=smoke redirects to <domain>/demo/start with the query string; no answer, or the wrong place, fails', async () => {
  assert.deepEqual(await runWith({ demo: true }), []);
  const cases = {
    'demo answers with the app (no redirect)': { '/smoke?utm_source=smoke': [200, 'text/html', appPage, {}] },
    'the query string is dropped': { '/smoke?utm_source=smoke': redirect('@BASE@/demo/start') },
    'it still goes to /demo, the landing\'s demo page now (the rule was not re-applied)': { '/smoke?utm_source=smoke': redirect('@BASE@/demo?utm_source=smoke') },
    'it keeps the path instead (the old Worker)': { '/smoke?utm_source=smoke': redirect('@BASE@/demo/smoke?utm_source=smoke') },
    'it redirects to the apex root': { '/smoke?utm_source=smoke': redirect('@BASE@/?utm_source=smoke') },
  };
  for (const [name, extra] of Object.entries(cases)) {
    const failures = await runWith({ demo: true }, extra);
    assert.equal(failures.length, 1, `${name}: ${failures.join(' | ')}`);
  }
  const { overrides, siteOpts } = flagged();
  const s = await site(overrides, siteOpts);
  try {
    const noDemo = (u, i) => (new URL(u).host.startsWith('demo.') ? Promise.reject(new TypeError('fetch failed')) : fetch(u, i));
    const failures = await smoke(s.base, { ...options, bareRootIsLanding: true, demo: true, demoBase: 'https://demo.datatug.app' }, noDemo);
    assert.equal(failures.length, 1);
    assert.match(failures[0], /^demo\.datatug\.app\/smoke\?utm_source=smoke: fetch failed/);
  } finally {
    s.close();
  }
  assert.equal(parseArgs(['http://x', '--demo']).options.demo, true);
});

// ---- limits: one request, and the whole run ----

/** A fetch that never answers until it is aborted. */
const hang = (url, init) => new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(new Error('This operation was aborted'))));

test('a request is cut at --timeout even when the server sends the headers and then stalls the body', async () => {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.write('<html');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const t = Date.now();
    const failures = await smokeOnce(`http://127.0.0.1:${server.address().port}`, { ...options, timeoutMs: 80 });
    assert.equal(failures.length, 36, 'every check failed, none hung');
    assert.ok(Date.now() - t < 8_000, `took ${Date.now() - t} ms`);
  } finally {
    server.closeAllConnections();
    server.close();
  }
});

test('the overall deadline: a domain that hangs ends the run at the deadline, naming every check that has not passed', async () => {
  const t = Date.now();
  const lines = [];
  const failures = await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, attempts: 13, delayMs: 10_000, timeoutMs: 60_000, deadlineMs: 150, log: (l) => lines.push(l) }, hang);
  assert.ok(Date.now() - t < 5_000, `took ${Date.now() - t} ms, the per-request timeout was a minute`);
  assert.match(failures[0], /overall deadline of 0\.15s was reached during attempt 1 of 13/);
  const named = failures.slice(1);
  assert.equal(named.length, 36, 'all thirty-six checks are named');
  for (const p of ['/en/', '/ru/', '/my', '/home', '/login', '/__/firebase/init.json', '/robots.txt']) assert.ok(named.some((f) => f.startsWith(`${p}:`)), p);
  assert.ok(named.some((f) => /stopped by the overall deadline/.test(f)), 'the one in flight');
  assert.ok(named.some((f) => /not checked before the overall deadline/.test(f)), 'the ones never reached');
  assert.ok(lines.some((l) => /overall deadline/.test(l)));
});

test('the overall deadline: checks that passed are not listed, those that did not pass or were not reached are', async () => {
  const s = await site();
  try {
    let n = 0;
    const slowAfter = (u, i) => (++n > 4 ? hang(u, i) : fetch(u, i));
    const failures = await smoke(s.base, { ...options, deadlineMs: 300, timeoutMs: 60_000 }, slowAfter);
    assert.match(failures[0], /deadline/);
    assert.equal(failures.length, 1 + (36 - 4), 'the four that passed are not named');
    // the four that passed are the first four checks: /en/, /ru/ and the first two inner pages
    assert.ok(!failures.some((f) => ['/en/:', '/ru/:', '/en/ways-to-use/:', '/en/knowledge-graph/:'].some((p) => f.startsWith(p))));
  } finally {
    s.close();
  }
});

test('the overall deadline also cuts the wait between attempts', async () => {
  const t = Date.now();
  const failures = await smoke('http://127.0.0.1:1', { staticFile: '/static/_astro/app.css', pricingControls: PRICING_CONTROLS, attempts: 13, delayMs: 60_000, timeoutMs: 200, deadlineMs: 400, log: () => {} }); // (the real wait: it must end with the deadline)
  assert.ok(Date.now() - t < 10_000, `took ${Date.now() - t} ms`);
  assert.match(failures[0], /overall deadline/);
  assert.ok(failures.length > 1);
});

test('a run that finishes inside the deadline is unaffected by it', async () => {
  const s = await site();
  try {
    assert.deepEqual(await smoke(s.base, { ...options, deadlineMs: 60_000 }), []);
  } finally {
    s.close();
  }
});


test('landingPageError: a 200 alone proves nothing, because the app answers 200 on every path', () => {
  const page = '<!doctype html><html lang="en"><body>Terms</body></html>';
  assert.equal(landingPageError({ status: 200, type: 'text/html; charset=utf-8', body: page }), '');
  assert.equal(landingPageError({ status: 200, type: 'text/html', body: '<html lang="ru"></html>' }), '');
  assert.match(landingPageError({ status: 404, type: 'text/html', body: page }), /status 404/);
  assert.match(landingPageError({ status: 200, type: 'text/html', body: appPage }), /app's page/);
  assert.match(landingPageError({ status: 200, type: 'application/json', body: '{}' }), /not HTML/);
  assert.match(landingPageError({ status: 200, type: 'text/html', body: '<html><body>x</body></html>' }), /not a page of the landing/);
});

test('the command line: every flag that takes a number takes a positive one (--attempts 0 or abc must not "pass" without one request)', () => {
  assert.deepEqual(parseArgs([]).options.attempts, undefined);
  const ok = parseArgs(['http://x', '--attempts', '3', '--delay', '2', '--timeout', '1.5', '--deadline', '90', '--www']);
  assert.equal(ok.base, 'http://x');
  assert.deepEqual([ok.options.attempts, ok.options.delayMs, ok.options.timeoutMs, ok.options.deadlineMs, ok.options.www], [3, 2000, 1500, 90_000, true]);
  for (const bad of [['--attempts', '0'], ['--attempts', 'abc'], ['--attempts', '1.5'], ['--attempts', '-2'], ['--attempts'], ['--attempts', ''], ['--delay', '0'], ['--delay', 'x'], ['--delay', '0.5'], ['--timeout', '0'], ['--timeout', 'x'], ['--deadline', '0'], ['--deadline', '-1'], ['--deadline', 'Infinity'], ['--nope']]) {
    assert.ok(parseArgs(['http://127.0.0.1:1', ...bad]).error, bad.join(' '));
  }
  assert.match(parseArgs(['--root-is-landing', '--root-fallback']).error, /alternatives/);
  assert.equal(parseArgs(['--attempts', '1', 'http://y']).base, 'http://y', 'the address may come after a flag, and a flag\'s value is not the address');
});

test('nothing is left running: after smoke() resolves no timer of it is active (an uncleared per-request or deadline timer would show here)', async () => {
  const count = () => process.getActiveResourcesInfo().filter((x) => x === 'Timeout').length;
  const before = count();
  const s = await site();
  try {
    assert.deepEqual(await smoke(s.base, { ...options, deadlineMs: 600_000, timeoutMs: 60_000 }), []);
    assert.ok(count() <= before, `${count() - before} timer(s) left after a passing run`);
    await smoke(s.base, { ...options, attempts: 2, delayMs: 10, deadlineMs: 600_000, timeoutMs: 60_000 }, (u, i) => fetch(new URL(new URL(u).pathname === '/robots.txt' ? '/nope' : u, s.base), i));
    assert.ok(count() <= before, `${count() - before} timer(s) left after a failing run`);
    await smoke('http://127.0.0.1:1', { ...options, deadlineMs: 100, timeoutMs: 60_000, log: () => {} }, hang);
    assert.ok(count() <= before, `${count() - before} timer(s) left after a deadline`);
  } finally {
    s.close();
  }
});

// ---- the pricing page's checkout controls: the deployed page is what this build made ----

test('pricing: the deployed page\'s checkout controls must be those of the local build, armed or not; a different control, address or state fails', async () => {
  // a build armed for Pro: its controls are compared with a deployed page that has them
  const armed = pricingCheckoutState(pricingPage(true));
  assert.equal(armed.filter((c) => c.availability === 'available').length, 2);
  assert.deepEqual(armed.filter((c) => c.availability === 'available').map((c) => c.href).sort(), ['https://datatug.app/subscribe?plan=pro&period=monthly', 'https://datatug.app/subscribe?plan=pro&period=yearly']);
  assert.deepEqual(await run({ '/en/pricing/': [200, 'text/html', pricingPage(true), NOINDEX] }, { pricingControls: armed }), []);
  const cases = {
    'built armed, deployed unarmed (the variable did not reach the edge)': [{ pricingControls: armed }, {}],
    'built unarmed, deployed armed': [{}, { '/en/pricing/': [200, 'text/html', pricingPage(true), NOINDEX] }],
    'a Subscribe address on another host': [{ pricingControls: armed }, { '/en/pricing/': [200, 'text/html', pricingPage(true).replaceAll('https://datatug.app/subscribe', 'https://example.com/subscribe'), NOINDEX] }],
    'a Subscribe address without the period': [{ pricingControls: armed }, { '/en/pricing/': [200, 'text/html', pricingPage(true).replace('&amp;period=monthly', ''), NOINDEX] }],
    'Business became a link': [{}, { '/en/pricing/': [200, 'text/html', pricingPage().replace('<button type="button" class="btn btn-soon" data-subscribe="unavailable" data-plan="business" data-period="monthly" disabled>Unavailable</button>', '<a href="https://datatug.app/subscribe?plan=business" data-subscribe="available" data-plan="business" data-period="monthly">Buy</a>'), NOINDEX] }],
    'a button lost its disabled attribute': [{}, { '/en/pricing/': [200, 'text/html', pricingPage().replace(' disabled>Unavailable', '>Unavailable'), NOINDEX] }],
    'the page is the app\'s': [{}, { '/en/pricing/': [200, 'text/html', appPage, {}] }],
  };
  for (const [name, [o, extra]] of Object.entries(cases)) {
    const failures = await run(extra, o);
    assert.ok(failures.length >= 1 && failures.every((f) => f.startsWith('/en/pricing/:')), `${name}: ${failures.join(' | ')}`);
  }
});

test('pricing: a local build that has no valid pricing controls (no dist/, or not one Pro and one Business control per period) is a failure, not a pass', async () => {
  assert.equal(pricingControlsOfBuild('/no/such/dist/'), undefined, 'no build: nothing to compare with');
  for (const pricingControls of [null, [], PRICING_CONTROLS.slice(1)]) {
    const failures = await run({}, { pricingControls });
    assert.equal(failures.length, 1, JSON.stringify(pricingControls));
    assert.match(failures[0], /^\/en\/pricing\/: no valid local build/);
  }
  assert.deepEqual(pricingCheckoutState('<a href="/x">x</a><!-- <button data-subscribe="available" data-plan="pro"> --><script>"<a data-subscribe=x data-plan=pro>"</script>'), []);
  // the build in this working tree, when there is one, is well formed
  const built = pricingControlsOfBuild();
  if (built) assert.equal(built.length, 4);
});

// ---- the state the deploy meant: --pro-checkout open|closed, from the same repository variable the build is made from ----

test('--pro-checkout: the deployed page\'s Pro Subscribe must be in the state the deploy expects, even when the page and the local build agree with each other', async () => {
  const armed = pricingCheckoutState(pricingPage(true));
  const edge = { '/en/pricing/': [200, 'text/html', pricingPage(true), NOINDEX] };
  assert.deepEqual(await run(edge, { pricingControls: armed, proCheckout: 'open' }), []);
  assert.deepEqual(await run({}, { pricingControls: PRICING_CONTROLS, proCheckout: 'closed' }), []);
  // build and edge agree (both open), the variable says closed; both closed, the variable says open: a checkout that is live must not close unnoticed, nor open unasked
  const open = await run(edge, { pricingControls: armed, proCheckout: 'closed' });
  assert.equal(open.length, 1);
  assert.match(open[0], /^\/en\/pricing\/: .*Pro monthly is open .* expected closed/);
  const closed = await run({}, { pricingControls: PRICING_CONTROLS, proCheckout: 'open' });
  assert.equal(closed.length, 1);
  assert.match(closed[0], /^\/en\/pricing\/: .*Pro monthly is unavailable, expected a link to https:\/\/datatug\.app\/subscribe\?plan=pro&period=monthly/);
  // the address must be the exact one
  const elsewhere = { '/en/pricing/': [200, 'text/html', pricingPage(true).replaceAll('https://datatug.app/subscribe', 'https://example.com/subscribe'), NOINDEX] };
  assert.equal((await run(elsewhere, { pricingControls: armed, proCheckout: 'open' })).length, 1);
  // without the flag, only the build's controls are compared (as before)
  assert.deepEqual(await run(edge, { pricingControls: armed }), []);
});

test('--pro-checkout is open or closed and nothing else; it appears in the options only when given', () => {
  assert.deepEqual(parseArgs(['https://datatug.app', '--pro-checkout', 'open']).options.proCheckout, 'open');
  assert.deepEqual(parseArgs(['--pro-checkout', 'closed', 'https://x']).options.proCheckout, 'closed');
  assert.equal(parseArgs(['https://x']).options.proCheckout, undefined);
  assert.equal('proCheckout' in parseArgs(['https://x']).options, false);
  for (const bad of [['--pro-checkout'], ['--pro-checkout', ''], ['--pro-checkout', '1'], ['--pro-checkout', 'true'], ['--pro-checkout', 'OPEN'], ['--pro-checkout', '--www']]) {
    assert.match(parseArgs(['https://x', ...bad]).error, /--pro-checkout needs open or closed/, bad.join(' '));
  }
});
