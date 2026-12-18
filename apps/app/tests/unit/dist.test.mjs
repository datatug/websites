/**
 * Checks on the built site (dist/). `pnpm test` builds first, so rendered assertions run from a clean checkout.
 * Direct node invocation may inspect an existing build; CI treats missing output as a failure.
 *
 * The build mode (live demo or fallback, indexable or not) is read from the BUILD OUTPUT, never from the environment: the
 * tests check what was built, and a test that read the variable could pass on a build made with another value. CI builds each
 * configuration and states which one it expects (scripts/expect-build.mjs).
 *
 * The two rules that matter most are the first two. On datatug.app every path the landing does not own is answered by the
 * app with status 200, so a file in the wrong place, or a link to a path this site does not serve, never shows as broken.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { headerBlocks } from '../../scripts/headers-file.mjs';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';
import { INNER_PAGES, FEATURE_PAGES, CHALLENGE_LANDING_PAGES, GUIDE_PAGES, COMPARE_PAGES, DATABASE_PAGES, LEARN_ARTICLES, UNDER_THE_HOOD_PAGES, PAIN_POINT_PAGES, SOLUTION_PAGES, PERSONA_PAGES } from '../../src/links.ts';
import { features } from '../../src/content/features.ts';
import { featureScreenshots } from '../../src/content/feature-screenshots.ts';
import { LINKS } from '../../src/links.ts';
import { DEMO_PAGE_LOCALES, demoPageCopy } from '../../src/i18n/demo-page.ts';
import { VIDEO_LOCALES } from '../../src/data/videos.ts';
import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { pricingDescription } from '@datatug/site-kit/pricing/lib.mjs';
const LANG_CATALOG = {
  en: { code: 'en', label: 'English', tag: 'en' },
  es: { code: 'es', label: 'Español', tag: 'es' },
  de: { code: 'de', label: 'Deutsch', tag: 'de' },
  fr: { code: 'fr', label: 'Français', tag: 'fr' },
  it: { code: 'it', label: 'Italiano', tag: 'it' },
  pl: { code: 'pl', label: 'Polski', tag: 'pl' },
  'pt-br': { code: 'pt-br', label: 'Português (BR)', tag: 'pt-BR' },
  ru: { code: 'ru', label: 'Русский', tag: 'ru' },
  tr: { code: 'tr', label: 'Türkçe', tag: 'tr' },
  uk: { code: 'uk', label: 'Українська', tag: 'uk' },
  ja: { code: 'ja', label: '日本語', tag: 'ja' },
  'zh-cn': { code: 'zh-cn', label: '中文', tag: 'zh-CN' },
  'zh-tw': { code: 'zh-tw', label: '繁體中文', tag: 'zh-TW' },
  ko: { code: 'ko', label: '한국어', tag: 'ko' },
};
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { techStackCopy } from '@datatug/site-kit/tech-stack-copy';
import { ETL_LOCALES, ETL_SOURCES, OPENFLANGE, etlCopyLinks, etlShared } from '@datatug/site-kit/etl';
import { FEATURES } from '@datatug/site-kit/features';
import { etlPageCopy } from '../../src/i18n/etl-page.ts';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (p) => readFileSync(join(dist, p), 'utf8');

/** Every file under dist/, as a path relative to it with forward slashes. */
function files(dir = dist) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]));
}
/** The home pages for all supported locales: `/` and `/en/` are one English page. */
const HOMES = { '/': 'index.html', ...Object.fromEntries(LOCALES.map((l) => [`/${l}/`, `${l}/index.html`])) };
/** `install/404.html` is the plain-text 404 of /install/ (the nearest 404.html answers a miss), not a page of the site. */
const PLAIN_TEXT_404 = 'install/404.html';
const homes = built ? Object.fromEntries(Object.entries(HOMES).map(([url, file]) => [url, read(file)])) : {};
const indexable = built && !/<meta name="robots" content="noindex/.test(homes['/en/']);
const demoMode = (html) => html.match(/<div class="dt-ask[^"]*"[^>]*data-live="(true|false)"/)?.[1];
const live = built && demoMode(homes['/en/']) === 'true';
const projectChat = built && /<div class="dt-ask[^"]*"[^>]*data-project-live="true"/.test(homes['/en/']);

