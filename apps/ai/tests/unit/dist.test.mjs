/**
 * Checks on the built site (dist/). `pnpm build` first; in CI the build always
 * runs before the tests, so a missing dist/ is a failure there and a skip locally.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = (l) => readFileSync(join(dist, l === DEFAULT_LOCALE ? '' : l, 'index.html'), 'utf8');
const live = !['false', '0'].includes(process.env.PUBLIC_DEMO_LIVE ?? '');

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
  for (const l of LOCALES) {
    const html = page(l);
    assert.match(html, new RegExp(`<html[^>]+lang="${l}"`));
    for (const other of LOCALES) assert.match(html, new RegExp(`hreflang="${other}"`), `${l} page lacks hreflang ${other}`);
    assert.match(html, /hreflang="x-default"/);
  }
});

test('the call to action matches the build mode (PUBLIC_DEMO_LIVE)', opts, () => {
  for (const l of LOCALES) {
    const html = page(l);
    const handoff = /\/demo\?scenario=countries-music-per-capita&(amp;)?q=/.test(html);
    if (live) {
      assert.ok(handoff, `${l}: live build must hand off to the demo`);
      assert.match(html, new RegExp(`lang=${l}`));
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

test('edge headers: security headers, immutable hashed assets, and noindex until launch', opts, () => {
  const h = readFileSync(join(dist, '_headers'), 'utf8');
  for (const name of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:', 'Strict-Transport-Security:', 'Content-Security-Policy:', "frame-ancestors 'none'"]) assert.ok(h.includes(name), name);
  assert.match(h, /\/_astro\/\*\n\s+Cache-Control: public, max-age=31536000, immutable/);
  const indexable = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');
  assert.equal(h.includes('X-Robots-Tag: noindex'), !indexable);
  assert.equal(/<meta name="robots" content="noindex/.test(page('en')), !indexable);
});

test('edge rules: /en/ folds into the root, and every locale folder has its own 404 page', opts, () => {
  assert.equal(readFileSync(join(dist, '_redirects'), 'utf8'), `/${DEFAULT_LOCALE} / 301\n/${DEFAULT_LOCALE}/ / 301\n`);
  assert.match(readFileSync(join(dist, '404.html'), 'utf8'), new RegExp(`<html[^>]+lang="${DEFAULT_LOCALE}"`));
  for (const l of LOCALES.filter((x) => x !== DEFAULT_LOCALE)) {
    const html = readFileSync(join(dist, l, '404.html'), 'utf8');
    assert.match(html, new RegExp(`<html[^>]+lang="${l}"`));
    assert.match(html, /noindex/);
  }
});

test('production output has no prototypes and no photoreal artwork; every referenced image exists', opts, () => {
  if (process.env.PREVIEW_ROUTES !== '1') {
    assert.ok(!existsSync(join(dist, 'directions')), '/directions/ must not be built for production');
    const imgs = readdirSync(join(dist, 'img'));
    assert.deepEqual(imgs.filter((f) => !f.startsWith('p-')), [], 'only painted artwork ships');
  }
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
