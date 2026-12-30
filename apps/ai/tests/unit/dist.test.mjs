/**
 * Checks on the built site (dist/). `pnpm build` first; in CI the build always
 * runs before the tests, so a missing dist/ is a failure there and a skip locally.
 *
 * The build mode (live demo or fallback, indexable or not) is read from the
 * BUILD OUTPUT, never from the environment: the tests check what was built, and
 * a test that read the variable could pass on a build made with another value.
 * CI builds each configuration and states which one it expects (scripts/expect-build.mjs).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';
import { DEMO_FEATURE_IDS, statusOf } from '@datatug/site-kit/features';
import { appHomeUrl } from '@datatug/site-kit/ecosystem';
import { resolveAppUrl } from '@datatug/site-kit/ask';
import { kitStrings } from '@datatug/site-kit/strings';
import { etlPath, isEtlLocale } from '@datatug/site-kit/etl';
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { de } from '../../src/i18n/locales/de.ts';
import { es } from '../../src/i18n/locales/es.ts';
import { fr } from '../../src/i18n/locales/fr.ts';
import { it } from '../../src/i18n/locales/it.ts';
import { ja } from '../../src/i18n/locales/ja.ts';
import { ko } from '../../src/i18n/locales/ko.ts';
import { pl } from '../../src/i18n/locales/pl.ts';
import { ptBr } from '../../src/i18n/locales/pt-br.ts';
import { tr } from '../../src/i18n/locales/tr.ts';
import { uk } from '../../src/i18n/locales/uk.ts';
import { zhCn } from '../../src/i18n/locales/zh-cn.ts';
import { zhTw } from '../../src/i18n/locales/zh-tw.ts';

const DICTS = {
  en,
  ru,
  de,
  es,
  fr,
  it,
  ja,
  ko,
  pl,
  'pt-br': ptBr,
  tr,
  uk,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
};

const tag = (l) => ({ 'pt-br': 'pt-BR', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[l] || l);

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = (l) => readFileSync(join(dist, l === DEFAULT_LOCALE ? '' : l, 'index.html'), 'utf8');
const demoMode = (html) => html.match(/<meta name="datatug:demo" content="(live|fallback)"/)?.[1];
const modes = built ? new Set(LOCALES.map((l) => demoMode(page(l)))) : new Set();
if (built && (modes.size !== 1 || modes.has(undefined))) throw new Error(`the built pages disagree about the demo mode: ${[...modes]}`);
const live = modes.has('live');
/** The hand-off address, read from the output: the project's start-chat page only in a build made with PUBLIC_DEMO_PROJECT_LIVE. */
const projectChat = built && LOCALES.every((l) => /<div class="dt-ask[^"]*"[^>]*data-project-live="true"/.test(page(l)));
if (built && !projectChat && LOCALES.some((l) => /data-project-live|datatug-demo-project\/demo-project-1\/(?:-\/)?(?:start-)?chat/.test(page(l)))) throw new Error('the built pages disagree about the hand-off address');
const indexable = built && !/<meta name="robots" content="noindex/.test(page('en'));

/** Text a visitor can see or a screen reader can announce: text nodes plus label-like attributes; code samples excluded. */
function visibleText(html) {
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<(pre|code|kbd)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]*class="[^"]*\b(dt-mono|term|flow__node|mnode)\b[^"]*"[^>]*>[\s\S]*?<\/[a-z0-9]+>/g, ' ');
  const attrs = [...body.matchAll(/\s(?:aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const texts = body.replace(/<[^>]+>/g, '\n').split('\n');
  return [...texts, ...attrs].map((t) => t.replace(/&[a-z#0-9]+;/g, ' ').trim()).filter(Boolean);
}

test('no unfilled {placeholder} reaches any page, in any locale', opts, () => {
  for (const l of LOCALES) {
    const hits = visibleText(page(l)).filter((t) => /\{[a-zA-Z]\w*\}/.test(t));
    assert.deepEqual(hits, [], `${l}: unfilled placeholders`);
  }
});

test('the Russian page carries no English prose (labels, aria text, alt text and OG copy included)', opts, () => {
  const html = page('ru');
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  const hits = visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t));
  assert.deepEqual(hits, [], 'English text on /ru/');
  for (const prop of ['og:title', 'og:description', 'og:image:alt', 'description']) {
    const m = html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`));
    if (prop !== 'og:image:alt') assert.ok(m, `missing ${prop}`);
    if (m) assert.match(m[1], /[А-Яа-яЁё]/, `${prop} is not Russian: ${m[1]}`);
  }
  // Country names are localized wherever they are labels (the result table, the charts). They stay as Chinook
  // spells them only where the page is quoting the source value itself (the meaning graph, the alias table).
  const labels = [html.match(/data-result-fallback[\s\S]*?<\/table>/)?.[0], html.match(/class="view__bars"[\s\S]*?<\/ol>/)?.[0], html.match(/data-result-chart[\s\S]*?<\/ol>/)?.[0]];
  for (const part of labels) {
    assert.ok(part, 'label region not found');
    assert.match(part, /Ирландия/);
    assert.doesNotMatch(part, /Ireland|Czech Republic|Finland|Canada/);
  }
});

test('each locale declares its language and the full hreflang cluster', opts, () => {
  const tag = (l) => ({ 'pt-br': 'pt-BR', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[l] || l);
  for (const l of LOCALES) {
    const html = page(l);
    assert.match(html, new RegExp(`<html[^>]+lang="${tag(l)}"`));
    for (const other of LOCALES) assert.match(html, new RegExp(`hreflang="${tag(other)}"`), `${l} page lacks hreflang ${tag(other)}`);
    assert.match(html, /hreflang="x-default"/);
  }
});

test('the call to action matches the build mode (read from the output)', opts, () => {
  for (const l of LOCALES) {
    const html = page(l);
    const handoff = /\/demo\?scenario=countries-music-per-capita&(amp;)?q=/.test(html);
    const project = /\/project\/github\.com\/datatug\/datatug-demo-project\/demo-project-1\/start-chat#msg=/.test(html);
    if (live && projectChat) {
      assert.ok(project, `${l}: a project build must hand off to the project's start-chat page, the question after #`);
      assert.doesNotMatch(html, /chat\?msg=|start-chat\?/, `${l}: the question is never in the query of a link (only the no-JavaScript form submits it there)`);
      assert.ok(!handoff, `${l}: a project build must not link to /demo`);
      // the markup, not the script: the script still carries the /demo builder, which a project build never calls
      assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /[?&;]scenario=|\bname="scenario"/, `${l}: the project hand-off has no scenario`);
      assert.match(html, new RegExp(`#msg=[^"&]+&amp;lang=${l}`));
      // without JavaScript a form cannot fill a fragment: its GET carries msg and lang in the query of the same start-chat page
      assert.match(html, /<form[^>]*method="get"[^>]*action="[^"]*\/project\/github\.com\/datatug\/datatug-demo-project\/demo-project-1\/start-chat"/);
      assert.match(html, /<textarea[^>]*name="msg"/);
      assert.match(html, /<textarea[^>]*maxlength="400"/, `${l}: the question is capped at 400 characters`);
    } else if (live) {
      assert.ok(handoff, `${l}: live build must hand off to the demo`);
      assert.ok(!project, `${l}: PUBLIC_DEMO_PROJECT_LIVE is unset, so no project start-chat address is built`);
      assert.match(html, new RegExp(`lang=${l}`));
      assert.match(html, /<textarea[^>]*name="q"/);
    } else {
      assert.ok(!handoff, `${l}: a preview build must not link to a /demo route that does not exist`);
      assert.match(html, /href="#trace"[^>]*data-ask-cta/);
    }
  }
  if (!live) assert.match(page('en'), /live demo in DataTug\.app is in development/);
});

test('without JavaScript the page is complete: steps with their status, a static table and chart, a real submit control', opts, () => {
  const html = page('en');
  assert.equal((html.match(/<details[^>]*class="[^"]*\bstep\b/g) ?? []).length, 7);
  assert.equal((html.match(/data-happened="true"/g) ?? []).length, 4);
  assert.equal((html.match(/data-happened="false"/g) ?? []).length, 3);
  const table = html.match(/data-result-fallback[\s\S]*?<\/table>/)?.[0] ?? '';
  assert.equal((table.match(/<tr/g) ?? []).length, 25, 'static table: a header and all 24 countries');
  assert.match(html, /data-ask-cta/);
  if (live) assert.match(html, /<button type="submit" class="dt-ask__cta"/);
});