/** Text a visitor can see or a screen reader can announce: text nodes plus label-like attributes; code samples excluded. */
function visibleText(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<(pre|code|kbd)\b[\s\S]*?<\/\1>/g, ' ');
  const attrs = [...body.matchAll(/\s(?:aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const texts = body.replace(/<[^>]+>/g, '\n').split('\n');
  return [...texts, ...attrs].map((t) => t.replace(/&[a-z#0-9]+;/g, ' ').trim()).filter(Boolean);
}

// ---- 1. where files may be ----

/** The files that sit at the root: nothing else may. Every other non-HTML file is under /static/. */
const ROOT_FILES = ['_headers', '_redirects', 'robots.txt', 'llms.txt', 'favicon.ico', 'favicon.svg', 'sitemap-index.xml', 'sitemap-0.xml'];
/** The CLI scripts, at the root since the founder decision of 2026-11-04: each is an exact route of the Worker (wrangler.jsonc). */
const CLI_SCRIPTS = ['get-cli', 'get-cli.ps1', 'run-cli', 'run-cli.ps1'];

/**
 * /install/ was the installers' home until 2026-11-04 and now holds only its plain-text 404: /install/get-cli and get-cli.ps1 are redirects
 * (dist/_redirects) to the root addresses, which stay in the CLI's README and in users' shell history. Nothing else may sit there.
 */
const INSTALL_FILES = ['install/404.html'];

test('every file that is not an HTML page is under /static/, except the few that must sit at the root, the CLI scripts and the 404 of /install/', opts, () => {
  const misplaced = files().filter((f) => !f.endsWith('.html') && !f.startsWith('static/') && !ROOT_FILES.includes(f) && !CLI_SCRIPTS.includes(f) && !INSTALL_FILES.includes(f));
  assert.deepEqual(misplaced, [], 'a file outside /static/ would be answered by the Worker only if a route named it, and by the app (status 200) if not');
  // the bundled scripts and styles are among them
  assert.ok(files().some((f) => /^static\/_astro\/.+\.css$/.test(f)), 'the bundled styles are under /static/_astro/');
  assert.ok(!files().some((f) => f.startsWith('_astro/')), 'build.assets puts the bundle under /static/');
});

test('every HTML page is one the Worker has a route for: home, English pages, and 404', opts, () => {
  const pages = files().filter((f) => f.endsWith('.html') && f !== PLAIN_TEXT_404).sort();
  const expected = ['en/learn/index.html', 'en/learn/sql/index.html', 'en/learn/ai/index.html', 'en/learn/sql/joins-vs-subqueries/index.html', 'en/learn/sql/window-functions/index.html', 'en/learn/sql/where-vs-having/index.html', 'en/learn/sql/group-by-and-having/index.html', ...LEARN_ARTICLES.map((p) => `en/learn/${p}/index.html`), '404.html', 'index.html', ...LOCALES.flatMap((l) => [`${l}/404.html`, `${l}/404/index.html`, `${l}/index.html`, `${l}/about/tech-stack/index.html`]), ...INNER_PAGES.map((p) => `en/${p}/index.html`), ...DATABASE_PAGES.map((p) => `en/supported-databases/${p}/index.html`), ...COMPARE_PAGES.map((p) => `en/compare/${p}/index.html`), 'en/under-the-hood/index.html', ...UNDER_THE_HOOD_PAGES.map((p) => `en/under-the-hood/${p}/index.html`), 'en/pain-points/index.html', ...PAIN_POINT_PAGES.map((p) => `en/pain-points/${p}/index.html`), 'en/solutions/index.html', ...SOLUTION_PAGES.map((p) => `en/solutions/${p}/index.html`), 'en/for/index.html', ...PERSONA_PAGES.map((p) => `en/for/${p}/index.html`), 'en/features/index.html', ...FEATURE_PAGES.map((p) => `en/features/${p}/index.html`), ...CHALLENGE_LANDING_PAGES.map((p) => `en/features/${p}/index.html`), ...GUIDE_PAGES.map((p) => `en/features/${p}/index.html`), ...DEMO_PAGE_LOCALES.map((l) => `${l}/demo/index.html`), ...VIDEO_LOCALES.map((l) => `${l}/videos/index.html`), ...ETL_LOCALES.map((l) => `${l}/etl/index.html`)].sort();
  assert.deepEqual(pages, expected, 'every marketing page must be explicitly built, including all localized tech stack pages');
});

test('the root holds only the pages, the static files and CLI scripts the Worker routes by name, the edge rules, /static/, /install/ and the locale folders', opts, () => {
  const rootEntries = readdirSync(dist).sort();
  assert.deepEqual(rootEntries, ['404.html', '_headers', '_redirects', ...LOCALES, ...CLI_SCRIPTS, 'favicon.ico', 'favicon.svg', 'index.html', 'install', 'llms.txt', 'robots.txt', 'sitemap-0.xml', 'sitemap-index.xml', 'static'].sort());
  assert.equal(LOCALES.length, 14);
});

test('tech stack pages are real localized files with their own SEO and sitemap entries', opts, () => {
  assert.deepEqual(Object.keys(techStackCopy).sort(), [...LOCALES].sort());
  const sitemap = read('sitemap-0.xml');
  for (const locale of LOCALES) {
    const path = `${locale}/about/tech-stack/index.html`;
    const html = read(path);
    const url = `https://datatug.app/${locale}/about/tech-stack/`;
    assert.match(html, new RegExp(`<html lang="${LANG_CATALOG[locale].tag}"`), path);
    assert.match(html, /"@type":"AboutPage"/, path);
    assert.match(html, new RegExp(`<link rel="canonical" href="${url.replaceAll('.', '\\.')}"`), path);
    assert.match(sitemap, new RegExp(`<loc>${url.replaceAll('.', '\\.')}<\\/loc>`), path);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, path);
    assert.ok(html.includes(`href="/${locale}/about/tech-stack/"`), `${path}: footer link`);
  }
});

// ---- 2. root-relative links ----

const localesPattern = LOCALES.map((l) => l.replace('-', '\\-')).join('|');
/** The root-relative addresses a page may use: this site's own, and the app's own routes (the app answers those paths itself). */
const ALLOWED = new RegExp(`^\\/(?:$|(?:${localesPattern})(?:[/?#]|$)|static\\/|favicon\\.(?:svg|ico)$|(?:home|login|demo|subscribe)(?:[/?#]|$)|project\\/)`);

/** Every address in `href`, `xlink:href`, `src`, `srcset`, `imagesrcset`, `action`, `formaction`, `poster`, `content` and `data-*` attributes, and every CSS `url(…)`, with where it was found. */
function addressesIn(name, text) {
  const out = [];
  for (const m of text.matchAll(/\s(?:href|xlink:href|src|action|formaction|poster|content|data-[\w-]+)\s*=\s*"([^"]*)"/g)) out.push([name, m[1]]);
  for (const m of text.matchAll(/\s(?:image)?srcset\s*=\s*"([^"]*)"/g)) for (const part of m[1].split(',')) out.push([name, part.trim().split(/\s+/)[0]]);
  for (const m of text.matchAll(/url\(\s*(['"]?)([^)'"]*)\1\s*\)/g)) out.push([name, m[2]]);
  return out;
}

test('no page or stylesheet links to a root-relative address other than this site\'s own and the app\'s own routes', opts, () => {
  const sources = files().filter((f) => f.endsWith('.html') || f.endsWith('.css'));
  assert.ok(sources.length >= 8);
  const bad = [];
  let checked = 0;
  for (const f of sources) {
    for (const [name, address] of addressesIn(f, read(f))) {
      if (!address.startsWith('/')) continue;
      checked++;
      if (address.startsWith('//') || !ALLOWED.test(address)) bad.push(`${name}: ${address}`);
    }
  }
  assert.deepEqual(bad, [], 'on datatug.app any other path is the app, which answers 200: a wrong link would never show as broken');
  assert.ok(checked > 200, `only ${checked} root-relative addresses checked`);
});

test('the rule itself: it lets the allowed addresses through and stops every other kind', () => {
  for (const ok of ['/', '/en/', '/ru/', '/en/404/', '/ru/#x', '/static/_astro/a.css', '/static/illustrations/tug-110.webp', '/favicon.svg', '/favicon.ico', '/home', '/login', '/demo?q=1', '/project/github.com/o/r', '/subscribe']) assert.ok(ALLOWED.test(ok), ok);
  for (const bad of ['/docs/', '/install/', '/pricing/', '/ai/', '/ways-to-use/#use-cases', '/_astro/a.css', '/illustrations/tug-110.webp', '/datatug-logo.png', '/enough', '/en-GB/', '/homes', '/login-help', '/sitemap-index.xml', '/robots.txt', '/my']) assert.ok(!ALLOWED.test(bad), bad);
  assert.deepEqual(addressesIn('p', '<a href="/docs/">x</a><img src="/a.png" srcset="/a-1.webp 1x, /a-2.webp 2x"><style>a{background:url(/b.png)}</style><form action="/q">'), [['p', '/docs/'], ['p', '/a.png'], ['p', '/q'], ['p', '/a-1.webp'], ['p', '/a-2.webp'], ['p', '/b.png']]);
  // the attributes that can also carry a path: a meta tag's content, an SVG's xlink:href, a preload's imagesrcset
  assert.deepEqual(addressesIn('p', '<meta property="og:image" content="/og.png"><use xlink:href="/sprite.svg#a"/><link rel="preload" imagesrcset="/i-1.webp 1x, /i-2.webp 2x">'), [['p', '/og.png'], ['p', '/sprite.svg#a'], ['p', '/i-1.webp'], ['p', '/i-2.webp']]);
});

test('every address of this site that a page names exists in the build', opts, () => {
  const missing = [];
  for (const f of files().filter((x) => x.endsWith('.html') || x.endsWith('.css'))) {
    for (const [name, address] of addressesIn(f, read(f))) {
      if (!address.startsWith('/') || address.startsWith('//') || !new RegExp(`^\\/(?:static\\/|favicon\\.|(?:${localesPattern})\\/|$)`).test(address)) continue;
      const path = address.replace(/[?#].*$/, '');
      const target = path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1);
      if (!existsSync(join(dist, target))) missing.push(`${name}: ${address}`);
    }
  }
  assert.deepEqual(missing, []);
});

// ---- 3. head: language, canonical, hreflang, indexing ----

test('every page declares its language, and the English home page is one page at / and /en/', opts, () => {
  assert.match(homes['/'], /<html lang="en"/);
  assert.match(homes['/en/'], /<html lang="en"/);
  for (const l of LOCALES) {
    assert.match(homes[`/${l}/`], new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`));
  }
  assert.equal(homes['/'], homes['/en/'], '/ and /en/ are the same page (the bare root is an exact route of the Worker that serves dist/index.html; /en/ is its own, identical page)');
  for (const l of LOCALES) {
    assert.match(read(`${l}/404/index.html`), new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`));
    assert.match(read(`${l}/404.html`), new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`));
  }
  assert.match(read('404.html'), new RegExp(`<html lang="${DEFAULT_LOCALE}"`));
});

test('canonical: the English home page names https://datatug.app/ on both / and /en/, and translated home pages name their respective addresses', opts, () => {
  const canonical = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(canonical(homes['/']), ['https://datatug.app/']);
  assert.deepEqual(canonical(homes['/en/']), ['https://datatug.app/']);
  for (const l of LOCALES) {
    if (l === 'en') continue;
    assert.deepEqual(canonical(homes[`/${l}/`]), [`https://datatug.app/${l}/`]);
  }
  for (const url of Object.keys(homes)) assert.match(homes[url], new RegExp(`<meta property="og:url" content="${canonical(homes[url])[0]}"`));
});

test('hreflang: all locales on every home page, and x-default to /', opts, () => {
  const cluster = (html) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
  const want = ['x-default https://datatug.app/', ...LOCALES.map((l) => `${LANG_CATALOG[l].tag} ${l === 'en' ? 'https://datatug.app/' : `https://datatug.app/${l}/`}`)].sort();
  for (const url of Object.keys(homes)) assert.deepEqual(cluster(homes[url]), want, url);
});

test('the 404 pages are noindex whatever the build says, name no canonical address and no hreflang cluster, and lead to the home page and to the app', opts, () => {
  const fList = ['404.html', ...LOCALES.flatMap((l) => [`${l}/404/index.html`, `${l}/404.html`])];
  for (const f of fList) {
    const html = read(f);
    assert.match(html, /<meta name="robots" content="noindex">/, f);
    assert.doesNotMatch(html, /rel="canonical"|rel="alternate"/, f);
    const m = f.match(/^([\w-]+)\//);
    const l = m ? m[1] : 'en';
    assert.match(html, new RegExp(`<a class="home-button primary" href="${l === 'en' ? '/' : `/${l}/`}">`), `${f}: a link to the home page (English: the bare root)`);
    assert.match(html, /<a class="home-button secondary" href="https:\/\/datatug\.app\/home">/, `${f}: a link to the app`);
  }
  for (const l of LOCALES) {
    assert.equal(read(`${l}/404.html`), read(`${l}/404/index.html`));
  }
  assert.equal(read('404.html'), read('en/404/index.html'), 'the root 404 page is the English one');
});

test('indexing is off by default: the meta tag, the header and robots.txt tell one story, and sitemap lists pages', opts, () => {
  const headers = read('_headers');
  assert.equal(headers.split('\n\n')[0].includes('X-Robots-Tag: noindex'), !indexable, 'header vs meta');
  for (const url of Object.keys(homes)) assert.equal(/<meta name="robots" content="noindex">/.test(homes[url]), !indexable, `${url} meta`);
  // robots.txt never blocks crawling (a crawler that cannot fetch a page cannot see its noindex) and names the sitemap
  assert.equal(read('robots.txt'), 'User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: https://datatug.app/sitemap-index.xml\n');
  assert.deepEqual(files().filter((f) => /^sitemap.*\.xml$/.test(f)).sort(), ['sitemap-0.xml', 'sitemap-index.xml'].sort());
  for (const url of Object.keys(homes)) assert.doesNotMatch(homes[url], /rel="sitemap"/);
});

test('every built page except the 404s has one h1, a title of at most 60 characters, a 140-160 character description, a canonical address and social tags', opts, () => {
  const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"');
  const pages = files().filter((f) => f.endsWith('.html') && f !== PLAIN_TEXT_404 && !f.includes('404'));
  assert.ok(pages.length > 20);
  for (const f of pages) {
    const html = read(f);
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
    assert.ok(title.length > 0 && title.length <= 60, `${f} title is ${title.length} characters: ${title}`);
    assert.ok(description.length >= 140 && description.length <= 160, `${f} description is ${description.length} characters: ${description}`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${f}: one h1`);
    assert.match(html, /<link rel="canonical" href="https:\/\/datatug\.app/, f);
    for (const name of ['twitter:title', 'twitter:description', 'twitter:image']) assert.match(html, new RegExp(`name="${name}"`), f);
    for (const property of ['og:title', 'og:description', 'og:url', 'og:image']) assert.match(html, new RegExp(`property="${property}"`), f);
  }
  const home = read('index.html');
  assert.match(home, /"@type":"Organization","@id":"https:\/\/datatug\.app\/#organization","name":"Sneat Co\."/);
  assert.match(home, /"@type":"WebSite"/);
  assert.match(home, /"publisher":\{"@id":"https:\/\/datatug\.app\/#organization"\}/);
  assert.match(home, /"@type":"SoftwareApplication"/);
  assert.match(home, /"creator":\{"@id":"https:\/\/datatug\.app\/#organization"\}/);
  assert.match(home, /"name":"Free","price":"0","priceCurrency":"EUR"/);
  // Pro is an offer only when this build's pricing page ships a live Subscribe link. Business is never an offer.
  const proLive = /data-subscribe="available"[^>]*data-plan="pro"/.test(read('en/pricing/index.html'));
  const pro = PRICING.plans.find((plan) => plan.id === 'pro');
  if (proLive) assert.match(home, new RegExp(`"name":"Pro","price":"${pro.monthly}"`));
  else assert.doesNotMatch(home, /"name":"Pro"/);
  assert.doesNotMatch(home, /"name":"Business"/);
  for (const html of Object.values(homes)) {
    assert.match(html, /"name":"Sneat Co\."/);
    assert.doesNotMatch(html, /"@type":"Person"/);
  }
  assert.match(read('en/ways-to-use/index.html'), /"@type":"BreadcrumbList"/);
  assert.doesNotMatch(read('404.html'), /SoftwareApplication|BreadcrumbList/);
});

test('pricing FAQ JSON-LD matches the visible questions, and article pages name Sneat Co.', opts, () => {
  const html = read('en/pricing/index.html');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const faq = blocks.flat().find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq, 'FAQPage');
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const support = faq.mainEntity.find((item) => item.name === 'How do I ask for a refund or a plan change?');
  assert.equal(support?.acceptedAnswer.text, 'Write to support@sneat.co.');
  assert.match(html, /<h3>How do I ask for a refund or a plan change\?<\/h3><p>Write to <a href="mailto:support@sneat\.co">support@sneat\.co<\/a>\.<\/p>/);
  for (const item of faq.mainEntity) {
    const shown = html.match(new RegExp(`<h3>${escapeRegExp(item.name)}</h3><p>([\\s\\S]*?)</p>`));
    assert.ok(shown, item.name);
    if (item === support) continue;
    assert.equal(shown[1].split('&#39;').join("'"), item.acceptedAnswer.text);
  }
  assert.ok(faq.mainEntity.some((item) => item.name === 'Who gets the launch price?'));
  const article = read('en/learn/sql/joins-vs-subqueries/index.html');
  assert.match(article, /"author":\{"@type":"Organization","name":"Sneat Co\.","url":"https:\/\/datatug\.app\/"\}/);
  assert.match(article, /"publisher":\{"@type":"Organization","name":"Sneat Co\.","url":"https:\/\/datatug\.app\/"\}/);
  assert.match(article, /By DataTug/);
  assert.doesNotMatch(article, /"@type":"Person"/);
  const pain = read(`en/pain-points/${PAIN_POINT_PAGES[0]}/index.html`);
  assert.match(pain, /"author":\{"@type":"Organization","name":"Sneat Co\.","url":"https:\/\/datatug\.app\/"\}/);
  assert.doesNotMatch(pain, /"@type":"Person"/);
});

test('the sitemap lists the pages and every address in it is a built page', opts, () => {
  const sitemap = read('sitemap-0.xml');
  assert.match(sitemap, /<loc>https:\/\/datatug\.app\/<\/loc>/);
  for (const l of LOCALES) {
    if (l === 'en') continue;
    assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/${l}/</loc>`));
  }
  for (const page of INNER_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/${page}/</loc>`));
  for (const slug of DATABASE_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/supported-databases/${slug}/</loc>`));
  for (const slug of FEATURE_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/features/${slug}/</loc>`));
  for (const slug of CHALLENGE_LANDING_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/features/${slug}/</loc>`));
  for (const slug of GUIDE_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/features/${slug}/</loc>`));
  for (const slug of COMPARE_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/compare/${slug}/</loc>`));
  for (const slug of LEARN_ARTICLES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/learn/${slug}/</loc>`));
  assert.match(sitemap, /<loc>https:\/\/datatug\.app\/en\/pain-points\/<\/loc>/);
  for (const slug of PAIN_POINT_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/pain-points/${slug}/</loc>`));
  assert.match(sitemap, /<loc>https:\/\/datatug\.app\/en\/solutions\/<\/loc>/);
  for (const slug of SOLUTION_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/solutions/${slug}/</loc>`));
  assert.match(sitemap, /<loc>https:\/\/datatug\.app\/en\/for\/<\/loc>/);
  for (const slug of PERSONA_PAGES) assert.match(sitemap, new RegExp(`<loc>https://datatug\\.app/en/for/${slug}/</loc>`));
  assert.doesNotMatch(sitemap, /directions|\/404/);
  // every address in the sitemap is a built page
  const urls = new Set([...sitemap.matchAll(/(?:<loc>|href=")(https:\/\/datatug\.app[^<"]*)/g)].map((m) => m[1]));
  assert.ok(urls.size >= 10);
  for (const u of urls) {
    const path = new URL(u).pathname;
    const target = path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1);
    assert.ok(existsSync(join(dist, target)), `the sitemap points at ${u}, which is not a built page`);
  }
});

// The pricing page (and its preview states) is the one exception: datatug.io's page declared no-referrer, and its Subscribe links lead to the app, now a same-origin navigation.
const PRICING_PAGE = /^(?:en\/pricing\/|directions\/pricing\/[^/]+\/)index\.html$/;
test('the referrer policy is same-origin on every page and in _headers (the app gets the landing\'s address, every other site gets none), except the pricing page, which sends none at all', opts, () => {
  const pages = files().filter((f) => f.endsWith('.html') && f !== PLAIN_TEXT_404);
  assert.ok(pages.length >= 8);
  for (const f of pages) assert.deepEqual([...read(f).matchAll(/<meta name="referrer" content="([^"]*)"/g)].map((m) => m[1]), [PRICING_PAGE.test(f) ? 'no-referrer' : 'same-origin'], f);
  assert.ok(pages.some((f) => PRICING_PAGE.test(f)), 'the pricing page is among the pages');
  assert.match(read('_headers'), /^ {2}Referrer-Policy: same-origin$/m, 'the header agrees with the meta tag');
});

test('edge headers: security headers, immutable hashed assets, and the policy that lets the Ask hand-off leave for the app', opts, () => {
  const h = read('_headers');
  for (const name of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:', 'Content-Security-Policy:', "frame-ancestors 'none'", "form-action 'self' https://datatug.app", 'frame-src https://www.youtube-nocookie.com']) assert.ok(h.includes(name), name);
  assert.match(h, /\/static\/_astro\/\*\n\s+Cache-Control: public, max-age=31536000, immutable/);
  assert.doesNotMatch(h, /Strict-Transport-Security/, 'HSTS is the zone\'s decision, and a browser cannot be told to forget it');
});

test('the four CLI scripts sit at the root, byte-identical to the source files; /install/ holds only a plain-text 404, never an HTML page', opts, () => {
  for (const f of CLI_SCRIPTS) {
    const src = fileURLToPath(new URL(`../../public/${f}`, import.meta.url));
    assert.ok(readFileSync(join(dist, f)).equals(readFileSync(src)), `${f} is copied unchanged`);
  }
  assert.match(read('get-cli'), /^#!\/bin\/sh\n/);
  assert.match(read('run-cli'), /^#!\/bin\/sh\n/);
  assert.match(read('get-cli.ps1'), /^# Install an official DataTug CLI release/);
  assert.match(read('run-cli.ps1'), /^# Run the DataTug CLI/);
  assert.deepEqual(files().filter((f) => f.startsWith('install/')).sort(), INSTALL_FILES);
  // the nearest 404.html answers a miss under /install/ (the _headers rule below makes it text/plain): it must not be an HTML document
  const missing = read('install/404.html');
  assert.doesNotMatch(missing, /<\/?(html|head|body|script|a)\b|<!doctype/i);
  assert.match(missing, /^datatug install: not found\./);
  assert.ok(missing.includes('https://datatug.app/get-cli ') && missing.includes('https://datatug.app/get-cli.ps1 '), 'it names the real addresses');
  assert.doesNotMatch(missing, /datatug\.app\/install\//);
});

test('the CLI scripts and /install/ are plain text, never sniffed or framed, never indexed (even in an indexable build), and not in the sitemap', opts, () => {
  const h = read('_headers');
  for (const path of ['/install/*', ...CLI_SCRIPTS.map((f) => `/${f}`)]) {
    const lines = headerBlocks(h).get(path);
    assert.ok(lines, `_headers has a ${path} block`);
    const block = lines.map((l) => `  ${l}`).join('\n');
    assert.match(block, /^ {2}Content-Type: text\/plain; charset=utf-8$/m, path);
    assert.match(block, /^ {2}Cache-Control: public, max-age=0, must-revalidate$/m, path);
    assert.match(block, /^ {2}X-Robots-Tag: noindex, nofollow$/m, `${path}: noindex whatever the build mode is`);
    // the page-only headers are detached; nosniff (from /*) is NOT
    for (const name of ['Content-Security-Policy', 'X-Frame-Options', 'Permissions-Policy']) assert.match(block, new RegExp(`^ {2}! ${name}$`, 'm'), `${path}: ${name}`);
    assert.doesNotMatch(block, /X-Content-Type-Options|Content-Disposition/, path);
  }
  assert.match(h, /^\/\*\n(?: {2}.+\n)*? {2}X-Content-Type-Options: nosniff$/m);
  assert.doesNotMatch(read('sitemap-0.xml'), /install|get-cli|run-cli/);
});

test('datatug.app\'s root is the single source and the only advertised home of the install scripts: every page, doc and snippet names https://datatug.app/get-cli..., none names datatug.io/install/get-cli or datatug.app/install/get-cli, and no other app carries a copy', () => {
  const repo = fileURLToPath(new URL('../../../../', import.meta.url));
  const named = new Set();
  const stale = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (['node_modules', 'dist', '.git', '.astro', '.wrangler'].includes(e.name)) continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(astro|md|mdx|ts|tsx|txt|mjs|json|jsonc|html|xml|yml)$/.test(e.name) && !/(\.test\.mjs|\.spec\.ts)$/.test(e.name)) {
        const text = readFileSync(p, 'utf8');
        for (const m of text.matchAll(/https:\/\/datatug\.app\/((?:get|run)-cli(?:\.ps1)?)\b/g)) named.add(m[1]);
        // datatug.io/install/get-cli(.ps1) and datatug.app/install/get-cli(.ps1) are redirects that must keep working for ever; the only files that may spell
        // them are this app's README and astro.config.mjs and datatug.io's redirects.mjs, which record the redirects
        if (/datatug\.(?:io|app)\/install\/get-cli/.test(text) && !/apps\/(?:app\/README\.md|app\/astro\.config\.mjs|io\/redirects\.mjs)$/.test(p.split('\\').join('/'))) stale.push(relative(repo, p));
      }
    }
  };
  walk(join(repo, 'apps'));
  walk(join(repo, 'packages'));
  walk(join(repo, 'docs'));
  assert.deepEqual([...named].sort(), ['get-cli', 'get-cli.ps1', 'run-cli', 'run-cli.ps1'], 'the docs name all four scripts at datatug.app');
  assert.deepEqual(stale, [], 'these still advertise datatug.io/install/get-cli(.ps1) or datatug.app/install/get-cli(.ps1)');
  for (const other of ['ai', 'io']) assert.equal(existsSync(join(repo, `apps/${other}/public/install`)), false, `apps/${other} must not carry a copy of the scripts (apps/app/public/install is the one source)`);
  for (const f of CLI_SCRIPTS) assert.ok(existsSync(join(repo, `apps/app/public/${f}`)), f);
  assert.ok(!existsSync(join(repo, 'apps/app/public/install/get-cli')) && !existsSync(join(repo, 'apps/app/public/install/get-cli.ps1')), 'no second copy under /install/');
});

// ---- 4. the words ----

test('no unfilled {placeholder} reaches any page, in any language', opts, () => {
  for (const [url, html] of Object.entries(homes)) assert.deepEqual(visibleText(html).filter((t) => /\{[a-zA-Z]\w*\}/.test(t)), [], url);
});

test('the Russian page carries no English prose (labels, aria text, alt text and meta copy included)', opts, () => {
  const html = homes['/ru/'];
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  assert.deepEqual(visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/');
  for (const prop of ['og:title', 'og:description', 'description']) {
    const m = html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`));
    assert.ok(m, `missing ${prop}`);
    assert.match(m[1], /[А-Яа-яЁё]/, `${prop} is not Russian: ${m[1]}`);
  }
  // every English string of the dictionary that has a different Russian one is absent from the Russian page
  const leaves = (n, out = []) => (typeof n === 'string' ? (out.push(n), out) : (Object.values(n).forEach((v) => leaves(v, out)), out));
  const ruLeaves = new Set(leaves(ru));
  const text = visibleText(html).join('\n');
  for (const s of leaves(en)) {
    // names of Chinook's tables and columns are data: they are the same in every language
    if (ruLeaves.has(s) || s.includes('{') || !/[A-Za-z]{4,}/.test(s) || ['Country', 'Customer', 'Total', 'Invoices'].includes(s)) continue;
    const word = new RegExp(`(?<![A-Za-z])${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z])`);
    assert.ok(!word.test(text), `English string on /ru/: ${s}`);
  }
  assert.match(html, /Любые данные\./);
  assert.match(html, /базам данных/);
});

/**
 * What the built Russian page may say in Latin letters, word by word: product, technology and data names, the language switcher's own labels and the plan names.
 * The kit's strings (the platform strip, the Ask composer, the pricing summary, the status labels) are on the page too, and the dictionaries' test cannot see them:
 * an English word that gets in through them (the pricing summary said «AI-провайдера» and «управляемый AI») is found here and nowhere else.
 */
const LATIN_ON_RU = new Set([
  // Database and file-format names in the CLI support list retain their official spelling.
  'DuckDB', 'Parquet', 'OpenVaultDB', 'MongoDB', 'Redis', 'CouchDB', 'PostgREST', 'libSQL', 'Typesense', 'ClickHouse',
  'DynamoDB', 'Athena', 'InfluxDB', 'Cosmos', 'DB', 'Convex', 'Cloudflare', 'KV',
  // ISO currency codes in the multi-tenant reconciliation example (factory C's FRF against EUR elsewhere)
  'EUR', 'FRF',
  'DataTug', 'datatug', 'DataTug.ai', 'DataTug.app', 'DataTug.io', 'DALgo', 'GitHub', 'YouTube', 'Incidentius', 'Incidentius.com', 'Perimeter', 'Claude', 'Code', 'Chinook', 'Context', 'Bag', 'TugQL', 'CLI', 'MCP', 'API', 'HTTP', 'REST', 'CSV', 'SQL', 'Server', 'SQLite', 'OVDB', 'PostgreSQL', 'MySQL', 'Oracle', 'BigQuery',
  'Snowflake', 'Databricks', 'Airtable', 'Google', 'Sheets', 'Firestore', 'GraphQL', 'Notion', 'inGitDB', 'Go', 'English', 'EN', 'RU', 'Free', 'Pro', 'Business', 'Enterprise',
  // the language switcher's native labels
  'Espa', 'ol', 'Deutsch', 'ais', 'Italiano', 'Polski', 'Portugu', 'BR', 'rk',
  // the pictured data: Chinook's tables and columns, and people's names
  'Customer', 'Invoice', 'InvoiceLine', 'Country', 'Track', 'Album', 'Artist', 'Genre', 'Playlist', 'Employee', 'MediaType', 'Id', 'Name', 'Email', 'Total', 'CustomerId', 'InvoiceDate', 'InvoiceId', 'TrackId', 'UnitPrice', 'AlbumId', 'GenreId', 'Code', 'Region', 'Population',
  // the home page's MeaningGraph section: the registry's name (the word regex stops at the slash of «I/O») and its example meanings, which keep their names
  'MeaningGraph', 'MeaningGraph.I', 'Order',
  // the demo page (/ru/demo/): the second sample database, the query language's second form, and the demo's environments
  'Northwind', 'YAML', 'LOCAL', 'PROD', 'Git',
  // the ETL use case on the home page and the footer's link to the ETL landing: the acronym, the open standard, two languages a pipe can be
  // written in, and the DataTug CLI release that runs pipelines
  'ETL', 'OpenFlange', 'Python', 'Starlark', 'v0.162.0',
  'Customer.Id', 'Invoice.CustomerId', 'Helena', 'Hol', 'Gruber', 'Astrid', 'Daan', 'Peeters', 'Tremblay', 'Fran', 'ois', 'Lu', 'Gon', 'alves',
]);
/** The Russian analytics banner's wording is fixed by the contract shared with the app: «Google Analytics», and «Cookie» in Latin letters. That exemption is for the banner alone. */
const BANNER = /<section class="dt-consent"[\s\S]*?<\/section>/;
const LATIN_IN_BANNER = new Set(['Google', 'Analytics', 'Cookie']);
// The protocol name is a compound proper name; standalone «Apps» remains untranslated prose.
const MCP_APPS_NAME = /(?<![A-Za-z0-9._-])MCP Apps(?![A-Za-z0-9_-]|\.[A-Za-z0-9])/g;
const latinWords = (html) => {
  html = html.replace(BANNER, ' ');
  const meta = ['og:title', 'og:description', 'description'].map((prop) => html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`))?.[1] ?? '');
  return [...new Set([...visibleText(html), ...meta].flatMap((t) => t.replace(MCP_APPS_NAME, 'MCP').match(/[A-Za-z][A-Za-z0-9._-]*/g) ?? []).map((w) => w.replace(/[.-]+$/, '')))]
    .filter((w) => w.length > 1);
};

test('the Russian Latin-word guard accepts the exact MCP Apps name while rejecting generic English', () => {
  const unlocalized = (html) => latinWords(html).filter((word) => !LATIN_ON_RU.has(word));
  assert.deepEqual(unlocalized('<p>Обозреватель MCP Apps.</p><meta name="description" content="Настройка MCP Apps">'), []);
  assert.deepEqual(unlocalized('<p>Apps</p>'), ['Apps']);
  assert.deepEqual(unlocalized('<p>MCP Apps and tools</p>'), ['and', 'tools']);
  assert.deepEqual(unlocalized('<p>MCP AppsExtra</p>'), ['AppsExtra']);
  assert.deepEqual(unlocalized('<p>MCP Apps-extra</p>'), ['Apps-extra']);
  assert.deepEqual(unlocalized('<p>MCP Apps.example</p>'), ['Apps.example']);
  assert.deepEqual(unlocalized('<p>MCP</p><p>Apps</p>'), ['Apps']);
});

test('the banner is the only place on the Russian page that may say «Analytics» or «Cookie»', opts, () => {
  const html = homes['/ru/'];
  const banner = html.match(BANNER)?.[0];
  assert.ok(banner, 'the banner is on the page');
  const inBanner = [...new Set(visibleText(banner).flatMap((t) => t.match(/[A-Za-z][A-Za-z0-9._-]*/g) ?? []))];
  assert.deepEqual(inBanner.filter((w) => !LATIN_ON_RU.has(w) && !LATIN_IN_BANNER.has(w)), [], 'a Latin word in the banner that is neither a name nor the contract wording');
  assert.ok(inBanner.includes('Analytics') && inBanner.includes('Cookie'), 'the banner does use the exempt words');
  // everywhere else on the page they are English words like any other: the allowlist for the whole page does not carry them
  assert.ok(!LATIN_ON_RU.has('Analytics') && !LATIN_ON_RU.has('Cookie'));
  assert.deepEqual(latinWords(html).filter((w) => LATIN_IN_BANNER.has(w) && !LATIN_ON_RU.has(w)), [], 'Analytics / Cookie outside the banner');
});

test('the Russian page says «ИИ», never «AI», and every Latin word on it is a name: the built page, the kit\'s strings included', opts, () => {
  const html = homes['/ru/'];
  assert.deepEqual(latinWords(html).filter((w) => !LATIN_ON_RU.has(w)), [], 'a Latin word on /ru/ that is not a name (add it to the list only if it is one)');
  assert.doesNotMatch(visibleText(html).join('\n'), /(?<![A-Za-z.])AI(?![A-Za-z])/, 'AI is «ИИ» in Russian prose');
  // and the English page still says AI
  assert.match(visibleText(homes['/en/']).join('\n'), /\bAI\b/);
});

test('the Russian Ask note and pricing summary are this site\'s own words, not the kit\'s: the button opens the live demo on DataTug.app, not a prototype "on the page"', opts, () => {
  const html = homes['/ru/'];
  const ruText = visibleText(html).join('\n');
  assert.doesNotMatch(ruText, /здесь, на странице/);
  assert.doesNotMatch(visibleText(homes['/en/']).join('\n'), /here, on the page|on the page/i);
  if (!live) {
    assert.ok(ruText.includes(ru.home.ask.previewNote), 'the note under the question');
    assert.ok(visibleText(homes['/en/']).join('\n').includes(en.home.ask.previewNote));
  }
  assert.ok(ruText.includes(ru.home.pricing.body));
  assert.ok(ruText.includes(ru.home.pricing.title));
  // the currency follows the amount, as Russian writes it, and the English page is as it was
  assert.match(html, /<b>Free<\/b> 0 €\/мес\./);
  assert.match(html, /<b>Pro<\/b> \d+ €\/мес\./);
  assert.match(homes['/en/'], /<b>Free<\/b> €0\/ month/);
  assert.match(homes['/en/'], /<b>Pro<\/b> €\d+\/ month/);
});

test('the English page is the datatug.io home page: the headline and the intro the founder fixed', opts, () => {
  const html = homes['/en/'];
  assert.match(html, /<h1 class="hero-title">Query multiple<br> databases<br> <span>at once\.<\/span><\/h1>/);
  assert.match(html, /<a href="\/en\/features\/">data exploration tool<\/a> to <a href="\/en\/features\/work-across-sources\/">query multiple databases at once<\/a>/);
  assert.match(html, /SQL \(Structured Query Language\)/);
  assert.match(html, /CLI \(command-line interface\)/);
  assert.doesNotMatch(html, /from any source/);
  assert.match(html, /<title>Query multiple databases at once — DataTug<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{60,}"/);
});

// ---- 5. where the buttons and links go ----

const hrefs = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
/** One of this site's own inner pages, with or without a fragment. */
const featureSlugs = [...FEATURE_PAGES, ...CHALLENGE_LANDING_PAGES, ...GUIDE_PAGES].join('|');
const innerPages = INNER_PAGES.filter((page) => page !== 'supported-databases').join('|');
const OWN_PAGE = new RegExp(`^(?:/(?:${localesPattern})/about/tech-stack/|/(?:en|ru)/etl/|/en/(?:(?:${innerPages})|supported-databases(?:/(?:${DATABASE_PAGES.join('|')}))?|compare/(?:${COMPARE_PAGES.join('|')})|learn(?:/(?:sql(?:/(?:joins-vs-subqueries|window-functions|where-vs-having|group-by-and-having|snowflake-id|generate-snowflake-id|query-bigquery-from-the-command-line|compare-data-in-two-databases))?|ai(?:/(?:what-is-an-mcp-server|read-only-database-access-for-ai-agents))?|query-firestore-with-sql|join-postgresql-and-mysql|postgresql-online-playground|postgresql-employees-sample-database|northwind-sample-database))?|under-the-hood(?:/(?:${UNDER_THE_HOOD_PAGES.join('|')}))?|videos|pain-points(?:/(?:${PAIN_POINT_PAGES.join('|')}))?|solutions(?:/(?:${SOLUTION_PAGES.join('|')}))?|for(?:/(?:${PERSONA_PAGES.join('|')}))?|features(?:/(?:${featureSlugs}))?)/)(?:#[\\w-]+)?$`);

test('app navigation uses the expected destinations', opts, () => {
  for (const url of Object.keys(homes)) {
    const html = homes[url];
    const links = hrefs(html);
    assert.doesNotMatch(html, /class="header-signin"/);
    assert.match(html, /class="header-cta" href="https:\/\/datatug\.app\/home"/);
    // the hero opens the public demo project first and the app's start page second; the closing section's primary button goes to /home
    assert.match(html, /class="home-button primary" href="https:\/\/datatug\.app\/demo\/start"/, `${url}: the hero's demo button opens the live demo, DataTug.app/demo/start`);
    assert.match(html, /class="home-button secondary" href="https:\/\/datatug\.app\/home"/, `${url}: the hero's "Open DataTug"`);
    assert.match(html, /class="home-button primary" href="https:\/\/datatug\.app\/home"/);
    assert.match(html, /data-part="app"[\s\S]*?<a class="dt-platform__link" href="https:\/\/datatug\.app\/home"/, `${url}: the app card of the platform strip`);
    assert.match(html, /<nav aria-label="[^"]*"><a href="https:\/\/datatug\.app\/home">/, `${url}: the pricing summary's "Open DataTug"`);
    assert.deepEqual(links.filter((l) => /^https:\/\/datatug\.app\/?$/.test(l)), [], `${url}: a link to the root of datatug.app is the landing itself`);
    for (const l of links) if (l.startsWith('https://datatug.app')) assert.match(l, /^https:\/\/datatug\.app\/(home|login|demo\/start)$/, `${url}: ${l}`);
  }
});

test('every install link on the home page, the hero\'s "Install the CLI" and the closing section\'s among them, opens datatug.io\'s installer in the page\'s language', opts, () => {
  for (const url of Object.keys(homes)) {
    const l = url === '/' || url === '/en/' ? 'en' : url.slice(1, -1);
    const install = l === 'en' ? 'https://datatug.io/install/' : `https://datatug.io/${l}/install/`;
    const esc = install.replace(/[./]/g, '\\$&');
    assert.match(homes[url], new RegExp(`<a class="hero-cli" href="${esc}"`), `${url}: the hero's CLI link`);
    assert.match(homes[url], new RegExp(`<a class="local-install" href="${esc}"`), `${url}: the closing section's install link`);
    // every install link on the page (hero, pricing summary, closing section, footer) is in the page's language
    const installLinks = hrefs(homes[url]).filter((l) => /^https:\/\/datatug\.io\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?install\/$/.test(l));
    assert.ok(installLinks.length >= 4, `${url}: ${installLinks.length} install links`);
    assert.deepEqual([...new Set(installLinks)], [install], `${url}: install links`);
  }
});

test('every other link leaves for datatug.io, datatug.ai or another site by a full address, and the platform strip\'s three other cards go where the brief says', opts, () => {
  const html = homes['/en/'];
  for (const l of hrefs(html)) {
    if (l.startsWith('#')) continue;
    if (new RegExp(`^\\/(?:(?:${LOCALES.join('|')})\\/)?$`).test(l)) continue; // this site's own home pages: `/` (the English one's canonical address), `/en/`, `/ru/`, etc.
    if (OWN_PAGE.test(l)) continue; // and its English-only inner pages
    assert.match(l, /^https:\/\//, `a link that is neither a full address nor this site's own page: ${l}`);
  }
  const card = (id) => html.match(new RegExp(`data-part="${id}"[\\s\\S]*?<a class="dt-platform__link" href="([^"]*)"`))?.[1];
  assert.equal(card('terminal'), 'https://datatug.io/apps/cli/');
  assert.equal(card('agent'), 'https://datatug.ai/skills/');
  // The Russian page sends the AI-agent card to DataTug.ai's Russian skills page.
  assert.equal(homes['/ru/'].match(/data-part="agent"[\s\S]*?<a class="dt-platform__link" href="([^"]*)"/)?.[1], 'https://datatug.ai/ru/skills/');
  assert.match(html, /data-platform="app"/);
  // the ones that stay on datatug.io for good, and the feature pages and six inner pages (pricing among them since it moved), which are this site's own now
  for (const want of ['https://datatug.io/docs/', 'https://datatug.io/install/', 'https://datatug.io/ai/', 'https://datatug.io/built-with/', 'https://datatug.ai/']) assert.ok(hrefs(html).includes(want), want);
  for (const want of ['/en/features/', '/en/ways-to-use/', '/en/ways-to-use/#use-cases', '/en/ways-to-use/#integrations', '/en/knowledge-graph/', '/en/pricing/', '/en/compare/', '/en/terms/', '/en/privacy/']) assert.ok(hrefs(html).includes(want), want);
  assert.ok(!hrefs(html).some((l) => /datatug\.io\/pricing/.test(l)), 'a link to the old pricing address');
  for (const moved of INNER_PAGES) assert.ok(!hrefs(html).some((l) => l.startsWith(`https://datatug.io/${moved}/`)), `${moved}: a link to datatug.io's copy`);
  assert.ok(hrefs(homes['/ru/']).includes('https://datatug.ai/ru/'), 'the Russian page points at DataTug.ai\'s Russian home');
});

test('the language switcher: all languages are real links with hreflang, the current one marked, and it keeps the page', opts, () => {
  const sw = (html) => [...html.matchAll(/<a href="([^"]*)" hreflang="([^"]*)"[^>]*class="lang-item[^"]*"[^>]*>([^<]*)</g)].map((m) => `${m[2]} ${m[1]} ${m[3]}`);
  const expectedHomeItems = Object.values(LANG_CATALOG).map((lang) => `${lang.tag} ${lang.code === 'en' ? '/' : `/${lang.code}/`} ${lang.label}`);
  // the English entry is the bare root, the English home page's canonical address, on every home page (the logo goes there too, below)
  for (const url of Object.keys(homes)) assert.deepEqual(sw(homes[url]), expectedHomeItems, url);
  for (const url of ['/', '/en/']) assert.match(homes[url], /<a href="\/" class="brand"/, `${url}: the logo leads to the canonical address`);
  assert.match(homes['/ru/'], /<a href="\/ru\/" class="brand"/, 'the Russian logo leads to /ru/');
  assert.match(homes['/ru/'], /aria-current="true"[^>]*>Русский</);
  assert.match(homes['/en/'], /aria-current="true"[^>]*>English</);
  const expected404Items = Object.values(LANG_CATALOG).map((lang) => `${lang.tag} /${lang.code}/404/ ${lang.label}`);
  assert.deepEqual(sw(read('ru/404/index.html')), expected404Items);
});

// ---- 6. the Ask section follows the build mode ----

test('the Ask section: a plain link to the AI page on datatug.io unless the demo is live, then the hand-off to the app; the element ids are this site\'s own', opts, () => {
  for (const [url, html] of Object.entries(homes)) {
    const l = url === '/' ? 'en' : url.slice(1, -1);
    assert.doesNotMatch(html, /io-ask/, `${url}: an id of datatug.io's page`);
    assert.match(html, /id="app-ask-q"/, `${url}: the composer's own ids start with app-ask`);
    assert.equal(demoMode(html), live ? 'true' : 'false', `${url}: the pages disagree about the demo mode`);
    const handoff = /\/demo\?scenario=countries-music-per-capita&(amp;)?q=/.test(html);
    const project = /\/project\/github\.com\/datatug\/datatug-demo-project\/demo-project-1\/start-chat#msg=/.test(html);
    if (live && projectChat) {
      assert.ok(project, `${url}: a project build hands off to the project's start-chat page, the question after #`);
      assert.ok(!handoff, `${url}: ...and not to /demo`);
      assert.match(html, new RegExp(`#msg=[^"&]+&amp;lang=${l}`));
    } else if (live) {
      assert.ok(handoff, `${url}: a live build hands off to the demo`);
      assert.ok(!project, `${url}: PUBLIC_DEMO_PROJECT_LIVE is unset, so no project address is built`);
      assert.match(html, new RegExp(`lang=${l}`));
    } else {
      assert.ok(!handoff && !project, `${url}: a fallback build hands nothing off`);
      assert.match(html, /<a[^>]*href="https:\/\/datatug\.app\/demo\/start"[^>]*data-ask-cta/, `${url}: the button is a plain link to the live demo, DataTug.app/demo/start, as a full address`);
    }
  }
});

// ---- 7. the old links from the CLI ----

test('the old-link forwarder is on every home page once, and on no other page', opts, () => {
  const script = (html) => html.match(/<script>\s*\(function \(\) \{\s*var hash = location\.hash;[\s\S]*?<\/script>/g) ?? [];
  for (const [url, html] of Object.entries(homes)) assert.equal(script(html).length, 1, url);
  for (const f of ['404.html', 'en/404/index.html', 'ru/404/index.html']) assert.equal(script(read(f)).length, 0, f);
  assert.match(script(homes['/en/'])[0], /location\.replace\('\/home' \+ hash\)/);
});

// ---- 8. the pictured interface and the page's own images ----

test('the pictured interface follows the language: Russian labels and number formats on /ru/, the English ones untouched on /en/', opts, () => {
  const en_ = homes['/en/'];
  const ru_ = homes['/ru/'];
  assert.match(en_, /<td>1,204<\/td><td>320,421\.18<\/td>/);
  assert.match(ru_, /<td>1\u00a0204<\/td><td>320\u00a0421,18<\/td>/);
  assert.match(en_, /<td>USA<\/td>/);
  assert.match(ru_, /<td>США<\/td>/);
  // data and code stay as the database spells them
  for (const html of [en_, ru_]) for (const name of ['Customer', 'InvoiceLine', 'Helena Holý', 'Customer.Id = Invoice.CustomerId']) assert.ok(html.includes(name), name);
  assert.match(ru_, /<code><span>Крупнейшие клиенты/);
  assert.match(ru_, /<em>join<\/em> Customer as c on i\.CustomerId = c\.Id/);
});

test('one web font at most: the site loads none', opts, () => {
  for (const f of files().filter((x) => x.endsWith('.css'))) assert.doesNotMatch(read(f), /@font-face/, f);
  assert.deepEqual(files().filter((f) => /\.(woff2?|ttf|otf)$/.test(f)), []);
});

test('only the files the page uses are shipped: every image under /static/ is referenced by a page or a stylesheet', opts, () => {
  const text = files().filter((f) => f.endsWith('.html') || f.endsWith('.css')).map(read).join('\n');
  const unused = files().filter((f) => /^static\/(illustrations|integrations)\//.test(f) || /^static\/[^/]+\.png$/.test(f)).filter((f) => !text.includes(`/${f}`));
  assert.deepEqual(unused, []);
  assert.ok(statSync(join(dist, 'static/datatug-logo.png')).size > 0);
});

// ---- 9. the inner pages: ways to use, the knowledge graph, compare, terms, privacy (English only) ----

const inner = (page) => `en/${page}/index.html`;
const innerHtml = built ? Object.fromEntries(INNER_PAGES.map((p) => [p, read(inner(p))])) : {};
/** The title and description datatug.io gives each page (apps/io/src/pages/<page>.astro): the page's name, then " — DataTug". */
const INNER_HEAD = {
  'supported-databases': ['Supported databases', 'Supported databases in DataTug, operation by operation: schema scan, query path, requirements and public CLI implementation evidence, including known limits.'],
  'ways-to-use': ['Database MCP server and SQL CLI', 'A database MCP (Model Context Protocol) server for PostgreSQL and an SQL CLI (command-line interface). Use the browser, the terminal, or an AI agent.'],
  'knowledge-graph': ['Data knowledge graph', 'A data knowledge graph links model shape, optional meaning and OpenVaultDB Directory instances. DataTug builds it from schema analysis and reviewed AI help.'],
  pricing: ['Pricing', pricingDescription(PRICING)],
  compare: ['Compare DataTug with database and SQL tools', 'Compare DataTug with database clients, BI tools, data catalogs, semantic layers and AI data agents: what each is built around and where DataTug differs.'],
  terms: ['Terms of service', 'Terms of service for the hosted DataTug service and Pro subscriptions: what you agree to, how plans renew, and where to read the related privacy notice.'],
  privacy: ['Privacy notice', 'How the hosted DataTug service handles accounts, projects, payments and operational diagnostics, and what the privacy notice does and does not cover.'],
};
const attr = (html, re) => html.match(re)?.[1];

test('each inner page is English, titled and described as on datatug.io, and has exactly one h1', opts, () => {
  for (const page of INNER_PAGES) {
    const html = innerHtml[page];
    const [name, description] = INNER_HEAD[page];
    assert.match(html, /<html lang="en"/, page);
    assert.equal(attr(html, /<title>([^<]*)<\/title>/), `${name} — DataTug`, page);
    assert.equal(attr(html, /<meta name="description" content="([^"]*)"/)?.replaceAll('&#39;', "'"), description, page);
    assert.equal(attr(html, /<meta property="og:title" content="([^"]*)"/), `${name} — DataTug`, page);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${page}: one h1`);
    assert.match(html, /<main>/, page);
  }
});

test('each inner page names itself as canonical on https://datatug.app/en/<page>/, with no hreflang cluster: there is no other language to point at', opts, () => {
  for (const page of INNER_PAGES) {
    const html = innerHtml[page];
    const own = `https://datatug.app/en/${page}/`;
    assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]), [own], page);
    assert.match(html, new RegExp(`<meta property="og:url" content="${own}"`), page);
    // no <link rel="alternate" hreflang>: there is no Russian version of the page to name (the switcher's Russian entry is a link in the body, to the Russian HOME page)
    assert.doesNotMatch(html, /<link[^>]*rel="alternate"|og:locale:alternate|<link[^>]*hreflang=/, `${page}: a Russian alternate that does not exist`);
    assert.doesNotMatch(html, /datatug\.io\/(?:ways-to-use|knowledge-graph|pricing|compare|terms|privacy)\//, `${page}: points at datatug.io's copy`);
  }
});

test('each inner page is noindex exactly when the home pages are, and its referrer policy is the site\'s (pricing: none at all, as datatug.io\'s page declared)', opts, () => {
  for (const page of INNER_PAGES) {
    assert.equal(/<meta name="robots" content="noindex">/.test(innerHtml[page]), !indexable, `${page}: meta`);
    assert.deepEqual([...innerHtml[page].matchAll(/<meta name="referrer" content="([^"]*)"/g)].map((m) => m[1]), [page === 'pricing' ? 'no-referrer' : 'same-origin'], page);
  }
});

test('the header of an inner page is the site\'s; its switcher has entries for all languages, this page in English and the other HOME pages, and says so; its own entry is marked as the current page', opts, () => {
  for (const page of INNER_PAGES) {
    const html = innerHtml[page];
    assert.match(html, /<header class="site-header">/, page);
    assert.match(html, /<footer class="site-footer">/, page);
    const items = [...html.matchAll(/<a href="([^"]*)" hreflang="([^"]*)"[^>]*class="lang-item[^"]*"[^>]*>([^<]*)</g)].map((m) => `${m[2]} ${m[1]} ${m[3]}`);
    const expected = Object.values(LANG_CATALOG).map((lang) => {
      if (lang.code === 'en') return `en /en/${page}/ English`;
      if (lang.code === 'ru') return 'ru /ru/ Русский (главная)';
      return `${lang.tag} /${lang.code}/ ${lang.label}`;
    });
    assert.deepEqual(items, expected, `${page}: the switcher must not offer a Russian version of the page, and says it opens the home page`);
    assert.match(html, /aria-current="true"[^>]*>English</, page);
    // the only link to a non-English home page is that entry
    for (const code of LOCALES.filter((c) => c !== 'en')) {
      assert.deepEqual(hrefs(html).filter((l) => l.startsWith(`/${code}`)), [`/${code}/`], page);
    }
    const current = [...html.matchAll(/<a\b[^>]*\saria-current="page"[^>]*>/g)].map((m) => m[0].match(/href="([^"]*)"/)[1]);
    // only the three pages that have an entry in the navigation mark it; the main and the mobile navigation both do
    assert.deepEqual([...new Set(current)], ['ways-to-use', 'knowledge-graph', 'pricing'].includes(page) ? [`/en/${page}/`] : [], page);
  }
});

test('app navigation uses the expected destinations', opts, () => {
  for (const page of INNER_PAGES) {
    const html = innerHtml[page];
    assert.doesNotMatch(html, /class="header-signin"/, page);
    assert.match(html, /class="header-cta" href="https:\/\/datatug\.app\/home"/, page);
    assert.ok(hrefs(html).includes('https://datatug.app/home'), `${page}: Open app (footer)`);
    // the one exception: the terms say «the hosted service at datatug.app» and link that address, as datatug.io's terms do (the words are the legal text's, not ours to change)
    // Pricing additionally allows only the exact Pro and Business catalogue handoffs when their deployment arms are set.
    for (const l of hrefs(html)) if (l.startsWith('https://datatug.app') && !(page === 'terms' && l === 'https://datatug.app/')) assert.match(l, page === 'pricing' ? /^https:\/\/datatug\.app\/(home|login|subscribe\?plan=pro&(?:amp;)?period=(monthly|yearly)|business\/checkout\?planID=datatug-business-usage-(monthly|annual))$/ : /^https:\/\/datatug\.app\/(home|login)$/, `${page}: ${l}`);
  }
  // the page's own "Try DataTug" / "Open DataTug.app" buttons
  assert.match(innerHtml['ways-to-use'], /<a class="ways-button" href="https:\/\/datatug\.app\/home">Try DataTug/);
  assert.match(innerHtml['ways-to-use'], /<a href="https:\/\/datatug\.app\/home">Open DataTug\.app/);
});

test('every link on an inner page is a full address or one of this site\'s own pages; the ones that stay on datatug.io are full datatug.io addresses', opts, () => {
  for (const page of INNER_PAGES) {
    for (const l of hrefs(innerHtml[page])) {
      if (l.startsWith('#') || l.startsWith('mailto:')) continue;
      if (l === '/' || /^\/(?:[a-z]{2}(?:-[a-z]{2})?)\/$/.test(l) || OWN_PAGE.test(l)) continue; // `/ru/`: the switcher's Russian entry, the Russian home page, etc.
      assert.match(l, /^https:\/\//, `${page}: ${l} is neither a full address nor this site's own page`);
    }
  }
  const ways = hrefs(innerHtml['ways-to-use']);
  for (const want of ['https://datatug.io/apps/cli/', 'https://datatug.io/ai/', 'https://datatug.io/docs/', 'https://datatug.ai/']) assert.ok(ways.includes(want), `ways-to-use: ${want}`);
  assert.ok(hrefs(innerHtml.terms).includes('/en/privacy/') && hrefs(innerHtml.terms).includes('/en/pricing/'), 'terms: the privacy page and the pricing page, both here');
  assert.ok(hrefs(innerHtml.privacy).includes('/en/terms/'), 'privacy: the terms page here');
  assert.ok(hrefs(innerHtml['knowledge-graph']).includes('/en/ways-to-use/'), 'the knowledge graph closes on "Ways to use", here');
});

test('every anchor an inner page links to exists on the page it is on: #use-cases and #integrations on ways to use, #graph-example on the knowledge graph', opts, () => {
  const ways = innerHtml['ways-to-use'];
  assert.match(ways, /<section class="scenario-band" id="use-cases"/);
  assert.match(ways, /<section class="integrations-band" id="integrations"/);
  assert.match(innerHtml['knowledge-graph'], /id="graph-example"/);
  for (const page of INNER_PAGES) for (const l of hrefs(innerHtml[page])) if (l.startsWith('#')) assert.ok(innerHtml[page].includes(`id="${l.slice(1)}"`), `${page}: ${l}`);
  // and the home page's two links into ways to use land on those ids
  assert.ok(hrefs(homes['/en/']).includes('/en/ways-to-use/#use-cases') && hrefs(homes['/en/']).includes('/en/ways-to-use/#integrations'));
});

test('an inner page loads its own images from /static/, runs no forwarder script and leaves no placeholder behind', opts, () => {
  for (const page of INNER_PAGES) {
    const html = innerHtml[page];
    assert.doesNotMatch(html, /var hash = location\.hash/, `${page}: the old-link forwarder belongs to the home pages`);
    assert.deepEqual(visibleText(html).filter((t) => /\{[a-zA-Z]\w*\}/.test(t)), [], page);
    for (const m of html.matchAll(/\ssrc="(\/[^"]*)"/g)) assert.match(m[1], /^\/static\//, `${page}: ${m[1]}`);
  }
  assert.match(innerHtml['ways-to-use'], /src="\/static\/illustrations\/p-harbour-graph-800\.webp"/);
  assert.match(innerHtml['knowledge-graph'], /src="\/static\/illustrations\/p-harbour-graph-800\.webp"/);
});

test('the Russian home page links to the English inner pages and says so: hreflang="en", the mark «(англ.)» hidden from assistive technology, and «(страница на английском)» in the link\'s name', opts, () => {
  const html = homes['/ru/'];
  const links = [...html.matchAll(/<a\b([^>]*\shref="(\/en\/[^"]*)"[^>]*)>([\s\S]*?)<\/a>/g)];
  assert.ok(links.length >= 9, `only ${links.length} links to the inner pages found on /ru/`);
  for (const [, attrs, href, text] of links) {
    assert.ok(OWN_PAGE.test(href), href);
    assert.match(attrs, /\shreflang="en"/, href);
    // the visible mark (not announced) and the same news in words for a screen reader (not shown): the long mark «(англ.)» after a no-break space, or, in the header bar only, the compact raised «EN»
    assert.match(text, /(?:\u00a0<span class="en-only" aria-hidden="true">\(англ\.\)<\/span>|<span class="en-only en-only--compact" aria-hidden="true">EN<\/span>)<span class="sr-only"> \(страница на английском\)<\/span>(?:<\/span>)?(?: ?<span aria-hidden="true">[→↗]<\/span>)?$/, href);
    assert.doesNotMatch(text, /title=/, `${href}: no tooltip on the inner element`);
  }
  // no link from /ru/ to an inner page lacks the mark, and no other link has it
  assert.equal(html.match(/class="en-only(?: en-only--compact)?"/g).length, links.length);
  assert.equal(html.match(/class="sr-only"> \(страница на английском\)<\/span>/g).length, links.length);
  // the compact mark is the header BAR's alone (the entries of `.nav`: features, ways to use, knowledge graph, pricing); the menu behind the button and the footer keep «(англ.)»
  const bar = html.match(/<nav[^>]*class="nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(bar.length > 0, 'the header bar');
  assert.doesNotMatch(bar, /\(англ\.\)/, 'no long mark in the bar');
  assert.equal(bar.match(/en-only--compact/g)?.length, bar.match(/hreflang="en"/g)?.length, 'every English-only entry of the bar carries the compact mark');
  assert.equal(html.match(/en-only--compact/g).length, bar.match(/en-only--compact/g).length, 'the compact mark appears nowhere but in the bar');
  // the English home page is untouched by it
  assert.doesNotMatch(homes['/en/'], /en-only|\(страница на английском\)|<a\b[^>]*\shref="\/en\/[^"]*"[^>]*\shreflang="en"/);
  // and there is still no Russian inner page for the switcher to offer
  assert.doesNotMatch(html, /href="\/ru\/(?:features|ways-to-use|knowledge-graph|pricing|compare|terms|privacy)/);
});

test('the home pages keep the composer\'s script inline, as before the pricing page joined this site: no module is shared between that script and the pricing page\'s (the hand-off markup check reads the inline script)', opts, () => {
  for (const url of ['/en/', '/ru/']) {
    const h = homes[url];
    assert.match(h, /<script type="module">[^<]*\/demo\?scenario=/, `${url}: the composer\'s script is inline`);
    assert.doesNotMatch(h, /<script[^>]*src="[^"]*AskComposer[^"]*"/, url);
  }
  const shared = readdirSync(join(dist, 'static', '_astro')).filter((f) => /^ask\..*\.js$/.test(f));
  assert.deepEqual(shared, [], 'a chunk shared by two scripts');
});

test('the feature journey links the homepage, index, and every detail page; each detail explains a problem and its limits', opts, () => {
  const index = read('en/features/index.html');
  assert.ok(hrefs(homes['/en/']).includes('/en/features/'));
  assert.ok(hrefs(homes['/ru/']).includes('/en/features/'));
  assert.match(index, /<h1>Data exploration features<\/h1>/);
  for (const slug of FEATURE_PAGES) {
    const path = `/en/features/${slug}/`;
    assert.ok(hrefs(index).includes(path), `${slug}: missing index link`);
    const html = read(`en/features/${slug}/index.html`);
    assert.match(html, /<h2 id="problem">The problem<\/h2>/, slug);
    assert.match(html, /<h2 id="workflow">A clearer workflow<\/h2>/, slug);
    assert.match(html, /<h2 id="outcome">What changes<\/h2>/, slug);
    assert.ok(hrefs(html).includes('/en/features/'), `${slug}: missing return link`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://datatug.app${path}"`), slug);
    assert.match(html, /class="feature-detail__visual"[\s\S]*?<figcaption>(?:<strong>Illustration\.<\/strong>)?[^<]+/, `${slug}: no screenshot or illustration caption`);
    const { example } = features.find((feature) => feature.slug === slug);
    assert.match(html, /<h3>Starting question<\/h3>/, `${slug}: missing example question`);
    assert.match(html, /<h3>Steps to follow<\/h3>/, `${slug}: missing example steps`);
    assert.ok(html.includes(example.label), `${slug}: example availability label`);
    assert.ok(hrefs(html).includes(LINKS[example.action.destination].replaceAll('&', '&amp;')), `${slug}: missing relevant action link`);
    const screenshot = featureScreenshots[slug];
    if (screenshot) {
      for (const page of [index, html]) {
        const image = [...page.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag).find((tag) => tag.includes(`src="${screenshot.src}"`));
        assert.ok(image, `${slug}: screenshot is rendered`);
        for (const [attribute, value] of Object.entries({ width: screenshot.width, height: screenshot.height, alt: screenshot.alt, loading: 'lazy' })) {
          assert.ok(image.includes(`${attribute}="${value}"`), `${slug}: image ${attribute}`);
        }
        assert.ok(hrefs(page).includes(screenshot.src), `${slug}: full-size screenshot link`);
      }
    } else {
      assert.match(html, /(?:Interface illustration ·|<strong>Illustration\.<\/strong>)/, `${slug}: illustration is labelled`);
    }
  }
  for (const [slug, capability] of [['work-across-sources', 'browser-cross-source'], ['investigate-production-issues', 'investigation-trace']]) {
    for (const html of [index, read(`en/features/${slug}/index.html`)]) {
      assert.match(html, new RegExp(`data-status="${live ? 'available' : 'in-development'}" data-feature="${capability}"`), `${slug}: status comes from the shared registry and demo switch`);
    }
  }
});

// ---- 6. the demo page (founder 2026-10-24: "implement demo landing page and short demo opening URL") ----

const demoPages = built ? Object.fromEntries(DEMO_PAGE_LOCALES.map((l) => [l, read(`${l}/demo/index.html`)])) : {};

test('bare /demo and bare /features/incident-replay are ONE temporary redirect each (dist/_redirects; the exact routes bring only the bare addresses here)', opts, () => {
  // the original /demo assertion stays: the demo page's entry address may still move, so it is temporary
  const redirects = read('_redirects').split('\n').filter(Boolean);
  assert.ok(redirects.includes('/demo /en/demo/ 302'), 'bare /demo is one 302 to the English demo page');
  // the Incident Replay landing's logical entry, the same narrow policy: exact bare path only, query-free, no trailing slash
  assert.ok(redirects.includes('/features/incident-replay /en/features/incident-replay/ 302'), 'bare /features/incident-replay is one 302 to the canonical landing');
  assert.ok(redirects.includes('/pain-points /en/pain-points/ 302'), 'bare /pain-points is one 302 to the English hub');
  // the installers' previous addresses: permanent, to the root, one hop (curl -L and irm follow a 301)
  assert.ok(redirects.includes('/install/get-cli /get-cli 301'));
  assert.ok(redirects.includes('/install/get-cli.ps1 /get-cli.ps1 301'));
  assert.deepEqual(redirects, ['/demo /en/demo/ 302', '/features/incident-replay /en/features/incident-replay/ 302', '/pain-points /en/pain-points/ 302', '/install/get-cli /get-cli 301', '/install/get-cli.ps1 /get-cli.ps1 301'], 'no other redirect is generated');
});

test('the demo page: in English and Russian, its button opens /demo/start, it links the article and its video, and names its two versions', opts, () => {
  const canonical = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  const cluster = (html) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
  for (const [l, html] of Object.entries(demoPages)) {
    assert.match(html, new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`), l);
    assert.deepEqual(canonical(html), [`https://datatug.app/${l}/demo/`], l);
    assert.deepEqual(cluster(html), ['en https://datatug.app/en/demo/', 'ru https://datatug.app/ru/demo/', 'x-default https://datatug.app/en/demo/'], l);
    assert.match(html, new RegExp(`<title>${demoPageCopy[l].title} — DataTug</title>`), l);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    // the button above the fold and once more at the end: both the app's short opening address
    assert.equal((html.match(/class="demo-cta" href="https:\/\/datatug\.app\/demo\/start"/g) ?? []).length, 2, `${l}: two buttons to /demo/start`);
    assert.match(html, /<a class="demo-cta" href="https:\/\/datatug\.app\/demo\/start" data-demo-cta>/, `${l}: the first button is the one the smoke test looks for`);
    assert.match(html, new RegExp(`href="${LINKS.howTheDemoWorks}"${l === 'en' ? '' : ' hreflang="en"'}>`), `${l}: the article`);
    assert.match(html, new RegExp(`href="${LINKS.demoTour}"${l === 'en' ? '' : ' hreflang="en"'}>`), `${l}: its video`);
    assert.match(html, /href="https:\/\/github\.com\/datatug\/datatug-demo-project"/, `${l}: the repository`);
    for (const item of demoPageCopy[l].inside) assert.ok(html.includes(item.title), `${l}: ${item.title}`);
    // the switcher opens the page in the other language, and the home page in every other
    assert.match(html, new RegExp(`href="/${l === 'en' ? 'ru' : 'en'}/demo/"`), `${l}: the switcher's other version`);
    assert.match(html, /href="\/de\/"/, `${l}: German opens the German home page`);
  }
  // the video the page links to is in the article, under that id
  assert.match(read('en/under-the-hood/how-the-demo-works/index.html'), /<figure class="hood-video" id="tour">/);
});

test('the Russian demo page carries no English prose, and every Latin word on it is a name', opts, () => {
  const html = demoPages.ru;
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  assert.deepEqual(visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/demo/');
  assert.deepEqual(latinWords(html).filter((w) => !LATIN_ON_RU.has(w)), [], 'a Latin word on /ru/demo/ that is not a name');
  for (const s of Object.values(demoPageCopy.en).flatMap((v) => (typeof v === 'string' ? [v] : v.flatMap((x) => Object.values(x))))) {
    if (!/[A-Za-z]{4,}/.test(s) || ['TugQL'].includes(s)) continue;
    assert.ok(!html.includes(s), `English string on /ru/demo/: ${s}`);
  }
});

test('the sitemap gives the demo page its two versions, not a cluster of fourteen', opts, () => {
  const sitemap = read('sitemap-0.xml');
  for (const l of DEMO_PAGE_LOCALES) {
    const entry = sitemap.match(new RegExp(`<url><loc>https://datatug\\.app/${l}/demo/</loc>([\\s\\S]*?)</url>`));
    assert.ok(entry, `${l}: the demo page is in the sitemap`);
    const langs = [...entry[1].matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]).sort();
    assert.deepEqual(langs, ['en', 'ru', 'x-default'], l);
  }
});

// ---- 7. the videos page in English and Russian, and the Russian films on the Russian home page (founder 2026-10-29: the Russian films, on YouTube) ----

/** A film's YouTube id, read from src/data/videos.ts (the pricing film's, recorded on upload). */
const filmId = (name) => readFileSync(join(dist, '..', 'src', 'data', 'videos.ts'), 'utf8').match(new RegExp(`export const ${name}: Video = \\{\\s*id: '([^']+)'`))[1];
const EN_FILMS = ['P8c-uw29XyE', filmId('PRICING_FILM_EN'), '8-KHMVIe1S0', '0wjvbZiiZNQ', 'ENjhplq2SQ0', 'xk2UbbesqXU', 'D_9IuvXuvSs', 'w0Q_wAZ9xMM', '9FfjzdotP1U', 'FQKSkWI0qDM'];
const RU_FILMS = ['rMjZr91x6SI', 'Jf64V9RbZGw', 'WQSbbGYb2yw', filmId('PRICING_FILM_RU'), 'cD6vlmXxbM0', 'qMVx6FR20GA'];
/** The Perimeter short film (2026-11-05, 42 s): first in the Perimeter section, its Russian cut on /ru/ (founder 2026-11-05: "Perimeter section + videos"). */
const SHORT_PERIMETER = { en: 'xk2UbbesqXU', ru: 'cD6vlmXxbM0' };
/** The Perimeter vision film (English only, round 5: the fixed ending), which every home page shows in its Perimeter section (founder 2026-11-04). */
const PERIMETER_ID = 'D_9IuvXuvSs';
/** The AI-agents film (English only), next to it in the Perimeter section (founder 2026-11-04), after the short film and the vision film. */
const AGENTS_ID = 'w0Q_wAZ9xMM';
/** The "every stack" film (English only, 2026-11-04), in the data-sources section of every home page (founder 2026-11-05). */
const EVERY_STACK_ID = '9FfjzdotP1U';
/** "DataTug in 30 seconds" (2026-11-05): the shorter version, first on the English videos page and a link above the hero's thumb on every language but Russian (founder 2026-11-05: "Do not change hero video on DataTug.app yet. Add new video as a shorter version"). */
const IN_30_ID = 'P8c-uw29XyE';
/** The English 1-minute introduction: the hero's film on every language but Russian (Russian's is its own Russian intro). */
const INTRO_ID = '8-KHMVIe1S0';
const EXPLAINER_ID = 'ENjhplq2SQ0';

test('the data-sources section: the "every stack" film by id behind a plain link, its committed poster, the lists and the heading kept, the English note off the English page', opts, () => {
  assert.ok(existsSync(join(dist, 'static', 'illustrations', 'every-stack-poster-1280.webp')), 'the poster is served');
  for (const [url, html] of Object.entries(homes)) {
    const section = html.match(/<section class="sources-section"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, `${url}: the section`);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*sources-video[^"]*" href="https://youtu\\.be/${EVERY_STACK_ID}"[^>]*data-youtube-id="${EVERY_STACK_ID}"`), `${url}: the film`);
    assert.match(section, /src="\/static\/illustrations\/every-stack-poster-1280\.webp"/, `${url}: the poster`);
    assert.equal((section.match(/class="sources-list"/g) ?? []).length, 2, `${url}: the two lists`);
    const english = url === '/' || url === '/en/';
    assert.equal(/class="sources-film-note"/.test(section), !english, `${url}: the note that the film is in English`);
    if (english) assert.match(section, />Connect the data sources you already use</, `${url}: the heading`);
  }
});

test('the Perimeter section: on every home page right after the platform strip, the three films by id behind plain links (the short one first, in the page language), in development, the English mark off the English page', opts, () => {
  assert.ok(existsSync(join(dist, 'static', 'illustrations', 'perimeter-vision-poster-1280-r5.webp')), 'the vision poster is served');
  assert.ok(existsSync(join(dist, 'static', 'illustrations', 'perimeter-ai-agents-poster-1280.webp')), 'the AI-agents poster is served');
  for (const f of ['perimeter-short-poster-1280.webp', 'perimeter-short-poster-ru-1280.webp']) assert.ok(existsSync(join(dist, 'static', 'illustrations', f)), `${f} is served`);
  assert.ok(!existsSync(join(dist, 'static', 'illustrations', 'perimeter-vision-poster-1280.webp')), 'the old poster is gone');
  for (const [url, html] of Object.entries(homes)) {
    const ids = [...html.matchAll(/<section[^>]* id="([a-z-]+)"/g)].map((m) => m[1]);
    assert.equal(ids[ids.indexOf('platform') + 1], 'perimeter', `${url}: right after the platform strip`);
    const section = html.match(/<section id="perimeter"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, `${url}: the section`);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*" href="https://youtu\\.be/${PERIMETER_ID}"[^>]*data-youtube-id="${PERIMETER_ID}"`), `${url}: the film`);
    assert.match(section, /src="\/static\/illustrations\/perimeter-vision-poster-1280-r5\.webp"/, `${url}: the poster`);
    assert.match(section, /class="dt-perimeter dt-perimeter--two dt-perimeter--three"/, `${url}: three films`);
    const shortId = url === '/ru/' ? SHORT_PERIMETER.ru : SHORT_PERIMETER.en;
    const clips = [...section.matchAll(/data-film="([a-z]+)"/g)].map((m) => m[1]);
    assert.deepEqual(clips, ['short', 'vision', 'agents'], `${url}: the short film first`);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*" href="https://youtu\\.be/${shortId}"[^>]*data-youtube-id="${shortId}"`), `${url}: the short film in the page's language`);
    // the note under the short film: its own title where the film is in the page's language (English, Russian), else that it is in English
    const shortNote = section.match(/data-film="short"[\s\S]*?<p class="dt-perimeter__note"[^>]*>([^<]*)<\/p>/)?.[1];
    const shortWant = url === '/ru/' ? 'DataTug Perimeter: только нужный доступ, всегда под аудитом' : url === '/' || url === '/en/' ? 'DataTug Perimeter: just enough access, always audited' : undefined;
    if (shortWant) assert.equal(shortNote, shortWant, `${url}: the short film's own title`);
    else assert.ok(shortNote && !shortNote.includes('DataTug Perimeter:'), `${url}: the note says the film is in English`);
    assert.match(section, url === '/ru/' ? /src="\/static\/illustrations\/perimeter-short-poster-ru-1280\.webp"/ : /src="\/static\/illustrations\/perimeter-short-poster-1280\.webp"/, `${url}: the short film's poster`);
    assert.match(section, new RegExp(`<a class="video-thumb[^"]*" href="https://youtu\\.be/${AGENTS_ID}"[^>]*data-youtube-id="${AGENTS_ID}"`), `${url}: the AI-agents film`);
    assert.match(section, /src="\/static\/illustrations\/perimeter-ai-agents-poster-1280\.webp"/, `${url}: the AI-agents poster`);
    assert.match(section, /data-status="in-development"[^>]*data-feature="perimeter"/, `${url}: in development, from the kit's registry`);
    assert.doesNotMatch(section, /In development|В разработке/, `${url}: the chip never says "In development" (founder 2026-11-05)`);
    if (url === '/' || url === '/en/') assert.match(section, /dt-status__text">Evolving fast</, `${url}: the chip in Perimeter's own words`);
    assert.match(section, /class="dt-perimeter__videos" href="\/en\/videos\/"/, `${url}: the English videos page, where the film is listed`);
    assert.doesNotMatch(html, /<iframe[^>]*youtube|<script[^>]*youtube|<img[^>]*(youtube|ytimg)/, `${url}: nothing from YouTube before a click`);
    const english = url === '/' || url === '/en/';
    assert.equal(/class="en-only"/.test(section), !english, `${url}: the EnOnly mark on the videos link`);
  }
});
const videoPages = built ? Object.fromEntries(VIDEO_LOCALES.map((l) => [l, read(`${l}/videos/index.html`)])) : {};
const ids = (html, list) => list.filter((id) => html.includes(id));

test('the videos page: /en/videos/ lists the English films, /ru/videos/ the Russian ones, and each names the other (hreflang, x-default English)', opts, () => {
  const canonical = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  const cluster = (html) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
  for (const [l, html] of Object.entries(videoPages)) {
    assert.match(html, new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`), l);
    assert.deepEqual(canonical(html), [`https://datatug.app/${l}/videos/`], l);
    assert.deepEqual(cluster(html), ['en https://datatug.app/en/videos/', 'ru https://datatug.app/ru/videos/', 'x-default https://datatug.app/en/videos/'], l);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    // its films (nine English, five Russian: the Perimeter short film has a Russian cut; the two longer Perimeter films and the "every stack" film are English only), each as a card with its YouTube address, and one VideoObject each in the structured data
    assert.deepEqual(ids(html, l === 'ru' ? RU_FILMS : EN_FILMS), l === 'ru' ? RU_FILMS : EN_FILMS, `${l}: its films`);
    assert.deepEqual(ids(html, l === 'ru' ? EN_FILMS : RU_FILMS), [], `${l}: none of the other language's films`);
    const videoObjects = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].flatMap((m) => JSON.parse(m[1])).filter((o) => o['@type'] === 'VideoObject');
    assert.equal(videoObjects.length, (l === 'ru' ? RU_FILMS : EN_FILMS).length, `${l}: one VideoObject per film`);
    for (const o of videoObjects) {
      assert.match(o.contentUrl, /^https:\/\/youtu\.be\/[\w-]{11}$/, `${l}: ${o.name}`);
      assert.equal(o.inLanguage, l === 'ru' ? 'ru' : undefined, `${l}: ${o.name}`);
      // Google requires a full ISO 8601 datetime with a time zone (Search Console: "uploadDate is missing a time zone")
      assert.match(o.uploadDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/, `${l}: ${o.name} uploadDate ${o.uploadDate}`);
      assert.ok(!Number.isNaN(Date.parse(o.uploadDate)), `${l}: ${o.name} uploadDate parses`);
    }
    if (l === 'en') {
      // the AI-agents film (re-uploaded to @DataTugApp 2026-11-05): its own upload day and its four minutes, the seconds written out
      const agents = videoObjects.find((o) => o.contentUrl === `https://youtu.be/${AGENTS_ID}`);
      assert.equal(agents?.uploadDate, '2026-11-05T00:00:00+00:00', 'the AI-agents film: uploadDate');
      assert.equal(agents?.duration, 'PT4M0S', 'the AI-agents film: duration');
      assert.equal(videoObjects.find((o) => o.contentUrl === `https://youtu.be/${PERIMETER_ID}`)?.duration, 'PT2M16S', 'the vision film: duration');
      // "DataTug in 30" (2026-11-05): first on the page and in the structured data, its own upload day and its thirty seconds
      assert.equal(videoObjects[0]?.contentUrl, `https://youtu.be/${IN_30_ID}`, 'the main film first');
      assert.equal(videoObjects[0]?.uploadDate, '2026-11-05T00:00:00+00:00', 'the main film: uploadDate');
      assert.equal(videoObjects[0]?.duration, 'PT30S', 'the main film: duration');
      assert.ok(existsSync(join(dist, 'static', 'illustrations', 'datatug-in-30-poster-1280.webp')), 'the main film\'s poster is served');
      assert.match(html, /<h2[^>]*>Introduction \(1 minute\) <span class="video-length"[^>]*>1:01<\/span><\/h2>/, 'the 1-minute introduction stays, re-titled');
    }
    // the switcher opens the page in the other language, the home page in every other
    assert.match(html, new RegExp(`href="/${l === 'en' ? 'ru' : 'en'}/videos/"`), `${l}: the switcher's other version`);
    assert.match(html, /href="\/de\/"/, `${l}: German opens the German home page`);
  }
  for (const id of RU_FILMS) assert.match(videoPages.ru, new RegExp(`href="https://youtu\\.be/${id}"`), id);
});

test('the Russian videos page carries no English prose, and every Latin word on it is a name', opts, () => {
  const html = videoPages.ru;
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  assert.deepEqual(visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/videos/');
  const names = new Set([...LATIN_ON_RU, 'MeaningGraph', 'MeaningGraph.I', 'O', 'I']);
  assert.deepEqual(latinWords(html).filter((w) => !names.has(w)), [], 'a Latin word on /ru/videos/ that is not a name');
  assert.ok(!html.includes('Watch on YouTube') && !html.includes('From MeaningGraph.I/O'), 'the English labels are not on the Russian page');
});

test('the Russian home page shows the Russian films (the hero, the explainer, the MeaningGraph film) and links its own videos page; every other language keeps the English films', opts, () => {
  for (const [url, html] of Object.entries(homes)) {
    const ru = url === '/ru/';
    const shown = [...html.matchAll(/data-youtube-id="([^"]+)"/g)].map((m) => m[1]).sort();
    // the hero, the explainer and the MeaningGraph film (last) in the page's language, the short film's link (not on Russian), the Perimeter short film in the page's language (Russian on /ru/, English elsewhere), and the two longer Perimeter films and the "every stack" film (English only) on every page
    const want = (ru ? [RU_FILMS[0], RU_FILMS[2], RU_FILMS.at(-1)] : [INTRO_ID, IN_30_ID, EXPLAINER_ID, EN_FILMS.at(-1)]).concat(ru ? SHORT_PERIMETER.ru : SHORT_PERIMETER.en, PERIMETER_ID, AGENTS_ID, EVERY_STACK_ID).sort();
    assert.deepEqual(shown, want, `${url}: the films on the home page`);
    // the hero keeps the 1-minute introduction; "DataTug in 30" is a link above it, marked as English off the English page, and absent on Russian
    const hero = html.match(/<a class="video-thumb[^"]*intro-thumb[^"]*"[^>]*>/)?.[0];
    assert.match(hero ?? '', new RegExp(`data-youtube-id="${ru ? RU_FILMS[0] : INTRO_ID}"`), `${url}: the hero's film`);
    const short = html.match(/<a class="video-link[^"]*intro-short[^"]*"[^>]*>[\s\S]*?<\/a>/)?.[0];
    if (ru) assert.equal(short, undefined, `${url}: no short film on Russian yet`);
    else {
      assert.match(short ?? '', new RegExp(`href="https://youtu\\.be/${IN_30_ID}"[^>]*data-youtube-id="${IN_30_ID}"`), `${url}: the short film's link`);
      assert.equal(/class="en-only"/.test(short), url !== '/' && url !== '/en/', `${url}: the EnOnly mark on the short film's link off the English page`);
    }
    if (url === '/' || url === '/en/') assert.match(short, />Short on time\? Watch it in 30 seconds</, `${url}: the short film's words`);
    assert.match(html, ru ? /class="intro-all" href="\/ru\/videos\/"(?![^>]*hreflang)/ : /class="intro-all" href="\/en\/videos\/"[^>]*>/, `${url}: the hero's link to all films`);
    if (!ru && url !== '/en/' && url !== '/') assert.match(html, /class="intro-all" href="\/en\/videos\/" hreflang="en"/, `${url}: an English page, marked`);
    assert.ok(!html.includes('/static/illustrations/intro-video-poster-ru-1280.webp') || ru, `${url}: the Russian poster is the Russian page's`);
  }
});

test('the sitemap gives the videos page its two versions, not a cluster of fourteen', opts, () => {
  const sitemap = read('sitemap-0.xml');
  for (const l of VIDEO_LOCALES) {
    const entry = sitemap.match(new RegExp(`<url><loc>https://datatug\\.app/${l}/videos/</loc>([\\s\\S]*?)</url>`));
    assert.ok(entry, `${l}: the videos page is in the sitemap`);
    const langs = [...entry[1].matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]).sort();
    assert.deepEqual(langs, ['en', 'ru', 'x-default'], l);
  }
});

// ---- 8. TugQL links to tugql.org (founder 2026-10-29): the first prose mention on a page, added at build time (packages/site-kit/src/scripts/tugql-links.mjs) ----

const TUGQL_LINK = /<a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a>/g;
const mainOf = (html) => html.slice(html.indexOf('<main'));

test('TugQL: the first prose mention on a representative page links to tugql.org, once, in English and Russian', opts, () => {
  const pages = ['index.html', 'en/index.html', 'ru/index.html', 'ru/demo/index.html', 'en/demo/index.html', 'en/compare/chat2db/index.html', 'en/features/index.html', 'en/supported-databases/index.html'];
  for (const p of pages) {
    const links = mainOf(read(p)).match(TUGQL_LINK) ?? [];
    assert.equal(links.length, 1, `${p}: one linked mention`);
  }
  // the article's TugQL entry is the one prose link (the diagram's labels are not prose, and the entry's own hand-written link is left alone)
  assert.equal((mainOf(read('en/under-the-hood/tools-we-built/index.html')).match(/<a href="https:\/\/tugql\.org\/"[^>]*>TugQL<\/a>/g) ?? []).length, 1, 'tools-we-built: one prose link');
  assert.equal((mainOf(read('en/under-the-hood/how-the-demo-works/index.html')).match(/<a href="https:\/\/tugql\.org\/">TugQL<\/a>/g) ?? []).length, 1, 'how-the-demo-works: one prose link, the hand-written one (no second one is added)');
  assert.match(read('en/under-the-hood/tools-we-built/index.html'), /<strong[^>]*><a href="https:\/\/tugql\.org\/" rel="noopener"[^>]*>TugQL<\/a><\/strong> is the open query language/, 'the entry');
});

test('TugQL: never in the head, in code or in a label, and a page without a prose mention is unaffected', opts, () => {
  for (const [p, html] of Object.entries({ en: read('en/index.html'), ru: read('ru/index.html'), demo: read('en/demo/index.html') })) {
    assert.ok(!/<head>[\s\S]*<\/head>/.exec(html)[0].includes('tugql.org/"'), `${p}: no tugql.org link in the head`);
    assert.doesNotMatch(html, /<(?:code|pre|button)[^>]*>[^<]*<a href="https:\/\/tugql\.org\//, `${p}: no link inside code or a button`);
    assert.doesNotMatch(html, /<title>[^<]*<a /, `${p}: no markup in the title`);
  }
  // a status label that names TugQL ("Cross-source TugQL joins in the CLI") is left as it was: the label is not linked
  const label = read('en/features/cross-source-joins/index.html');
  assert.ok(label.includes('<span>Cross-source TugQL joins in the CLI</span>'), 'the label still names TugQL, unlinked');
  // a page that never says TugQL has no link to its site
  assert.ok(!read('en/pricing/index.html').includes('tugql.org'), 'pricing');
});

test('TugQL: every built page has at most one prose link to tugql.org, never in a title, figure, code or control', opts, async () => {
  const { tugqlLinkProblems } = await import('@datatug/site-kit/scripts/tugql-links.mjs');
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.html') ? [join(d, f)] : []));
  for (const file of walk(dist)) assert.deepEqual(tugqlLinkProblems(readFileSync(file, 'utf8')), [], file.slice(dist.length));
});

// ---- the ETL landing (founder 2026-12-03): /en/etl/ and /ru/etl/, and the ETL use case on every home page ----

const etlPages = built ? Object.fromEntries(ETL_LOCALES.map((l) => [l, read(`${l}/etl/index.html`)])) : {};
const etlStatus = (html, feature) => html.match(new RegExp(`data-status="([a-z-]+)" data-feature="${feature}"`))?.[1];

test('the registry is where the ETL statuses come from: the runner is available (DataTug CLI v0.162.0), the designer is in development', () => {
  assert.equal(FEATURES['etl-pipelines'].status, 'available');
  assert.equal(FEATURES['pipeline-designer'].status, 'in-development');
  assert.ok(!('whenDemoLive' in FEATURES['etl-pipelines']) && !('whenDemoLive' in FEATURES['pipeline-designer']), 'the demo switch changes neither');
});

test('the ETL landing: in English and Russian, with its own canonical address and a two-language cluster, one h1, and the switcher keeping the page', opts, () => {
  const canonical = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
  const cluster = (html) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`).sort();
  for (const [l, html] of Object.entries(etlPages)) {
    assert.match(html, new RegExp(`<html lang="${LANG_CATALOG[l].tag}"`), l);
    assert.deepEqual(canonical(html), [`https://datatug.app/${l}/etl/`], l);
    assert.deepEqual(cluster(html), ['en https://datatug.app/en/etl/', 'ru https://datatug.app/ru/etl/', 'x-default https://datatug.app/en/etl/'], l);
    assert.match(html, new RegExp(`<title>${etlPageCopy[l].meta.title} — DataTug</title>`), l);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    assert.match(html, new RegExp(`href="/${l === 'en' ? 'ru' : 'en'}/etl/"`), `${l}: the switcher's other version`);
    assert.match(html, /href="\/de\/"/, `${l}: German opens the German home page`);
    for (const section of etlPageCopy[l].sections) assert.match(html, new RegExp(`<section[^>]*id="${section.id}"`), `${l}: section ${section.id}`);
  }
});

test('the ETL landing is honest about where it stands: statuses from the registry, the runner\'s release and the designer\'s draft linked, the diagram marked as a sketch, and no picture of a product', opts, () => {
  for (const [l, html] of Object.entries(etlPages)) {
    assert.equal(etlStatus(html, 'etl-pipelines'), 'available', `${l}: the runner`);
    assert.equal(etlStatus(html, 'pipeline-designer'), 'in-development', `${l}: the designer`);
    assert.equal(etlStatus(html, 'tugql-joins'), 'available', `${l}: what works today`);
    // every chip on the page is the registry's: a status is never written by hand
    const body = html.match(/<div class="dt-etl"[\s\S]*<\/div>\s*<\/main>/)?.[0] ?? '';
    assert.ok(body, `${l}: the landing's body`);
    for (const chip of body.match(/<span class="dt-status dt-status--[^>]*>/g) ?? []) assert.match(chip, /data-feature="[a-z-]+"/, `${l}: ${chip}`);
    // the runner is released (DataTug CLI v0.162.0) and the page links the release; the designer is a draft pull request
    assert.ok(html.includes(`href="${ETL_SOURCES.cliRelease}"`) && html.includes(`href="${ETL_SOURCES.designerPr}"`), `${l}: the runner's release and the designer's draft`);
    assert.ok(body.includes(`<span class="dt-etl__sketch">${etlShared(l).sketch}</span>`), `${l}: the diagram says it is a design sketch`);
    assert.equal((body.match(/<svg class="dt-etl-flow__svg/g) ?? []).length, 2, `${l}: the wide and the narrow drawing`);
    assert.equal((body.match(/<svg[^>]*role="img"[^>]*aria-labelledby=/g) ?? []).length, 2, `${l}: each drawing has a name and a description`);
    assert.ok(!/<img\b/.test(body), `${l}: no image stands in for a product that is not released`);
    assert.ok(!/<script\b/.test(body), `${l}: the landing adds no script`);
  }
});

test('the ETL landing links the other five pages of the ecosystem by full address, marks its own card, and names TugQL pipes as they are', opts, () => {
  for (const [l, html] of Object.entries(etlPages)) {
    const ru = l === 'ru' ? 'ru/' : '';
    const expected = { ai: `https://datatug.ai/${ru}etl/`, io: `https://datatug.io/${l}/etl/`, org: OPENFLANGE.orgEtl, com: OPENFLANGE.comEtl, dev: OPENFLANGE.devEtl };
    for (const [place, href] of Object.entries(expected)) assert.match(html, new RegExp(`<a class="dt-etl__place" href="${href.replaceAll('.', '\\.')}" data-etl-place="${place}"`), `${l}: ${place}`);
    assert.match(html, /<div class="dt-etl__place dt-etl__place--here" aria-current="page" data-etl-place="app">/, `${l}: this site's own card is not a link`);
    assert.ok(html.includes(`href="${ETL_SOURCES.tugqlPipes}"`), `${l}: TugQL pipes`);
    // every address in the copy is a full one or one of this site's own pages (the app answers any other path with 200)
    for (const href of etlCopyLinks(etlPageCopy[l])) assert.ok(/^https:\/\//.test(href) || OWN_PAGE.test(href), `${l}: ${href}`);
  }
});

/** Names the Russian ETL landing keeps in Latin letters besides the site's: the files, the commands' words and the example's data. */
const LATIN_ON_RU_ETL = new Set(['OPENFLANGE.md', 'pipeline.yaml', 'builtin', 'query', 'customers', 'orders.csv', 'customer-revenue', 'OpenFlange.org', 'OpenFlange.com', 'OpenFlange.dev', 'datatug-cli', 'datatug-apps']);

test('the Russian ETL landing carries no English prose, and every Latin word on it is a name', opts, () => {
  const html = etlPages.ru;
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  assert.deepEqual(visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/etl/');
  assert.deepEqual(latinWords(html).filter((w) => !LATIN_ON_RU.has(w) && !LATIN_ON_RU_ETL.has(w)), [], 'a Latin word on /ru/etl/ that is not a name');
});

test('the sitemap gives the ETL landing its two versions, not a cluster of fourteen', opts, () => {
  const sitemap = read('sitemap-0.xml');
  for (const l of ETL_LOCALES) {
    const entry = sitemap.match(new RegExp(`<url><loc>https://datatug\\.app/${l}/etl/</loc>([\\s\\S]*?)</url>`));
    assert.ok(entry, `${l}: the ETL landing is in the sitemap`);
    assert.deepEqual([...entry[1].matchAll(/hreflang="([^"]+)"/g)].map((m) => m[1]).sort(), ['en', 'ru', 'x-default'], l);
  }
});

test('every home page has the ETL use case: one section, the registry\'s chip, and a link to the landing in the reader\'s language or, marked, in English', opts, () => {
  for (const l of LOCALES) {
    const html = read(`${l}/index.html`);
    const section = html.match(/<section class="home-etl" id="etl"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, `${l}: the section`);
    assert.equal((html.match(/<section class="home-etl"/g) ?? []).length, 1, `${l}: once`);
    assert.equal(etlStatus(section, 'etl-pipelines'), 'available', `${l}: the chip is the registry's`);
    assert.match(section, /v0\.162\.0/, `${l}: the text names the release the chip rests on`);
    const own = ETL_LOCALES.includes(l);
    assert.match(section, new RegExp(`<a class="home-button secondary" href="/${own ? l : 'en'}/etl/"${own ? '' : ' hreflang="en"'} data-etl-link>`), `${l}: the link`);
    // the footer's link, on every page of the site
    assert.match(html, new RegExp(`<li><a href="/${own ? l : 'en'}/etl/"${own ? '' : ' hreflang="en"'}>ETL`), `${l}: the footer`);
    // the header's item, in the navigation and in the mobile menu: marked English where the landing is not in the reader's language
    const header = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0] ?? '';
    assert.equal((header.match(new RegExp(`<a href="/${own ? l : 'en'}/etl/"${own ? '' : ' hreflang="en"'}[^>]*>ETL`, 'g')) ?? []).length, 2, `${l}: the header links the landing`);
  }
});
