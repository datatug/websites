/**
 * Checks on the built site (dist/): what a production build of datatug.io
 * publishes, and what it must not. `pnpm build` first; in CI the build always
 * runs before the tests, so a missing dist/ is a failure there and a skip locally.
 * The demo mode is read from the build output (the composer's data-live), never
 * from the environment.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { parse as parseHtml } from 'parse5';
import { SKILLS_MOVED_TO_AI } from '../redirects.mjs';
import { appHomeUrl, appSignInUrl } from '@datatug/site-kit/ecosystem';
import { builtAppOrigin } from './app-origin.mjs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
// The app's origin the build used (see app-origin.mjs), so these tests pass on a build made with the documented local override too.
const APP_ORIGIN = builtAppOrigin(dist);

const html = (...p) => readFileSync(join(dist, ...p), 'utf8');
/** Every file under a directory, as paths relative to it. */
const walk = (dir, base = dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n), base) : [join(dir, n).slice(base.length + 1)]));
const pages = () => (built ? walk(dist).filter((f) => f.endsWith('.html') && !f.startsWith('pagefind/')) : []);

const analyticsSignature = /googletagmanager|google-analytics|gtag\s*\(|posthog|app\.posthog|session[_-]?recording|firebase-analytics|firebase\/analytics|firebase\.analytics\s*\(|\bgetAnalytics\b|\blogEvent\s*\(/i;

function javascriptHasAnalytics(source) {
  // Built code is scanned conservatively; comments and string literals can contain loader URLs.
  return analyticsSignature.test(source);
}

function attributeValue(element, name) {
  return element.attrs.find((attribute) => attribute.name === name)?.value;
}

function executableScript(element) {
  const type = (attributeValue(element, 'type') ?? '').split(';', 1)[0].trim().toLowerCase();
  return type === '' || type === 'module' || /^(?:text|application)\/(?:javascript|ecmascript)$/.test(type);
}

function htmlHasAnalytics(markup) {
  const resourceAttributes = {
    iframe: ['src'], img: ['src', 'srcset'], link: ['href'],
    source: ['src', 'srcset'], video: ['src', 'poster'], audio: ['src'],
    embed: ['src'], object: ['data'], track: ['src'],
  };
  function containsAnalytics(node) {
    const tag = node.tagName;
    if (tag === 'script' && executableScript(node)) {
      const src = attributeValue(node, 'src');
      const code = (node.childNodes ?? []).map((child) => child.value ?? '').join('');
      if (analyticsSignature.test(src ?? '') || (src === undefined && javascriptHasAnalytics(code))) return true;
    } else if (resourceAttributes[tag]) {
      for (const name of resourceAttributes[tag]) {
        if (analyticsSignature.test(attributeValue(node, name) ?? '')) return true;
      }
    }
    return (node.childNodes ?? []).some(containsAnalytics);
  }
  return containsAnalytics(parseHtml(markup));
}

test('analytics detection ignores legal prose and HTML comments but catches loads and executable capture', () => {
  assert.equal(htmlHasAnalytics('<p>Google Analytics and PostHog session recording are disabled.</p>'), false);
  assert.equal(htmlHasAnalytics('<!-- <script src="https://www.googletagmanager.com/gtag/js"></script> -->'), false);
  assert.equal(htmlHasAnalytics('<script type="application/json">{"note":"PostHog is disabled"}</script>'), false);
  assert.equal(htmlHasAnalytics('<script type="application/json" src="https://www.googletagmanager.com/gtag/js"></script>'), false);
  assert.equal(htmlHasAnalytics('<script async src="https://www.googletagmanager.com/gtag/js"></script>'), true);
  assert.equal(htmlHasAnalytics('<script src="https://www&#46;googletagmanager&#46;com/gtag/js"></script>'), true);
  assert.equal(htmlHasAnalytics('<script data-note="memo src=\'https://example.com\'" src="https://www.googletagmanager.com/gtag/js"></script>'), true);
  assert.equal(htmlHasAnalytics('<script data-note=">" src="https://www.googletagmanager.com/gtag/js"></script>'), true);
  assert.equal(htmlHasAnalytics('<script data-note="fake type=\'application/json\'">window.posthog.capture("pageview")</script>'), true);
  assert.equal(htmlHasAnalytics('<link rel="preconnect" href="https://us.i.posthog.com">'), true);
  assert.equal(htmlHasAnalytics('<link data-note="fake href=\'https://example.com\'" href="https://us.i.posthog.com">'), true);
  assert.equal(htmlHasAnalytics('<img src="https://www.google-analytics.com/collect">'), true);
  assert.equal(htmlHasAnalytics('<script>const opening = "<!--"; posthog.capture("pageview"); const closing = "-->";</script>'), true);
  assert.equal(htmlHasAnalytics('<script>gtag("config", "G-TEST")</script>'), true);
  assert.equal(htmlHasAnalytics('<script>window.posthog.capture("pageview")</script>'), true);
  assert.equal(htmlHasAnalytics('<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-analytics.js"></script>'), true);
  assert.equal(htmlHasAnalytics('<script type="module">import { getAnalytics, logEvent } from "firebase/analytics";</script>'), true);
  assert.equal(htmlHasAnalytics('<script>getAnalytics(app); logEvent(analytics, "page_view");</script>'), true);
});

test('a production build has no review pages: no /directions/, no component examples, no preview switcher', opts, () => {
  assert.deepEqual(walk(dist).filter((f) => /^(directions|kit)\//.test(f)), []);
  for (const f of pages()) assert.doesNotMatch(html(f), /preview-switcher|Review options/, f);
});

test('only checkout pages are noindex, and the sitemap excludes checkout and review routes', opts, () => {
  const privatePages = new Set(['subscribe/index.html', 'pricing/return/index.html']);
  for (const f of pages()) {
    if (privatePages.has(f)) assert.match(html(f), /<meta name="robots" content="noindex, nofollow"/, `${f} must be private`);
    else assert.doesNotMatch(html(f), /<meta name="robots"/, `${f} must be indexable`);
  }
  const sitemap = html('sitemap-0.xml');
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/ways-to-use\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/knowledge-graph\/<\/loc>/);
  assert.doesNotMatch(sitemap, /https:\/\/datatug\.io\/(?:platform|knowledge-base|integrations)\//);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/docs\/<\/loc>/);
  assert.doesNotMatch(sitemap, /directions|\/kit\/|\/subscribe\/|\/pricing\/return\//);
  assert.match(html('sitemap-index.xml'), /sitemap-0\.xml/);
});

test('retired landing pages are absent and their permanent redirects are emitted', opts, () => {
  for (const route of ['apps/index.html', 'integrations/index.html', 'knowledge-base/index.html', 'platform/index.html']) assert.ok(!existsSync(join(dist, route)), `${route} must not shadow its redirect`);
  const redirects = readFileSync(join(dist, '_redirects'), 'utf8');
  for (const line of ['/apps /ways-to-use/ 301', '/integrations /ways-to-use/#integrations 301', '/knowledge-base /knowledge-graph/ 301', '/platform / 301']) assert.ok(redirects.includes(line), line);
  assert.match(html('ways-to-use', 'index.html'), /Ways to use|Choose your way in/);
  assert.match(html('knowledge-graph', 'index.html'), /ModelSpec|MeaningGraph/);
});

test('production pages load no analytics before consent is implemented', opts, () => {
  for (const f of pages()) {
    assert.equal(htmlHasAnalytics(html(f)), false, f);
  }
  for (const f of walk(dist).filter((path) => path.endsWith('.js'))) {
    assert.equal(javascriptHasAnalytics(readFileSync(join(dist, f), 'utf8')), false, f);
  }
});

test('production checkout routes hand off without a payment or auth adapter', opts, () => {
  for (const route of [['subscribe', 'index.html'], ['pricing', 'return', 'index.html']]) {
    const markup = html(...route);
    assert.match(markup, /data-checkout-handoff/);
    assert.doesNotMatch(markup, /data-checkout-root|data-return-root|data-config=/);
    assert.match(markup, /<meta name="referrer" content="no-referrer"/);
  }
  for (const asset of walk(dist).filter((f) => f.endsWith('.js'))) assert.doesNotMatch(html(asset), /non-public-checkout-test-build|cs_live_fixture_secret|Simulate completed payment/, asset);
});

test('the installer is served byte for byte as in the repository, and the docs are built', opts, () => {
  assert.equal(readFileSync(join(dist, 'install', 'get-cli'), 'utf8'), readFileSync(join(root, 'public', 'install', 'get-cli'), 'utf8'));
  assert.ok(existsSync(join(dist, 'docs', 'index.html')));
  assert.ok(existsSync(join(dist, 'docs', 'quickstart', 'index.html')));
  assert.ok(existsSync(join(dist, 'pagefind')));
});

test('the home page carries the shared Ask composer, wired to the demo on the app', opts, () => {
  const home = html('index.html');
  const live = home.match(/<div class="dt-ask[^"]*"[^>]*data-live="(true|false)"/)?.[1];
  assert.ok(live, 'the kit composer is on the home page');
  // the hand-off address is read from the output too: the project's start-chat page only when the build carries PUBLIC_DEMO_PROJECT_LIVE
  const project = /<div class="dt-ask[^"]*"[^>]*data-project-live="true"/.test(home);
  if (live === 'true') {
    const app = home.match(/data-app-url="([^"]+)"/)[1];
    const q = encodeURIComponent('Which countries buy the most music relative to their population?');
    assert.match(home, /<input type="hidden" name="lang" value="en"/);
    if (project) {
      const chat = `${app}/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat`;
      assert.ok(home.includes(`method="get" action="${chat}"`), 'the form is a GET to the demo project start-chat page (the no-JavaScript fallback: the question in the query)');
      assert.match(home, /<textarea[^>]*name="msg"/);
      assert.doesNotMatch(home, /<textarea[^>]*name="q"/);
      // the default question's address is a static link with the question after #, written like URLSearchParams (a space is `+`)
      const fragment = new URLSearchParams({ msg: 'Which countries buy the most music relative to their population?', lang: 'en' }).toString().replace(/&/g, '&amp;');
      assert.ok(home.includes(`data-href="${chat}#${fragment}"`));
      assert.doesNotMatch(home, /chat\?msg=|start-chat\?/, 'the question is never in the query of a link');
      // the markup (not the script: it still carries the /demo builder for the build that does not hand off to the project)
      assert.doesNotMatch(home.replace(/<script[\s\S]*?<\/script>/g, ''), /[?&;]scenario=|\bname="scenario"/, 'no scenario in the project hand-off');
    } else {
      assert.ok(home.includes(`method="get" action="${app}/demo"`), 'the form is a GET to the demo');
      assert.match(home, /<textarea[^>]*name="q"/);
      // the server markup's hand-off for the default tab is the URL the kit builds (attribute-escaped)
      assert.ok(home.includes(`data-href="${app}/demo?scenario=countries-music-per-capita&amp;q=${q}&amp;lang=en"`));
      assert.doesNotMatch(home, /datatug-demo-project\/demo-project-1|data-project-live/, 'PUBLIC_DEMO_PROJECT_LIVE is unset: nothing of the project hand-off is built');
    }
    assert.match(home, /maxlength="400"/, 'the composer caps the question at 400 characters in both modes');
    const ask = home.slice(home.indexOf('id="ask"'), home.indexOf('id="explore"'));
    assert.doesNotMatch(ask.replace(/<[^>]+>/g, ' '), /in development|coming soon/i);
  }
  // the three scenarios, and nothing of the old static composer
  for (const id of ['countries-music-per-capita', 'jazz-artists', 'customer-artist-path']) assert.match(home, new RegExp(`data-scenario="${id}"`));
  assert.doesNotMatch(home, /data-ask-chip|ask-chips/);
});

test('the home page keeps the headline and says "across your sources"', opts, () => {
  const home = html('index.html');
  assert.match(home, /Any data\.<br\s*\/?>Your questions\.<br\s*\/?><span>Real answers\.<\/span>/);
  assert.match(home, /across your sources/);
  assert.doesNotMatch(home, /from any source/);
});

test('/ai/: the three ways are built, in order, with the registry\'s status and a link to DataTug.ai\'s section; the home page is untouched by them', opts, async () => {
  const { statusOf } = await import('@datatug/site-kit/features');
  const page = html('ai', 'index.html');
  const ways = [...page.matchAll(/<li class="way[^"]*" data-way="(\d)"[\s\S]*?<\/ul>\s*<\/li>/g)];
  assert.deepEqual(ways.map((w) => w[1]), ['1', '2', '3']);
  const expected = [['skills-plugin', 'mcp-server', 'uibubbles-runtime'], ['cli-chat', 'browser-chat-byok', 'session-handoff'], ['query-builder-ai', 'schema-discovery-ai']];
  ways.forEach((w, i) => {
    const chips = [...w[0].matchAll(/data-feature="([\w-]+)" data-status="([\w-]+)"/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(chips.map((c) => c[0]), expected[i]);
    for (const [f, status] of chips) assert.equal(status, statusOf(f, false), f);
  });
  assert.match(page, /href="https:\/\/datatug\.ai\/#three-ways"/);
  // the home page's platform strip links to this section, but does not carry it
  assert.doesNotMatch(html('index.html'), /id="three-ways"|Three ways to use DataTug/, 'the home page does not carry the three ways');
});

test('the home page carries the shared platform strip right after the hero: four parts, the registry\'s statuses, the links of datatug.io', opts, async () => {
  const { statusOf } = await import('@datatug/site-kit/features');
  const home = html('index.html');
  assert.match(home, /<\/section>\s*<section id="platform" class="dt-platform"[^>]*data-platform="io">/, 'directly after the hero section');
  const strip = home.match(/<section id="platform"[\s\S]*?<\/section>/)[0];
  const parts = [...strip.matchAll(/<li class="dt-platform__part[^"]*" data-part="([\w-]+)"[\s\S]*?<\/ul>\s*<\/li>/g)];
  assert.deepEqual(parts.map((p) => p[1]), ['app', 'terminal', 'skills', 'mcp-app']);
  const expected = { app: ['web-app'], terminal: ['tui-app'], skills: ['skills-plugin', 'mcp-server'], 'mcp-app': ['uibubbles-runtime'] };
  for (const [part, id] of parts) {
    const chips = [...part.matchAll(/data-status="([\w-]+)"[^>]*data-feature="([\w-]+)"/g)].map((m) => [m[2], m[1]]);
    assert.deepEqual(chips.map((c) => c[0]), expected[id], id);
    for (const [f, status] of chips) assert.equal(status, statusOf(f, false), f);
  }
  const links = [...strip.matchAll(/<a class="dt-platform__link" href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(links, [links[0], '/apps/cli/', 'https://datatug.ai/skills/', '/ai/#three-ways']);
  assert.equal(links[0], appHomeUrl(APP_ORIGIN), 'DataTug.app: the app\'s start page, not the landing at the root');
  assert.deepEqual(strip.match(/\{[a-zA-Z]\w*\}/g), null, 'no unfilled placeholder');
  assert.ok(existsSync(join(dist, 'apps', 'cli', 'index.html')) && existsSync(join(dist, 'ai', 'index.html')), 'the pages the strip links to are built');
});

test('the home page\'s platform strip has no link to datatug.io itself (a self-link); that line is DataTug.ai\'s', opts, () => {
  const home = html('index.html');
  const strip = home.match(/<section id="platform"[\s\S]*?<\/section>/)[0];
  assert.doesNotMatch(strip, /data-platform-whole|dt-platform__whole|[Tt]he whole platform|Вся платформа/);
  assert.doesNotMatch(strip, /href="https:\/\/datatug\.io\/?"/, 'no link to datatug.io\'s own home');
  // its intro is the heading and the lede, nothing after
  assert.match(strip, /<p class="dt-platform__lede">[^<]*<\/p>\s*<\/header>/);
  // and DataTug.ai\'s stylesheet for that line is not in datatug.io\'s CSS
  for (const f of walk(join(dist, '_astro')).filter((n) => n.endsWith('.css'))) assert.doesNotMatch(readFileSync(join(dist, '_astro', f), 'utf8'), /dt-platform__whole/, f);
});

test('the Claude Code skills docs page shows commands the plugin provides, and links the full list on DataTug.ai', opts, () => {
  const page = html('docs', 'integrations', 'skills-claude-code', 'index.html');
  // the plugin has no /datatug help and no /datatug query run: skills are /datatug:datatug-<skill> (datatug/ai-plugin skills/)
  assert.doesNotMatch(page, /\/datatug help/);
  assert.doesNotMatch(page, /\/datatug query/);
  assert.doesNotMatch(page, /command surface as first-class tools/);
  const skills = ['install', 'init', 'projects', 'scan', 'validate', 'serve', 'datasets', 'queries', 'query-builder'];
  const named = [...new Set([...page.matchAll(/\/datatug:datatug-([a-z-]+)/g)].map((m) => m[1]))];
  assert.ok(named.includes('projects') && named.includes('validate'), `the examples: ${named}`);
  for (const n of named) assert.ok(skills.includes(n), `/datatug:datatug-${n} is not a skill of the plugin`);
  assert.match(page, /List my DataTug projects/);
  assert.match(page, /href="https:\/\/datatug\.ai\/skills\/"/);
});

test('/ai/skills/ still exists; structural redirects ship while its independent AI redirect stays off', opts, () => {
  const page = html('ai', 'skills', 'index.html');
  assert.match(page, /data-moved-notice[^>]*>This page now lives on DataTug\.ai: <a href="https:\/\/datatug\.ai\/skills\/"[^>]*>datatug\.ai\/skills<\/a>/);
  // the command that exists in the plugin (datatug/ai-plugin: skills/datatug-install), not the old /datatug:install
  assert.match(page, /\/datatug:datatug-install/);
  assert.doesNotMatch(page, /\/datatug:install/);
  const redirects = readFileSync(join(dist, '_redirects'), 'utf8');
  assert.match(redirects, /\/apps \/ways-to-use\/ 301/);
  assert.doesNotMatch(redirects, /\/ai\/skills/);
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.match(html('sitemap.xml'), /<loc>https:\/\/datatug\.io\/ai\/skills\/<\/loc>/, 'while the page is live it is in the sitemap');
});

test('the wording matches the products: a bare `datatug` starts the TUI, the plugin command is datatug-install, Codex is not claimed as working', opts, () => {
  // datatug/datatug-cli: `--tui` is accepted but ignored; a bare `datatug` starts the terminal UI
  assert.doesNotMatch(html('apps', 'cli', 'index.html'), /datatug --tui/);
  // datatug/ai-plugin: skills are named datatug-<skill>, invoked as /datatug:datatug-<skill>
  for (const f of pages()) assert.doesNotMatch(html(f), /\/datatug:install/, f);
  assert.match(html('docs', 'integrations', 'skills-claude-code', 'index.html'), /\/datatug:datatug-install/);
  // Codex is planned, not installable from the marketplace: the "Three ways" card does not say it runs DataTug
  const ai = html('ai', 'index.html');
  assert.doesNotMatch(ai, /Codex or any coding agent/);
  assert.match(ai, /MCP web apps/);
  assert.doesNotMatch(ai, /MCP apps/);
});

/** Links that may point at the bare origin, because they NAME the site rather than open the app. Each is listed by page and text; `*` is every page (the footer). */
const NAMES_THE_SITE = [
  { page: '*', text: 'datatug.app ↗', why: 'the footer entry' },
  { page: 'terms/index.html', text: 'datatug.app', why: 'the terms page says where the hosted service is' },
];

test('a link to the app\'s origin always has a path (/home, /login, /demo, /subscribe ...); only the listed links that name the site may point at the bare origin', opts, () => {
  const origins = new Set(['https://datatug.app', APP_ORIGIN]); // the checkout pages keep production under an override
  const bare = [];
  const seen = { signIn: false, getStarted: false, card: false };
  for (const f of pages()) {
    for (const m of html(f).matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
      let url;
      try { url = new URL(m[1].replace(/&amp;/g, '&')); } catch { continue; }
      if (!origins.has(url.origin)) continue;
      const text = m[2].replace(/<span\b[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      if (url.pathname === '/') {
        if (!NAMES_THE_SITE.some((a) => (a.page === '*' || a.page === f) && a.text === text)) bare.push(`${f}: "${text}" -> ${m[1]}`);
      }
      if (f === 'index.html') {
        if (text === 'Sign in') { assert.equal(m[1], appSignInUrl(APP_ORIGIN), '"Sign in" opens the sign-in page'); seen.signIn = true; }
        if (/^Get started$/.test(text)) { assert.equal(m[1], appHomeUrl(APP_ORIGIN)); seen.getStarted = true; }
        if (text === 'DataTug.app') { assert.equal(m[1], appHomeUrl(APP_ORIGIN)); seen.card = true; }
      }
    }
  }
  assert.deepEqual(bare, [], 'these links point at the bare origin, which is the landing: give each the app\'s page (appHomeUrl / appSignInUrl), or, if it names the site, list it in NAMES_THE_SITE');
  assert.deepEqual(seen, { signIn: true, getStarted: true, card: true }, 'the header\'s two buttons and the platform strip\'s app card were found on the home page');
});

test('the header\'s menu has "Sign in" and "Get started" as two links, to the sign-in page and to the start page', opts, () => {
  let checked = 0;
  for (const f of pages()) {
    const page = html(f);
    if (!/<header\b[^>]*class="site-header"/.test(page)) continue; // the documentation has its own header
    const menu = page.match(/<details\b[^>]*class="[^"]*\bmobile-nav\b[^"]*"[^>]*>[\s\S]*?<\/details>/)?.[0];
    assert.ok(menu, `${f}: the site header has no menu`);
    assert.ok(menu.includes(`<a href="${appSignInUrl(APP_ORIGIN)}">Sign in</a><a href="${appHomeUrl(APP_ORIGIN)}">Get started →</a>`), f);
    checked++;
  }
  assert.ok(checked > 0, 'no page with the site header was found: this test checked nothing');
});

test('the pricing page moved to datatug.app: it is not built here, every link to it opens https://datatug.app/en/pricing/ directly, and the two hand-off pages stay', opts, () => {
  const NEW = 'https://datatug.app/en/pricing/';
  assert.equal(existsSync(join(dist, 'pricing', 'index.html')), false, 'no page at /pricing/');
  assert.equal(existsSync(join(dist, 'directions', 'pricing')), false);
  assert.ok(existsSync(join(dist, 'pricing', 'return', 'index.html')) && existsSync(join(dist, 'subscribe', 'index.html')), 'the hand-off pages stay');
  const links = [];
  for (const page of pages()) {
    for (const m of html(page).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) if (/\/pricing(?:\/|$|\?)/.test(m[1]) && !/^\/pricing\/return/.test(m[1])) links.push([page, m[1]]);
  }
  assert.ok(links.length >= 5, `the header, the mobile menu, the footer, the home page's summary and the terms page: ${links.length} links found`);
  for (const [page, href] of links) assert.equal(href, NEW, `${page}: ${href}`);
  assert.match(html('subscribe', 'index.html'), new RegExp(`<a href="${NEW}"[^>]*>Back to pricing</a>`));
  assert.match(html('pricing', 'return', 'index.html'), new RegExp(`<a href="${NEW}"[^>]*>Back to pricing</a>`));
  // and the redirect rules are written next to the pages
  assert.match(readFileSync(join(dist, '_redirects'), 'utf8'), /^\/pricing\/? https:\/\/datatug\.app\/en\/pricing\/ 302$/m);
  // the sitemap and llms.txt do not list the old address
  assert.doesNotMatch(readFileSync(join(dist, 'sitemap-0.xml'), 'utf8'), /\/pricing\//);
  assert.doesNotMatch(readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8'), /pricing/);
  assert.match(readFileSync(join(root, 'public', 'llms.txt'), 'utf8'), /- Pricing: https:\/\/datatug\.app\/en\/pricing\/\n/);
});
