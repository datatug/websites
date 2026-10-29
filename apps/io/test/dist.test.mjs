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
import { siteCopy } from '../src/i18n/site.ts';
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

test('checkout and not-found pages are noindex, and the sitemap excludes checkout and review routes', opts, () => {
  const privatePages = new Set(['subscribe/index.html', 'pricing/return/index.html']);
  for (const f of pages()) {
    if (privatePages.has(f) || f === '404.html') assert.match(html(f), /<meta name="robots" content="noindex, nofollow"/, `${f} must be private`);
    else assert.doesNotMatch(html(f), /<meta name="robots"/, `${f} must be indexable`);
  }
  const notFound = html('404.html');
  assert.match(notFound, /href="\/"/);
  assert.match(notFound, /href="\/ru\/"/);
  assert.match(notFound, /Page not found|404/);
  assert.doesNotMatch(notFound, /rel="canonical"|hreflang=/);
  const sitemap = html('sitemap-0.xml');
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/<\/loc>/);
  assert.doesNotMatch(sitemap, /https:\/\/datatug\.io\/(?:platform|knowledge-base|integrations|ways-to-use|knowledge-graph|compare|terms|privacy)\//);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/en\/docs\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/datatug\.io\/ru\/docs\/<\/loc>/);
  assert.doesNotMatch(sitemap, /directions|\/kit\/|\/subscribe\/|\/pricing\/return\//);
  assert.match(html('sitemap-index.xml'), /sitemap-0\.xml/);
});

test('the language dropdown appears on localized marketing pages and stays off checkout handoffs', opts, () => {
  for (const page of ['index.html', 'ru/index.html', 'en/install/index.html', 'ru/install/index.html']) {
    assert.match(html(page), /class="lang\b/, `${page} should expose the shared language dropdown`);
    assert.match(html(page), /<a\b[^>]*hreflang="en"[^>]*class="lang-item\b/, `${page} should retain a real English alternate`);
    assert.match(html(page), /<a\b[^>]*hreflang="ru"[^>]*class="lang-item\b/, `${page} should retain a real Russian alternate`);
  }
  for (const page of ['subscribe/index.html', 'pricing/return/index.html']) {
    assert.doesNotMatch(html(page), /class="lang\b/, `${page} must not offer a route that is not part of the localized marketing tree`);
  }
});

test('retired and moved landing pages are absent and their redirects are emitted', opts, () => {
  for (const route of [
    'apps/index.html', 'integrations/index.html', 'knowledge-base/index.html', 'platform/index.html',
    'compare/index.html', 'ways-to-use/index.html', 'knowledge-graph/index.html', 'terms/index.html', 'privacy/index.html',
    'apps/web/index.html', 'apps/ios/index.html', 'apps/android/index.html',
  ]) assert.ok(!existsSync(join(dist, route)), `${route} must not shadow its redirect`);
  const redirects = readFileSync(join(dist, '_redirects'), 'utf8');
  for (const line of [
    '/apps / 301',
    '/integrations / 301',
    '/knowledge-base https://datatug.app/en/knowledge-graph/ 301',
    '/platform / 301',
    '/pricing https://datatug.app/en/pricing/ 301',
    '/compare https://datatug.app/en/compare/ 301',
    '/ways-to-use https://datatug.app/en/ways-to-use/ 301',
    '/knowledge-graph https://datatug.app/en/knowledge-graph/ 301',
    '/terms https://datatug.app/en/terms/ 301',
    '/privacy https://datatug.app/en/privacy/ 301',
    '/apps/web https://datatug.app/ 301',
    '/apps/ios https://datatug.app/ 301',
    '/apps/android https://datatug.app/ 301',
  ]) assert.ok(redirects.includes(line), line);
});

test('analytics load only after consent: no page loads or runs Google, and the consent script is the one JavaScript file that knows it', opts, () => {
  // The banner's logic is ONE external script (the HTML never carries it inline); it adds gtag.js only after "Accept analytics".
  const consentKey = 'datatug.analytics-consent.v1';
  const js = walk(dist).filter((path) => path.endsWith('.js'));
  const consent = js.filter((f) => readFileSync(join(dist, f), 'utf8').includes(consentKey));
  assert.equal(consent.length, 1, 'one consent bundle');
  assert.match(consent[0], /^_astro\/AnalyticsBanner\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/);
  assert.ok(readFileSync(join(dist, consent[0]), 'utf8').includes('https://www.googletagmanager.com/gtag/js?id='));
  for (const f of js.filter((x) => x !== consent[0])) assert.equal(javascriptHasAnalytics(readFileSync(join(dist, f), 'utf8')), false, f);
  for (const f of pages()) assert.equal(htmlHasAnalytics(html(f)), false, f);
});

test('the banner is on every datatug.io page that has a footer, for the datatug.io stream, and on no checkout hand-off page', opts, () => {
  const consent = walk(dist).find((f) => /AnalyticsBanner\.astro_astro_type_script/.test(f));
  const checkout = new Set(['subscribe/index.html', 'pricing/return/index.html']);
  const withBanner = pages().filter((f) => html(f).includes('data-analytics-consent'));
  assert.ok(withBanner.length > 30, 'marketing pages and docs');
  for (const f of pages()) {
    const page = html(f);
    if (checkout.has(f) || f === '404.html') {
      assert.doesNotMatch(page, /data-analytics-consent|data-analytics-reopen|AnalyticsBanner/, `${f}: no banner, no tag`);
      continue;
    }
    assert.match(page, /<section class="dt-consent" role="region" aria-label="[^"]+" data-analytics-consent data-measurement-id="G-KG408HDWJX" tabindex="-1" hidden>/, f);
    assert.match(page, /<button type="button" class="dt-analytics-choices" data-analytics-reopen hidden>/, `${f}: the control that reopens it, rendered hidden (without JavaScript it would do nothing)`);
    assert.ok(page.includes(`src="/${consent}"`), `${f}: the consent script as a file`);
    assert.match(page, /href="https:\/\/datatug\.app\/en\/privacy\/#analytics"/, `${f}: the link to section 6 of the privacy notice`);
  }
  assert.ok(html('en/docs/quickstart/index.html').includes('data-analytics-consent'), 'the docs pages too');
  assert.match(html('ru/index.html'), /Разрешить аналитику/);
  assert.match(html('ru/index.html'), /<a class="dt-consent__link" href="https:\/\/datatug\.app\/en\/privacy\/#analytics" hreflang="en">Уведомление о конфиденциальности\u00a0\(на английском\)<\/a>/, 'the English-only notice says so on the Russian pages');
  assert.match(html('index.html'), /Accept analytics/);
});

test('the banner is early in the document order (before the header, the page and the footer), on marketing pages and in the docs', opts, () => {
  for (const f of pages().filter((p) => html(p).includes('data-analytics-consent'))) {
    const page = html(f);
    const body = page.slice(page.indexOf('<body'));
    const banner = body.indexOf('data-analytics-consent');
    for (const later of ['<header', '<main', '<footer']) assert.ok(body.indexOf(later) === -1 || banner < body.indexOf(later), `${f}: the banner precedes ${later}`);
  }
});

test('the banner steps aside for an open mobile menu (one that is on screen, and the docs menu popover) and the page is padded by its measured height', opts, () => {
  const page = html('index.html');
  assert.match(page, /html\[data-dt-menu-shown\] \.dt-consent \{ visibility: hidden; \}/);
  assert.match(page, /html:has\(#starlight__sidebar:popover-open\) \.dt-consent \{ visibility: hidden; \}/);
  assert.match(page, /padding-bottom: calc\(var\(--dt-consent-h, 11rem\) \+ 16px \+ 8px\)/);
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

test('the install scripts are not served from datatug.io (they redirect to datatug.app), and the docs are built', opts, () => {
  // datatug.app is the canonical, only home of the scripts (apps/app/public/install); here the two old addresses are permanent redirects
  assert.equal(existsSync(join(dist, 'install', 'get-cli')), false, 'no copy of the shell script');
  assert.equal(existsSync(join(dist, 'install', 'get-cli.ps1')), false, 'no copy of the PowerShell script');
  assert.equal(existsSync(join(root, 'public', 'install')), false, 'no source copy either');
  const rules = readFileSync(join(dist, '_redirects'), 'utf8').split('\n');
  assert.ok(rules.includes('/install/get-cli https://datatug.app/install/get-cli 301'));
  assert.ok(rules.includes('/install/get-cli.ps1 https://datatug.app/install/get-cli.ps1 301'));
  assert.ok(existsSync(join(dist, 'en', 'docs', 'index.html')));
  assert.ok(existsSync(join(dist, 'ru', 'docs', 'index.html')));
  assert.ok(existsSync(join(dist, 'en', 'docs', 'quickstart', 'index.html')));
  assert.ok(existsSync(join(dist, 'ru', 'docs', 'quickstart', 'index.html')));
  assert.ok(existsSync(join(dist, 'pagefind')));
});

test('no built page, text file or sitemap advertises datatug.io/install/get-cli: the scripts are advertised at datatug.app only', opts, () => {
  const offenders = walk(dist).filter((f) => /\.(html|txt|xml|md|json|js|mjs)$/.test(f) && /datatug\.io\/install\/get-cli/.test(readFileSync(join(dist, f), 'utf8')));
  assert.deepEqual(offenders, []);
  for (const f of ['index.html', join('en', 'install', 'index.html'), join('en', 'agent-instructions', 'install', 'index.html'), join('en', 'docs', 'install', 'index.html')]) {
    const text = readFileSync(join(dist, f), 'utf8');
    assert.match(text, /datatug\.app\/install\/get-cli/, `${f} names the canonical script address`);
  }
  assert.match(readFileSync(join(dist, 'llms.txt'), 'utf8'), /https:\/\/datatug\.app\/install\/get-cli\.ps1/);
});

test('the home page carries the platform headline, one-line installer, interfaces and formats', opts, () => {
  const home = html('index.html');
  assert.match(home, /One platform\./);
  assert.match(home, /More from your data\./);
  assert.match(home, /curl -fsSL https:\/\/datatug\.app\/install\/get-cli \| sh/);
  assert.match(home, /irm https:\/\/datatug\.app\/install\/get-cli\.ps1 \| iex/);
  assert.match(home, /id="interfaces"/);
  assert.match(home, /id="ecosystem"/);
  assert.match(home, new RegExp(`href="${appHomeUrl(APP_ORIGIN)}"`));
  for (const format of ['Git-native projects', 'TugQL query language', 'MeaningGraph registry']) {
    assert.match(home, new RegExp(format));
  }
  for (const block of ['inGitDB', 'DALgo', 'SpecScore']) {
    assert.match(home, new RegExp(block));
  }
});

test('/ai/: the same three platform paths are built, in order, with registry statuses and supporting AI capabilities retained', opts, async () => {
  const { statusOf } = await import('@datatug/site-kit/features');
  const page = html('en', 'ai', 'index.html');
  const ways = [...page.matchAll(/<li class="way[^"]*" data-way="(\d)"[\s\S]*?<\/ul>\s*<\/li>/g)];
  assert.deepEqual(ways.map((w) => w[1]), ['1', '2', '3']);
  const expected = [['web-app', 'browser-chat-byok', 'web-managed-ai'], ['tui-app', 'cli-chat', 'cli-managed-ai'], ['skills-plugin', 'mcp-server', 'mcp-apps-explorer']];
  ways.forEach((w, i) => {
    const chips = [...w[0].matchAll(/data-feature="([\w-]+)" data-status="([\w-]+)"/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(chips.map((c) => c[0]), expected[i]);
    for (const [f, status] of chips) assert.equal(status, statusOf(f, false), f);
  });
  assert.match(page, /href="https:\/\/datatug\.ai\/#three-ways"/);
  assert.match(page, /data-feature="query-builder-ai" data-status="planned"/);
  assert.match(page, /data-feature="schema-discovery-ai" data-status="planned"/);
  assert.match(page, /data-feature="session-handoff" data-status="available"/);
  assert.match(page, /href="\/en\/docs\/integrations\/skills-claude-code\/?"/);
  // The home page presents the same three-way structure in its own platform design.
  assert.match(html('index.html'), /id="interfaces"[\s\S]*?In your browser[\s\S]*?In your terminal[\s\S]*?Integrated into your AI agent/);
  assert.match(html('ru', 'index.html'), /<html lang="ru"/);
});

test('the home page serves the platform home: hero install command, interfaces, open formats, built on, built with', opts, () => {
  const home = html('index.html');
  assert.match(home, /class="platform-hero"/, 'carries the platform hero');
  assert.match(home, /curl -fsSL https:\/\/datatug\.app\/install\/get-cli \| sh/, 'has one-line install');
  assert.match(home, /irm https:\/\/datatug\.app\/install\/get-cli\.ps1 \| iex/, 'has powershell install');
  assert.match(home, /id="interfaces"/, 'has interfaces section');
  assert.match(home, /id="open-formats"/, 'has open formats section');
  assert.match(home, /id="built-on"/, 'has built on section');
  assert.match(home, /id="ecosystem"/, 'has ecosystem section');
  assert.ok(existsSync(join(dist, 'en', 'apps', 'cli', 'index.html')), 'the English cli guide is built');
  assert.ok(existsSync(join(dist, 'ru', 'apps', 'cli', 'index.html')), 'the Russian cli guide is built');
  assert.ok(existsSync(join(dist, 'en', 'built-with', 'index.html')), 'the English built-with page is built');
  assert.ok(existsSync(join(dist, 'ru', 'built-with', 'index.html')), 'the Russian built-with page is built');
});

test('the platform home page has no link to datatug.io itself (a self-link) or bare app origin', opts, () => {
  const home = html('index.html');
  assert.doesNotMatch(home, /<a\b[^>]*href="https:\/\/datatug\.io\/?"/, 'no anchor link to datatug.io\'s own home');
  assert.doesNotMatch(home, /data-platform-whole|dt-platform__whole/);
});

test('the Claude Code skills docs page shows commands the plugin provides, and links the full list on DataTug.ai', opts, () => {
  const page = html('en', 'docs', 'integrations', 'skills-claude-code', 'index.html');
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

test('localized skills pages preserve their install commands and legacy paths redirect to English', opts, () => {
  const page = html('en', 'ai', 'skills', 'index.html');
  assert.match(page, /data-moved-notice[^>]*>This page now lives on DataTug\.ai: <a href="https:\/\/datatug\.ai\/skills\/"[^>]*>datatug\.ai\/skills<\/a>/);
  // the command that exists in the plugin (datatug/ai-plugin: skills/datatug-install), not the old /datatug:install
  assert.match(page, /\/datatug:datatug-install/);
  assert.doesNotMatch(page, /\/datatug:install/);
  const redirects = readFileSync(join(dist, '_redirects'), 'utf8');
  assert.match(redirects, /\/apps \/ 301/);
  assert.match(redirects, /\/ai\/skills \/en\/ai\/skills\/ 301/);
  assert.equal(SKILLS_MOVED_TO_AI, false);
  assert.match(html('sitemap.xml'), /<loc>https:\/\/datatug\.io\/en\/ai\/skills\/<\/loc>/, 'the localized page is in the sitemap');
});

test('the wording matches the products: a bare `datatug` starts the TUI, the plugin command is datatug-install, Codex is not claimed as working', opts, () => {
  // datatug/datatug-cli: `--tui` is accepted but ignored; a bare `datatug` starts the terminal UI
  assert.doesNotMatch(html('en', 'apps', 'cli', 'index.html'), /datatug --tui/);
  // datatug/ai-plugin: skills are named datatug-<skill>, invoked as /datatug:datatug-<skill>
  for (const f of pages()) assert.doesNotMatch(html(f), /\/datatug:install/, f);
  assert.match(html('en', 'docs', 'integrations', 'skills-claude-code', 'index.html'), /\/datatug:datatug-install/);
  // Codex is planned, not installable from the marketplace: the "Three ways" card does not say it runs DataTug
  const ai = html('en', 'ai', 'index.html');
  assert.doesNotMatch(ai, /Codex or any coding agent/);
  assert.match(ai, /MCP Apps/);
  assert.match(ai, /developer preview/);
});

/** Links that may point at the bare origin, because they NAME the site rather than open the app. Each is listed by page and text; `*` is every page (the footer). */
const NAMES_THE_SITE = [
  { page: '*', text: 'datatug.app ↗', why: 'the footer entry' },
  { page: 'terms/index.html', text: 'datatug.app', why: 'the terms page says where the hosted service is' },
];

test('a link to the app\'s origin always has a path (/home, /login, /demo, /subscribe ...); only the listed links that name the site may point at the bare origin', opts, () => {
  const origins = new Set(['https://datatug.app', APP_ORIGIN]); // the checkout pages keep production under an override
  const bare = [];
  const seen = { signIn: false, openApp: false, card: false };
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
        if (/^Open app$/.test(text)) { assert.equal(m[1], appHomeUrl(APP_ORIGIN)); seen.openApp = true; }
        if (/DataTug\.app/.test(text)) { assert.equal(m[1], appHomeUrl(APP_ORIGIN)); seen.card = true; }
      }
    }
  }
  assert.deepEqual(bare, [], 'these links point at the bare origin, which is the landing: give each the app\'s page (appHomeUrl / appSignInUrl), or, if it names the site, list it in NAMES_THE_SITE');
  assert.deepEqual(seen, { signIn: true, openApp: true, card: true }, 'the header\'s two buttons and a product link were found on the home page');
});

test('the header\'s menu has "Sign in" and "Open app" as two links, to the sign-in page and to the start page', opts, () => {
  let checked = 0;
  for (const f of pages()) {
    const page = html(f);
    if (!/<header\b[^>]*class="site-header"/.test(page)) continue; // the documentation has its own header
    const menu = page.match(/<details\b[^>]*class="[^"]*\bmobile-nav\b[^"]*"[^>]*>[\s\S]*?<\/details>/)?.[0];
    assert.ok(menu, `${f}: the site header has no menu`);
    const locMatch = f.match(/^([a-z\-]+)\//);
    const loc = locMatch ? locMatch[1] : 'en';
    const copy = siteCopy[loc] || siteCopy.en;
    const signInLabel = copy.signIn;
    const appLabel = copy.openApp;
    assert.ok(menu.includes(`<a href="${appSignInUrl(APP_ORIGIN)}">${signInLabel}</a><a href="${appHomeUrl(APP_ORIGIN)}">${appLabel} ↗</a>`), f);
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
  assert.match(readFileSync(join(dist, '_redirects'), 'utf8'), /^\/pricing\/? https:\/\/datatug\.app\/en\/pricing\/ 301$/m);
  // the sitemap and llms.txt do not list the old address
  assert.doesNotMatch(readFileSync(join(dist, 'sitemap-0.xml'), 'utf8'), /\/pricing\//);
  assert.doesNotMatch(readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8'), /pricing/);
  assert.match(readFileSync(join(root, 'public', 'llms.txt'), 'utf8'), /- Pricing: https:\/\/datatug\.app\/en\/pricing\/\n/);
});

test('TugQL: the first prose mention links to tugql.org, once, on the home pages and the docs (English and Russian), and never in code', { skip: !built }, () => {
  const mainOf = (html) => html.slice(html.indexOf('<main'));
  const link = /<a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a>/g;
  for (const p of ['index.html', 'ru/index.html', 'en/docs/concepts/http-sources/index.html', 'ru/docs/concepts/http-sources/index.html', 'en/docs/reference/cli/index.html', 'ru/docs/reference/cli/index.html']) {
    const html = readFileSync(join(dist, p), 'utf8');
    assert.equal((mainOf(html).match(link) ?? []).length, 1, `${p}: one linked mention`);
    assert.doesNotMatch(html, /<code[^>]*>[^<]*<a href="https:\/\/tugql\.org\//, `${p}: no link inside code`);
    assert.ok(!/<head>[\s\S]*<\/head>/.exec(html)[0].includes('tugql.org/"'), `${p}: none in the head`);
  }
});

test('TugQL: every built page has at most one prose link to tugql.org, never in a title, figure, code or control', { skip: !built }, async () => {
  const { tugqlLinkProblems } = await import('@datatug/site-kit/scripts/tugql-links.mjs');
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.html') ? [join(d, f)] : []));
  for (const file of walk(dist)) assert.deepEqual(tugqlLinkProblems(readFileSync(file, 'utf8')), [], file.slice(dist.length));
});