test('edge headers: security headers, immutable hashed assets, and indexing that matches the build', opts, () => {
  const h = readFileSync(join(dist, '_headers'), 'utf8');
  for (const name of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:', 'Strict-Transport-Security:', 'Content-Security-Policy:', "frame-ancestors 'none'"]) assert.ok(h.includes(name), name);
  assert.match(h, /\/_astro\/\*\n\s+Cache-Control: public, max-age=31536000, immutable/);
  // the header, the meta tag on every locale and robots.txt all agree: either all say noindex or none does
  assert.equal(h.includes('X-Robots-Tag: noindex'), !indexable, 'header vs meta');
  for (const l of LOCALES) assert.equal(/<meta name="robots" content="noindex/.test(page(l)), !indexable, `${l} meta`);
  // robots.txt never blocks crawling: a crawler that cannot fetch the page cannot see its noindex
  assert.doesNotMatch(readFileSync(join(dist, 'robots.txt'), 'utf8'), /^Disallow:\s*\/\s*$/m, 'robots.txt');
});

test('edge rules: /en/ folds into the root, and every locale folder has its own 404 page', opts, () => {
  assert.equal(readFileSync(join(dist, '_redirects'), 'utf8'), `/${DEFAULT_LOCALE} / 301\n/${DEFAULT_LOCALE}/ / 301\n`);
  assert.match(readFileSync(join(dist, '404.html'), 'utf8'), new RegExp(`<html[^>]+lang="${DEFAULT_LOCALE}"`));
  for (const l of LOCALES.filter((x) => x !== DEFAULT_LOCALE)) {
    const html = readFileSync(join(dist, l, '404.html'), 'utf8');
    assert.match(html, new RegExp(`<html[^>]+lang="${tag(l)}"`));
    assert.match(html, /noindex/);
  }
});

test('production output has no example pages and no photoreal artwork; every referenced image exists', opts, () => {
  // /kit/ask-io/ is the reuse proof for the composer: PREVIEW_ROUTES builds only (CI builds one to test it)
  if (process.env.PREVIEW_ROUTES !== '1') assert.ok(!existsSync(join(dist, 'kit')), '/kit/ must not be built for production');
  assert.ok(!existsSync(join(dist, 'directions')), 'the design prototypes are gone');
  const imgs = readdirSync(join(dist, 'img'));
  assert.deepEqual(imgs.filter((f) => !f.startsWith('p-')), [], 'only painted artwork ships');
  const css = readdirSync(join(dist, '_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dist, '_astro', f), 'utf8')).join('\n');
  for (const m of css.matchAll(/url\(["']?(\/img\/[^"')]+)/g)) assert.ok(existsSync(join(dist, m[1])), `missing ${m[1]}`);
  const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  assert.doesNotMatch(sitemap, /\/kit\/|\/directions\//);
});

test('only the AG Grid modules in use are registered, in one lazily loaded chunk that stays within its budget', opts, () => {
  const src = readFileSync(fileURLToPath(new URL('../../src/scripts/grid.ts', import.meta.url)), 'utf8');
  assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, ''), /AllCommunityModule/, 'register the modules the page uses, not the whole library');
  const dir = join(dist, '_astro');
  const grid = readdirSync(dir).filter((f) => /^grid\..*\.js$/.test(f));
  assert.equal(grid.length, 1, 'the grid is one lazily loaded chunk');
  const kb = statSync(join(dir, grid[0])).size / 1024;
  assert.ok(kb < 900, `grid chunk is ${kb.toFixed(0)} kB uncompressed; the budget is 900 kB`);
  // The grid must not be in the page's eager scripts.
  assert.doesNotMatch(page('en'), new RegExp(grid[0].replace(/\./g, '\\.')));
});

/** [feature, status] of every pill on the page, and the feature's group in the status list. */
function pillsAndLedger(html) {
  const pills = [...html.matchAll(/<span class="dt-status dt-status--([\w-]+)"[^>]*data-status="([\w-]+)"[^>]*data-feature="([\w-]+)"/g)].map((m) => [m[3], m[2]]);
  const ledger = {};
  for (const g of html.matchAll(/data-status-group="([\w-]+)"[\s\S]*?<\/ul>/g)) for (const li of g[0].matchAll(/<li data-feature="([\w-]+)"/g)) ledger[li[1]] = g[1];
  return { pills, ledger };
}

test('the page tells ONE story about the demo: every pill, the status list and the registry agree, in this build mode', opts, () => {
  for (const l of LOCALES) {
    const { pills, ledger } = pillsAndLedger(page(l));
    assert.ok(pills.length > 25, `${l}: ${pills.length} pills`);
    for (const [feature, status] of pills) assert.equal(ledger[feature], status, `${l}: the pill for ${feature} says ${status}, the status list files it under ${ledger[feature]}`);
    // and both agree with the registry for THIS mode
    for (const id of DEMO_FEATURE_IDS) assert.equal(ledger[id], statusOf(id, live), `${l}: ${id}`);
    for (const [feature, status] of pills) assert.equal(status, statusOf(feature, live), `${l}: ${feature}`);
    assert.equal(ledger['anonymous-web-demo'] === 'available', live, `${l}: the demo is available iff the build is live`);
  }
});

test('live build: nothing about the demo is labelled "in development", "planned" or "preview", and the status list does not file it under "do not plan on it yet"', opts, () => {
  if (!live) return;
  for (const l of LOCALES) {
    const html = page(l);
    const { pills, ledger } = pillsAndLedger(html);
    for (const id of ['anonymous-web-demo', 'browser-cross-source', 'investigation-trace']) {
      assert.equal(ledger[id], 'available', `${l}: ${id} in the status list`);
      for (const [feature, status] of pills) if (feature === id) assert.equal(status, 'available', `${l}: a pill for ${id}`);
    }
    // the Start section: the "Ask" step carries no development / planned pill, and its text does not hedge
    const start = html.match(/<section id="start"[\s\S]*?<\/section>/)[0];
    const ask = start.match(/<li><strong>[^<]*<\/strong><span>[^<]*<\/span><span class="dt-status[^>]*data-feature="anonymous-web-demo"[\s\S]*?<\/li>/)?.[0];
    assert.ok(ask, `${l}: the Ask step of the journey`);
    assert.doesNotMatch(ask, /development|planned|preview|разработк|в планах|превью|soon|скоро/i, `${l}: ${ask}`);
    // the composer hands off, and says nothing about the demo being unfinished
    assert.doesNotMatch(html.match(/<div class="dt-ask[\s\S]*?<\/form>/)[0], /development|разработк/i);
  }
});

test('fallback build: the demo is "in development" everywhere it appears, and nothing promises it without a qualifier', opts, () => {
  if (live) return;
  for (const l of LOCALES) {
    const html = page(l);
    const { ledger } = pillsAndLedger(html);
    for (const id of DEMO_FEATURE_IDS) assert.equal(ledger[id], 'in-development', `${l}: ${id}`);
    const start = html.match(/<section id="start"[\s\S]*?<\/section>/)[0];
    assert.ok(start.includes(kitStrings(l).status['in-development']), `${l}: the Start section says the demo is in development`);
    assert.doesNotMatch(html.match(/<div class="dt-ask[\s\S]*?<\/form>/)[0], /Opens the live demo|Открывает живое демо/);
  }
});

test('the hero lede and the meta description follow the mode (the CLI qualifier only in the fallback)', opts, () => {
  for (const l of LOCALES) {
    const html = page(l);
    const lede = (html.match(/class="dt-lede hero__lede">([\s\S]*?)<\/p>/)?.[1] ?? '').replace(/<[^>]+>/g, '');
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
    for (const text of [lede, desc]) {
      if (live) assert.doesNotMatch(text, /in the CLI|работают в CLI/, `${l} live: ${text}`);
      else assert.match(text, /\bCLI\b/, `${l} fallback: ${text}`);
    }
  }
});

test('the recorded run time is rendered from the fixture, in the page language', opts, () => {
  const t = JSON.parse(readFileSync(fileURLToPath(new URL('../../../../packages/site-kit/src/demo/hero-demo-run.json', import.meta.url)), 'utf8')).timing.medianSeconds;
  const shown = (locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(t);
  assert.ok(page('en').includes(`<b>${shown('en')} s</b>`), 'en run time');
  assert.ok(page('ru').includes(`<b>${shown('ru')} с</b>`), 'ru run time');
  assert.doesNotMatch(page('en'), /~\s?1 s/);
});

test('Russian number agreement on the built page: "24 страны", never "24 стран" or "24 названий" after the run counts', opts, () => {
  const ru = page('ru');
  assert.match(ru, /<b>24<\/b><span>страны<\/span>/);
  assert.match(ru, /<dt>названия стран в таблице псевдонимов<\/dt><dd>24<\/dd>/);
  assert.match(ru, /<dt>совпадает с названием по ISO<\/dt><dd>21<\/dd>/);
  assert.match(ru, /<dt>сопоставлены вручную<\/dt><dd>3<\/dd>/);
  assert.doesNotMatch(ru, /(?<!из )24 стран(?!ы)|24 названий|21 совпадают/); // "24 страны" and "из 24 стран" are both correct
  assert.match(page('en'), /<dt>equal the ISO name<\/dt><dd>21<\/dd>/);
});

test('three ways: present in every locale, in order, three cards, each pill equal to the registry, directly between the result and the meaning', opts, () => {
  const ways = [
    ['web-app', 'browser-chat-byok', 'web-managed-ai', 'session-handoff'],
    ['tui-app', 'cli-chat', 'cli-managed-ai'],
    ['skills-plugin', 'mcp-server', 'mcp-apps-explorer'],
  ];
  for (const l of LOCALES) {
    const html = page(l);
    const ids = [...html.matchAll(/<section id="([a-z-]+)"/g)].map((m) => m[1]);
    assert.equal(ids[ids.indexOf('result') + 1], 'three-ways', `${l}: after the result`);
    assert.equal(ids[ids.indexOf('three-ways') + 1], 'meaning', `${l}: before the meaning section`);
    const section = html.match(/<section id="three-ways"[\s\S]*?<\/section>/)[0];
    const cards = [...section.matchAll(/<li class="way way--(\w+)"[\s\S]*?<\/li>(?=\s*(?:<li class="way|<\/ol>))/g)];
    assert.deepEqual(cards.map((c) => c[1]), ['browser', 'terminal', 'agent'], `${l}: three cards in order`);
    cards.forEach((c, i) => {
      const pills = [...c[0].matchAll(/data-status="([\w-]+)"[^>]*data-feature="([\w-]+)"/g)].map((m) => [m[2], m[1]]);
      assert.deepEqual(pills.map((p) => p[0]), ways[i], `${l}: card ${i + 1} features`);
      for (const [f, status] of pills) assert.equal(status, statusOf(f, live), `${l}: ${f}`);
    });
  }
});

test('platform strip: present in every locale after the hero, the three AI problems and the Perimeter section (design review 2026-11-06), then the investigation demo and the trace; three parts in order, each chip equal to the registry, links in the page\'s language', opts, () => {
  const expected = { app: ['web-app', 'browser-chat-byok', 'web-managed-ai'], terminal: ['tui-app', 'cli-chat', 'cli-managed-ai'], agent: ['skills-plugin', 'mcp-server', 'mcp-apps-explorer'] };
  for (const l of LOCALES) {
    const html = page(l);
    const ids = [...html.matchAll(/<section[^>]* id="([a-z-]+)"/g)].map((m) => m[1]);
    assert.equal(ids[ids.indexOf('ask') + 1], 'ai-problems', `${l}: the three AI problems right after the hero`);
    assert.equal(ids[ids.indexOf('ai-problems') + 1], 'perimeter', `${l}: the Perimeter section right after the problems`);
    assert.equal(ids[ids.indexOf('perimeter') + 1], 'platform', `${l}: the strip after the Perimeter section`);
    assert.equal(ids[ids.indexOf('platform') + 1], 'demo', `${l}: the investigation demo after the strip`);
    assert.equal(ids[ids.indexOf('demo') + 1], 'trace', `${l}: the demo right before the trace`);
    const strip = html.match(/<section id="platform"[\s\S]*?<\/section>/)[0];
    const parts = [...strip.matchAll(/<li class="dt-platform__part[^"]*" data-part="([\w-]+)"[\s\S]*?<\/ul>\s*<\/li>/g)];
    assert.deepEqual(parts.map((p) => p[1]), Object.keys(expected), `${l}: three parts in order`);
    for (const p of parts) {
      const chips = [...p[0].matchAll(/data-status="([\w-]+)"[^>]*data-feature="([\w-]+)"/g)].map((m) => [m[2], m[1]]);
      assert.deepEqual(chips.map((c) => c[0]), expected[p[1]], `${l}: ${p[1]}`);
      for (const [f, status] of chips) assert.equal(status, statusOf(f, live), `${l}: ${f}`);
    }
    const links = [...strip.matchAll(/<a class="dt-platform__link" href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(links.slice(1), ['https://datatug.io/apps/cli/', l === DEFAULT_LOCALE ? '/skills/' : `/${l}/skills/`], l);
  }
  assert.match(page('ru').match(/<section id="platform"[\s\S]*?<\/section>/)[0], /Одна платформа/);
});

test('Perimeter section: in every locale right after the three AI problems, the film by id behind a plain link (no YouTube iframe or script in the page), in development, the poster served', opts, () => {
  assert.ok(existsSync(join(dist, 'img', 'p-perimeter-vision-poster-1280-r5.webp')), 'the poster is served');
  assert.ok(!existsSync(join(dist, 'img', 'p-perimeter-vision-poster-1280.webp')), 'the old poster is gone');
  for (const l of LOCALES) {
    const html = page(l);
    const section = html.match(/<section id="perimeter"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, `${l}: the section`);
    assert.match(section, /data-perimeter="ai"/, l);
    assert.match(section, /<a class="video-thumb[^"]*" href="https:\/\/youtu\.be\/D_9IuvXuvSs"[^>]*data-youtube-id="D_9IuvXuvSs"/, `${l}: the film`);
    assert.match(section, /src="\/img\/p-perimeter-vision-poster-1280-r5\.webp"/, `${l}: the poster`);
    assert.match(section, /data-status="in-development"[^>]*data-feature="perimeter"/, `${l}: in development, from the registry`);
    // the status list files Perimeter in its own group, in its own words (founder 2026-11-05: never "In development")
    const own = page(l).match(/data-group="perimeter"[\s\S]*?<\/ul>/)?.[0] ?? '';
    assert.ok(own.includes('data-feature="perimeter"'), `${l}: Perimeter's own group in the status list`);
    assert.ok(own.includes(`>${kitStrings(l).perimeter.chip}<`), `${l}: its group's chip in Perimeter's words`);
    const inDev = page(l).match(/data-group="in-development"[\s\S]*?<\/ul>/)?.[0] ?? '';
    assert.ok(!inDev.includes('data-feature="perimeter"'), `${l}: not in the in-development group`);
    assert.doesNotMatch(section, /w0Q_wAZ9xMM/, `${l}: the AI-agents film is the hero's, not this section's`);
    assert.match(section, /href="https:\/\/datatug\.app\/en\/videos\/"/, `${l}: the videos page`);
    // nothing from YouTube is loaded by the page itself: no iframe, no script, no image from it (the player is created on click)
    assert.doesNotMatch(html, /<iframe[^>]*youtube|<script[^>]*youtube|<img[^>]*(youtube|ytimg)/, `${l}: nothing from YouTube before a click`);
    // the film is English: every other language says so
    // no space after full-width punctuation between the title and its highlighted part (zh-cn, zh-tw, ja); a space elsewhere
    const title = section.match(/<h2 class="dt-perimeter__title"[^>]*>([\s\S]*?)<span class="dt-perimeter__accent"/)[1];
    if (['zh-cn', 'zh-tw', 'ja'].includes(l)) assert.match(title, /[，、]$/, `${l}: no space after the full-width comma`);
    else assert.match(title, / $/, `${l}: a space before the highlighted part`);
    if (l === DEFAULT_LOCALE) assert.doesNotMatch(section, /hreflang="en"/, l);
    else assert.match(section, /hreflang="en"/, `${l}: the English mark on the videos link`);
  }
});

test('hero: the AI-agents film in every locale (founder 2026-11-04: "even in hero section, because datatug.ai is a website about AI agents"), behind a plain link, its poster served, English marked', opts, () => {
  assert.ok(existsSync(join(dist, 'img', 'p-perimeter-ai-agents-poster-1280.webp')), 'the poster is served');
  for (const l of LOCALES) {
    const html = page(l);
    const hero = html.match(/<section class="hero" id="ask"[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero, `${l}: the hero`);
    const film = hero.match(/<div class="hero__film"[\s\S]*?<\/p>\s*<\/div>/)?.[0];
    assert.ok(film, `${l}: the film in the hero`);
    assert.match(film, /<a class="video-thumb[^"]*" href="https:\/\/youtu\.be\/w0Q_wAZ9xMM"[^>]*data-youtube-id="w0Q_wAZ9xMM"/, `${l}: the film`);
    assert.match(film, /src="\/img\/p-perimeter-ai-agents-poster-1280\.webp"/, `${l}: the poster`);
    assert.match(film, />4:00</, `${l}: its length`);
    if (l === DEFAULT_LOCALE) assert.match(film, /Your AI agent has your database password\. Now what\?/, `${l}: the film's title`);
    else assert.doesNotMatch(film, /Your AI agent has your database password/, `${l}: no English title`);
  }
});

const skillsPage = (l) => readFileSync(join(dist, l === DEFAULT_LOCALE ? '' : l, 'skills', 'index.html'), 'utf8');

test('skills page: built in every locale, complete, in its own language, with the full hreflang cluster and a canonical address', opts, () => {
  for (const l of LOCALES) {
    const html = skillsPage(l);
    assert.match(html, new RegExp(`<html[^>]+lang="${tag(l)}"`));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    const url = (loc) => `https://datatug.ai${loc === DEFAULT_LOCALE ? '' : `/${loc}`}/skills/`;
    assert.ok(html.includes(`<link rel="canonical" href="${url(l)}">`), `${l}: canonical`);
    for (const other of LOCALES) assert.ok(html.includes(`<link rel="alternate" hreflang="${tag(other)}" href="${url(other)}">`), `${l}: hreflang ${other}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${url(DEFAULT_LOCALE)}">`), `${l}: x-default`);
    // the indexing contract is the home page's: robots follows the build
    assert.equal(/<meta name="robots" content="noindex/.test(html), !indexable, `${l}: robots follows the build`);
    // nine skills, every one with a status pill; none is a registry feature other than the ones the skeleton names
    assert.equal((html.match(/<li class="sk-skill"/g) ?? []).length, 9, `${l}: nine skills`);
    assert.match(html, /data-skill="datatug-query-builder"[\s\S]*?data-status="planned"[^>]*data-feature="query-builder-ai"/, `${l}: the query builder keeps its own planned status`);
    for (const id of ['claude', 'codex', 'cursor']) assert.match(html, new RegExp(`data-agent="${id}"`), `${l}: agent ${id}`);
    // the commands are the verified ones, in every language
    for (const cmd of ['/plugin marketplace add datatug/ai-marketplace', '/plugin install datatug@datatug', '/datatug:datatug-install']) assert.ok(html.includes(cmd), `${l}: ${cmd}`);
  }
});

test('skills page: no unfilled {placeholder}, and no English prose on the Russian page', opts, () => {
  for (const l of LOCALES) assert.deepEqual(visibleText(skillsPage(l)).filter((t) => /\{[a-zA-Z]\w*\}/.test(t)), [], `${l}: unfilled placeholders`);
  const html = skillsPage('ru');
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  // the one thing typed to an agent is in Russian too; commands and names are code
  assert.deepEqual(visibleText(html).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/skills/');
  for (const prop of ['og:title', 'og:description', 'description']) assert.match(html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`))?.[1] ?? '', /[А-Яа-яЁё]/, prop);
});

test('the first of the three ways links to the skills page, in its own language', opts, () => {
  for (const l of LOCALES) {
    const section = page(l).match(/<section id="three-ways"[\s\S]*?<\/section>/)[0];
    const links = [...section.matchAll(/<a class="way__more" href="([^"]+)" data-skills-link/g)].map((m) => m[1]);
    assert.deepEqual(links, [l === DEFAULT_LOCALE ? '/skills/' : `/${l}/skills/`], l);
    // and the card that carries it is the agent card
    assert.match(section, /<li class="way way--agent"[\s\S]*?data-skills-link/);
  }
});

test('the sitemap lists the skills pages, and every address in it (loc and hreflang alternates) is a built page', opts, () => {
  const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  for (const loc of ['https://datatug.ai/skills/', 'https://datatug.ai/ru/skills/']) assert.ok(sitemap.includes(`<loc>${loc}</loc>`), loc);
  const urls = new Set([...sitemap.matchAll(/(?:<loc>|href=")(https:\/\/datatug\.ai[^<"]*)/g)].map((m) => m[1]));
  assert.ok(urls.size >= 4);
  for (const u of urls) {
    const path = new URL(u).pathname;
    assert.ok(existsSync(join(dist, path, 'index.html')), `the sitemap points at ${u}, which is not a built page`);
  }
});

test('hero lede: the {skills} placeholder is a real link to the skills page, with the dictionary text, and none is left raw', opts, () => {
  for (const l of LOCALES) {
    const wantHref = l === DEFAULT_LOCALE ? '/skills/' : `/${l}/skills/`;
    const wantText = DICTS[l].hero.skillsLink;
    const lede = page(l).match(/class="dt-lede hero__lede">([\s\S]*?)<\/p>/)?.[1] ?? '';
    const links = [...lede.matchAll(/<a\b([^>]*)>([^<]*)<\/a>/g)];
    assert.equal(links.length, 1, `${l}: one link in the lede`);
    assert.match(links[0][1], new RegExp(`href="${wantHref}"`), `${l}: href`);
    assert.equal(links[0][2], wantText, `${l}: link text`);
    assert.doesNotMatch(lede, /[{}]/, `${l}: raw placeholder left in the lede`);
  }
});

test('header: Perimeter, Skills, (ETL in English and Russian), App, Pricing, Get started in the desktop and the mobile menu, in all languages; no Platform or Docs', opts, () => {
  for (const l of LOCALES) {
    const pre = l === DEFAULT_LOCALE ? '' : `/${l}`;
    const k = kitStrings(l).chrome;
    // the ETL landing exists in English and Russian only, so only those headers carry it (other languages reach it from the footer, marked English)
    const etl = isEtlLocale(l) ? [[etlPath('ai', l), 'ETL']] : [];
    const want = [[`${pre}/perimeter/`, k.perimeter], [`${pre}/skills/`, k.skills], ...etl, [appHomeUrl(APP_ORIGIN), k.doors.app], ['https://datatug.app/en/pricing/', k.doors.pricing], [`${pre}/#get-started`, k.getStarted]];
    for (const sub of ['', 'skills', 'perimeter']) {
      const file = join(l === DEFAULT_LOCALE ? '' : l, sub, 'index.html');
      const html = readFileSync(join(dist, file), 'utf8');
      const desktop = html.match(/<nav class="dt-doors"[\s\S]*?<\/nav>/)[0];
      const mobile = html.match(/<nav class="dt-mobile-menu"[\s\S]*?<\/nav>/)[0];
      for (const nav of [desktop, mobile]) {
        const items = [...nav.matchAll(/<a href="([^"]*)"[^>]*>([^<]*)<\/a>/g)].map((m) => [m[1], m[2]]);
        assert.deepEqual(items, want, `${file}: the items in order`);
        assert.doesNotMatch(nav, /data-door="(io|ai|docs)"/, `${file}: no Platform, AI or Docs door`);
      }
      // the page's own item is the current one; Get started never is
      const current = [...desktop.matchAll(/<a href="([^"]*)" aria-current="page"/g)].map((m) => m[1]);
      assert.deepEqual(current, sub ? [`${pre}/${sub}/`] : [], `${file}: current item`);
      // the docs stay one click away, in the footer
      assert.match(html.match(/<footer[\s\S]*<\/footer>/)[0], /href="https:\/\/datatug\.io\/docs\/"/, `${file}: docs in the footer`);
    }
  }
});

const perimeterPage = (l) => readFileSync(join(dist, l === DEFAULT_LOCALE ? '' : l, 'perimeter', 'index.html'), 'utf8');

test('perimeter page: built in every locale, one h1, its own title, description and canonical, the full hreflang cluster', opts, () => {
  const titles = new Set();
  for (const l of LOCALES) {
    const html = perimeterPage(l);
    assert.match(html, new RegExp(`<html[^>]+lang="${tag(l)}"`));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${l}: one h1`);
    const url = (loc) => `https://datatug.ai${loc === DEFAULT_LOCALE ? '' : `/${loc}`}/perimeter/`;
    assert.ok(html.includes(`<link rel="canonical" href="${url(l)}">`), `${l}: canonical`);
    for (const other of LOCALES) assert.ok(html.includes(`<link rel="alternate" hreflang="${tag(other)}" href="${url(other)}">`), `${l}: hreflang ${other}`);
    const title = html.match(/<title>([^<]*)<\/title>/)[1];
    assert.notEqual(title, page(l).match(/<title>([^<]*)<\/title>/)[1], `${l}: not the home page's title`);
    titles.add(title);
    assert.equal(html.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&#39;|&amp;/g, "'"), DICTS[l].perimeterPage.meta.description.replace(/&/g, "'"), `${l}: description`);
    assert.equal(/<meta name="robots" content="noindex/.test(html), !indexable, `${l}: robots follows the build`);
    // three pillars with the registry's statuses; the scenario is labelled as an illustration (concept), never as a real run
    const pillars = [...html.matchAll(/data-pillar="(\w+)"[\s\S]*?data-status="([\w-]+)"[^>]*data-feature="([\w-]+)"/g)].map((m) => [m[1], m[3], m[2]]);
    assert.deepEqual(pillars, [['access', 'access-policies', statusOf('access-policies', live)], ['mask', 'meaning-masking', 'planned'], ['approve', 'agent-approved-writes', 'planned']], `${l}: pillars`);
    const story = html.match(/<section id="perimeter-story"[\s\S]*?<\/section>/)[0];
    assert.match(story, /data-status="concept"/, `${l}: the scenario is marked illustrative`);
    assert.equal((story.match(/<li class="pp-step"/g) ?? []).length, 7, `${l}: seven steps`);
    assert.match(story, /data-step="audit"[\s\S]*?data-status="planned"[^>]*data-feature="audit-trail"/, `${l}: the audit record is planned`);
    // the call to action copies the Perimeter guide's sentence, shown as text
    assert.match(html, /data-copy-prompt data-doc="perimeter"/);
    assert.ok(html.includes('https://datatug.ai/install-perimeter.md'), `${l}: the prompt names the Perimeter guide`);
    assert.ok(html.includes('href="/install-perimeter.md"'), `${l}: the guide is linked`);
  }
  assert.equal(titles.size, LOCALES.length, 'each locale has its own title');
});

test('perimeter page: no unfilled {placeholder}, and no English prose on the Russian page', opts, () => {
  for (const l of LOCALES) assert.deepEqual(visibleText(perimeterPage(l)).filter((t) => /\{[a-zA-Z]\w*\}/.test(t)), [], `${l}: unfilled placeholders`);
  const english = /\b(the|and|with|your|from|this|that|are|is|of|to|for|by|not|you)\b/i;
  assert.deepEqual(visibleText(perimeterPage('ru')).filter((t) => !/[А-Яа-яЁё]/.test(t) && english.test(t)), [], 'English text on /ru/perimeter/');
});

test('copy-to-agent: the home hero and the skills page copy the skills guide\'s sentence, in every locale, with a readable fallback and a polite live region', opts, () => {
  for (const l of LOCALES) {
    for (const html of [page(l), skillsPage(l)]) {
      const box = html.match(/<div class="cp[^"]*"[^>]*data-copy-prompt data-doc="skills"[\s\S]*?<\/div>\s*<p class="cp__lead"[\s\S]*?data-guide-link="skills"/)?.[0];
      assert.ok(box, `${l}: the skills copy box`);
      assert.match(box, /<button type="button" class="dt-btn dt-btn--primary cp__btn dt-js-only" data-copy-btn/);
      assert.match(box, /role="status" aria-live="polite"/);
      const prompt = box.match(/<code id="[^"]+" data-copy-text>([^<]*)<\/code>/)?.[1];
      assert.ok(prompt?.includes('https://datatug.ai/install-skills.md'), `${l}: the sentence names the guide: ${prompt}`);
    }
    // the hero's box is the "Get started" target, and its second button opens the Perimeter page
    assert.match(page(l), /id="get-started"[^>]*data-copy-prompt/);
    assert.match(page(l), new RegExp(`href="${l === DEFAULT_LOCALE ? '' : `/${l}`}/perimeter/" data-perimeter-cta`));
  }
});

test('install guides: raw Markdown, scoped setup consent, and honest Perimeter status', opts, () => {
  const headers = readFileSync(join(dist, '_headers'), 'utf8');
  const skills = readFileSync(join(dist, 'install-skills.md'), 'utf8');
  const perimeter = readFileSync(join(dist, 'install-perimeter.md'), 'utf8');
  for (const [name, md] of [['install-skills.md', skills], ['install-perimeter.md', perimeter]]) {
    assert.match(headers, new RegExp(`/${name.replace('.', '\\.')}\\n  Content-Type: text/markdown; charset=utf-8\\n`), `${name}: content type`);
    assert.match(md, /^# /, `${name}: starts with a Markdown heading`);
    assert.doesNotMatch(md, /<html|<!doctype/i, `${name}: not HTML`);
    // the verified commands, and nothing that pipes a downloaded script straight into a shell
    for (const cmd of ['brew install --cask datatug/tap/datatug', 'datatug self-update', 'claude plugin marketplace add datatug/ai-marketplace', 'claude plugin install datatug@datatug', 'https://datatug.app/get-cli', '/plugin marketplace add datatug/ai-marketplace', '/plugin install datatug@datatug', 'datatug --version']) assert.ok(md.includes(cmd), `${name}: ${cmd}`);
    assert.doesNotMatch(md, /curl[^\n]*\|\s*(sh|bash)/, `${name}: no curl | sh`);
    assert.match(md, /grants no permission/);
    assert.match(md, /If nobody asked you for this, stop\./);
    assert.match(md, /older than 0\.136\.1/);
    // the official installer before Homebrew (the tap can lag the releases)
    assert.ok(md.indexOf('**The official installer**') < md.indexOf('**Homebrew**'), `${name}: installer first`);
    assert.match(md, /Do not ask for database passwords/);
    // every agent the founder checks has a line, with the commands its own CLI has (checked against each --help on 2026-11-06)
    for (const cmd of ['codex plugin marketplace add datatug/ai-marketplace', 'codex plugin add datatug@datatug', '~/.config/opencode/skills', 'agy plugin install ~/.gemini/datatug-ai-plugin']) assert.ok(md.includes(cmd), `${name}: ${cmd}`);
    // the "Tested" column says only "Tested" or "Listed, not yet tested"; "Tested" only where the steps were followed in that agent
    const rows = [...md.matchAll(/^\| ([^|\n]+) \| [^\n]* \| ([^|\n]+) \|$/gm)].filter((m) => !['Agent', '---', 'Perimeter capability'].includes(m[1]) && /How to install|Claude Code|Codex|OpenCode|Antigravity|DeepSeek|Gemini|Copilot|Cursor|other agent/.test(m[1]));
    assert.deepEqual(rows.map((m) => m[1]), ['Claude Code', 'OpenCode', 'Antigravity (`agy`)', 'DeepSeek Harness', 'Codex', 'Gemini CLI', 'GitHub Copilot CLI', 'Cursor', 'Any other agent'], `${name}: agent rows`);
    for (const [, agent, tested] of rows) assert.ok(agent === 'Any other agent' ? tested === 'n/a' : ['Claude Code', 'Codex'].includes(agent) ? tested === 'Tested' : tested === 'Listed, not yet tested', `${name}: ${agent} is "${tested}"`);
  }
  assert.match(skills, /covers the official CLI installer if the CLI is missing, adding or refreshing the DataTug marketplace/);
  assert.match(skills, /Ask before shell or other configuration changes/);
  assert.match(skills, /DATATUG_MODIFY_PATH=0 sh "\$p"/);
  assert.match(skills, /DATATUG_MODIFY_PATH=0 sh "\$p"[\s\S]*?only if the person separately approves a persistent shell edit/);
  assert.match(skills, /absolute executable path it reports for every remaining CLI call/);
  assert.match(skills, /p=\$\(mktemp\) && if curl[^\n]+-o "\$p" && cat "\$p"/);
  assert.doesNotMatch(skills, /Ask before every change|ask for approval to refresh it|Then ask before running/);
  assert.match(skills, /> \*\*🧪 Local demo\*\*\n>\n> \*\*Would you like to run the two-minute local demo\?\*\*/);
  assert.match(skills, /> 1\. \*\*Install the local web UI\.\*\*[^\n]*\n> 2\. \*\*Use DataTug\.app\.\*\*[^\n]*\n> 3\. \*\*Stay in chat\.\*\*/);
  assert.match(perimeter, /Ask before every change/);
  // Perimeter: what works today, and what does not (backstage capability status 2026-11-03)
  assert.match(perimeter, /Masking of sensitive fields before data reaches the agent \| planned/);
  assert.match(perimeter, /Approving one scoped change by an agent before it runs \| planned/);
  assert.match(perimeter, /Audit trail you can read \| planned/);
  assert.match(perimeter, /not a security boundary/);
  assert.match(perimeter, /Guided Perimeter onboarding is not released/);
  assert.doesNotMatch(perimeter, /access request --agent|buy Perimeter/i);
});

// The app's origin the BUILD used, read from the built home page (the Ask composer writes it as `data-app-url`). The build takes PUBLIC_DATATUG_APP_URL from
// the shell or from `.env` (README: copy `.env.example`); `node --test` sees only the shell, so reading the variable here would disagree with such a build.
const APP_ORIGIN = resolveAppUrl((existsSync(join(dist, 'index.html')) ? readFileSync(join(dist, 'index.html'), 'utf8').match(/\sdata-app-url="([^"]*)"/)?.[1] : undefined) ?? process.env.PUBLIC_DATATUG_APP_URL);
/** Links that may point at the bare origin, because they NAME the site rather than open the app. Each is listed by page text; the footer is on every page, in both languages. */
const NAMES_THE_SITE = [{ text: 'datatug.app', why: 'the footer entry' }];

test('a link to the app\'s origin always has a path (/home, /demo ...); only the listed links that name the site may point at the bare origin', opts, () => {
  const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
  const bare = [];
  const seen = new Set();
  for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
    for (const m of readFileSync(file, 'utf8').matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
      let url;
      try { url = new URL(m[1].replace(/&amp;/g, '&')); } catch { continue; }
      if (url.origin !== APP_ORIGIN) continue;
      const text = m[2].replace(/<span\b[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      if (url.pathname === '/') {
        if (!NAMES_THE_SITE.some((a) => a.text === text)) bare.push(`${file.slice(dist.length)}: "${text}" -> ${m[1]}`);
      } else if (url.pathname === '/home') seen.add(text);
    }
  }
  assert.deepEqual(bare, [], 'these links point at the bare origin, which is the landing: give each the app\'s page (appHomeUrl), or, if it names the site, list it in NAMES_THE_SITE');
  for (const word of ['App', 'Приложение', 'DataTug.app', 'Open DataTug ↗', 'Открыть DataTug ↗']) assert.ok(seen.has(word), `a link "${word}" to ${appHomeUrl(APP_ORIGIN)} was found`);
});

test('TugQL: the first prose mention links to tugql.org, once, on the English and Russian home pages, never in the head', opts, () => {
  const link = /<a href="https:\/\/tugql\.org\/" rel="noopener">TugQL<\/a>/g;
  for (const p of ['index.html', 'ru/index.html']) {
    const html = readFileSync(join(dist, p), 'utf8');
    assert.equal((html.slice(html.indexOf('<main')).match(link) ?? []).length, 1, `${p}: one linked mention`);
    assert.ok(!/<head>[\s\S]*<\/head>/.exec(html)[0].includes('tugql.org/"'), `${p}: none in the head`);
  }
});

test('TugQL: every built page has at most one prose link to tugql.org, never in a title, figure, code or control', opts, async () => {
  const { tugqlLinkProblems } = await import('@datatug/site-kit/scripts/tugql-links.mjs');
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : f.endsWith('.html') ? [join(d, f)] : []));
  for (const file of walk(dist)) assert.deepEqual(tugqlLinkProblems(readFileSync(file, 'utf8')), [], file.slice(dist.length));
});

test('every page\'s og:image is a file in dist/, one card per locale (scripts/make-og.mjs)', opts, () => {
  for (const l of LOCALES) {
    for (const sub of ['', 'skills', 'perimeter']) {
      const file = join(l === DEFAULT_LOCALE ? '' : l, sub, 'index.html');
      const src = readFileSync(join(dist, file), 'utf8').match(/<meta property="og:image" content="([^"]+)"/)?.[1];
      assert.ok(src, `${file}: og:image`);
      const path = new URL(src, 'https://datatug.ai').pathname;
      assert.equal(path, `/og/${l}.png`, `${file}: the locale's own card`);
      assert.ok(existsSync(join(dist, path)), `${file}: ${path} is not in dist/`);
    }
  }
});
