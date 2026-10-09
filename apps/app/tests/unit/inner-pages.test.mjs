/**
 * One copy of the words. The five inner pages (ways to use, the knowledge graph, compare, terms, privacy) exist on datatug.io and, English only, here
 * (`/en/<page>/`); the sixth, pricing, exists only here since 2026-10-09 (it moved: datatug.io/pricing/ is a redirect, so there is no copy of it to compare with). The founder prefers one copy of a page to two, so for each page:
 *
 *   ways-to-use, knowledge-graph, terms, privacy   ONE SOURCE. The page's body is a component of the kit (packages/site-kit/src/components/pages/), which both
 *                     sites import; each wraps it in its own layout and passes its own addresses. datatug.io's built pages were compared byte for byte, before and
 *                     after the move of the body into the kit, and are identical.
 *   compare           A COPY, with this test. Its body carries a scoped <style>, and Astro derives the scope's hash from the file's path: the same markup in
 *                     a component of the kit would change datatug.io's built page, which this work may not do. So the file is copied and the two are held together
 *                     below: the data, the template and the style are equal text, and the intended differences are listed.
 *
 * The rendered check at the end compares what a visitor reads on each site, for the five pages datatug.io still has. It needs datatug.io's build (CI builds all three sites
 * before the tests, except in the app-only end-to-end jobs; locally, `pnpm --filter datatug-io build`) and is skipped without it.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { INNER_PAGES as ALL_INNER_PAGES } from '../../src/links.ts';

/** The five that datatug.io still has; pricing is only here. */
const INNER_PAGES = ALL_INNER_PAGES.filter((p) => p !== 'pricing');

const root = (p) => fileURLToPath(new URL(`../../../../${p}`, import.meta.url));
const text = (p) => readFileSync(root(p), 'utf8');

const SHARED = { 'ways-to-use': 'WaysToUseBody', 'knowledge-graph': 'KnowledgeGraphBody', terms: 'TermsBody', privacy: 'PrivacyBody' };

test('ways to use, the knowledge graph, terms and privacy are ONE source: both sites import the kit\'s body, and neither keeps a copy of the words', () => {
  for (const [page, body] of Object.entries(SHARED)) {
    const kit = `packages/site-kit/src/components/pages/${body}.astro`;
    assert.ok(existsSync(root(kit)), kit);
    for (const site of ['apps/io/src/pages', 'apps/app/src/pages/en']) {
      const src = text(`${site}/${page}.astro`);
      assert.match(src, new RegExp(`import ${body} from '@datatug/site-kit/components/pages/${body}\\.astro';`), `${site}/${page}.astro`);
      // a wrapper: the layout, the body, and the page's title and description; no section of the page's own
      assert.doesNotMatch(src, /<section|<h[1-6][ >]|<p[ >]/, `${site}/${page}.astro holds markup of its own`);
      assert.ok(src.length < 1500, `${site}/${page}.astro is ${src.length} bytes: a wrapper, not a copy`);
    }
  }
});

test('the legal pages say the same thing on both sites: terms and privacy are the kit\'s one text, and only addresses are passed in', () => {
  for (const [page, props] of [['terms', ['privacyHref', 'pricingHref']], ['privacy', ['termsHref']]]) {
    const body = text(`packages/site-kit/src/components/pages/${SHARED[page]}.astro`);
    for (const prop of props) assert.match(body, new RegExp(`href=\\{${prop}\\}`), prop);
    // the only links the body writes by hand are mailto: and other sites'; every link to a page of datatug.io or datatug.app comes in as a prop
    const hand = [...body.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]);
    for (const h of hand) assert.match(h, /^(?:mailto:|https:\/\/(?!datatug\.io))/, `${page}: ${h}`);
  }
});

/** The parts of a page file: its frontmatter (without the imports), its template without the layout's tags, and its style. */
function parts(src) {
  const [, front, rest] = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const style = rest.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '';
  const template = rest.replace(/<style>[\s\S]*?<\/style>/, '').trim();
  const layout = template.match(/^<(\w+)\s+title="([^"]*)"\s+description="([^"]*)">/);
  return {
    imports: front.split('\n').filter((l) => l.startsWith('import ')),
    data: front.split('\n').filter((l) => !l.startsWith('import ')).join('\n').trim(),
    layoutTag: layout[1], title: layout[2], description: layout[3],
    body: template.replace(/^<\w+[^>]*>/, '').replace(/<\/\w+>$/, '').trim(),
    style: style.trim(),
  };
}

test('compare is a copy of datatug.io\'s page, and the two differ only where they must: the imports and the layout\'s name', () => {
  const io = parts(text('apps/io/src/pages/compare.astro'));
  const app = parts(text('apps/app/src/pages/en/compare.astro'));
  // the words, the data (the seven tools and their sentences), the markup and the style: equal text
  assert.equal(app.data, io.data, 'the data (the seven tools) drifted');
  assert.equal(app.body, io.body, 'the markup and the words drifted');
  assert.equal(app.style, io.style, 'the style drifted');
  assert.ok(io.style.length > 500 && io.body.length > 10_000, 'the parts were not found');
  assert.equal(app.title, io.title);
  assert.equal(app.description, io.description);
  // the intended differences, all of them:
  assert.equal(io.layoutTag, 'MarketingLayout');
  assert.equal(app.layoutTag, 'InnerLayout', 'the landing\'s layout (its head, header and footer) in place of datatug.io\'s');
  const name = (l) => l.match(/^import (\w+) from '([^']+)'/).slice(1);
  assert.deepEqual(io.imports.map(name), [
    ['MarketingLayout', '../layouts/MarketingLayout.astro'], ['PageHeader', '../components/PageHeader.astro'], ['Section', '../components/Section.astro'], ['Planned', '../components/Planned.astro'],
  ]);
  assert.deepEqual(app.imports.map(name), [
    ['InnerLayout', '../../layouts/InnerLayout.astro'], ['PageHeader', '../../components/inner/PageHeader.astro'], ['Section', '../../components/inner/Section.astro'], ['Planned', '../../components/inner/Planned.astro'],
  ]);
  // and the three components it uses are copies too, differing in nothing
  for (const c of ['PageHeader', 'Section', 'Planned']) assert.equal(text(`apps/app/src/components/inner/${c}.astro`), text(`apps/io/src/components/${c}.astro`), `${c}.astro drifted`);
});

test('the drift check can fail: a changed word, a changed tool or a changed rule is found', () => {
  const src = text('apps/io/src/pages/compare.astro');
  const io = parts(src);
  for (const [from, to] of [['Where DataTug differs', 'Where DataTug is different'], ['Databricks Genie', 'Databricks Genie 2'], ['border-bottom: 1px solid var(--color-border)', 'border-bottom: 2px solid var(--color-border)']]) {
    assert.ok(src.includes(from), from);
    const drifted = parts(src.replace(from, to));
    assert.ok(drifted.data !== io.data || drifted.body !== io.body || drifted.style !== io.style, `${from} -> ${to}`);
  }
});

// ---- rendered: what a visitor reads ----

const ioDist = root('apps/io/dist');
const appDist = root('apps/app/dist');
const both = existsSync(`${ioDist}/index.html`) && existsSync(`${appDist}/index.html`);
const opts = { skip: both ? false : 'datatug.io or this site is not built (the CI jobs that build all three sites run it; the app-only e2e jobs do not)' };

/** What a visitor reads in <main>: text nodes and label-like attributes, in order. Scripts, styles and comments are not text. */
function mainText(html) {
  const main = html.match(/<main>([\s\S]*)<\/main>/)[1].replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
  const attrs = [...main.matchAll(/\s(?:aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const nodes = main.replace(/<[^>]+>/g, '\n').split('\n');
  return [...nodes, ...attrs].map((t) => t.replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
}
const mainLinks = (html) => [...html.match(/<main>([\s\S]*)<\/main>/)[1].matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
const mainImages = (html) => [...html.match(/<main>([\s\S]*)<\/main>/)[1].matchAll(/\ssrc="([^"]*)"/g)].map((m) => m[1]);

/**
 * The INTENDED differences between the two sites, as the addresses a page links to: datatug.io's address -> this site's. Nothing in the words differs.
 *   - datatug.io's own paths (/docs/, /apps/cli/, /ai/) are full datatug.io addresses here: on datatug.app those paths are the app's;
 *   - the pages that moved are this site's own, English only (/en/<page>/); datatug.io's terms page links to the pricing page by its full datatug.app address, this site's to its own path; datatug.io's home page is the product's home page, which is `/` here;
 *   - the painted illustration is under /static/ here (every file that is not HTML is).
 */
const ADDRESS_DIFFERENCES = {
  '/docs/': 'https://datatug.io/docs/', '/apps/cli/': 'https://datatug.io/apps/cli/', '/ai/': 'https://datatug.io/ai/', 'https://datatug.app/en/pricing/': '/en/pricing/',
  '/ways-to-use/': '/en/ways-to-use/', '/privacy/': '/en/privacy/', '/terms/': '/en/terms/',
  'https://datatug.io/': '/',
  '/illustrations/p-harbour-graph-800.webp': '/static/illustrations/p-harbour-graph-800.webp',
};

for (const page of INNER_PAGES) {
  test(`${page}: the words a visitor reads are the same on datatug.io and here, and the addresses differ only as listed`, opts, () => {
    const io = readFileSync(`${ioDist}/${page}/index.html`, 'utf8');
    const app = readFileSync(`${appDist}/en/${page}/index.html`, 'utf8');
    assert.ok(mainText(io).length > 20, 'the page was not found');
    assert.deepEqual(mainText(app), mainText(io));
    const mapped = (a) => ADDRESS_DIFFERENCES[a] ?? a;
    assert.deepEqual(mainLinks(app), mainLinks(io).map(mapped), 'links');
    assert.deepEqual(mainImages(app), mainImages(io).map(mapped), 'images');
  });
}

// ---- the painted pages' styles and this site's global.css: nothing may depend on which stylesheet loads first ----

const css = (p) => text(p);
const tokens = (block) => Object.fromEntries([...block.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)].map((m) => [m[1], m[2].trim()]));

test('where a page\'s token and global.css\'s differ, the page\'s value is declared on the page\'s own root in inner.css, so it does not depend on load order', () => {
  const raw = tokens(css('apps/app/src/styles/global.css').match(/:root\s*\{([\s\S]*?)\n\}/)[1]);
  // a token that points at another (`--color-border: var(--home-line)`) is compared by what it comes to
  const global = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, v.replace(/^var\((--[\w-]+)\)$/, (_, n) => raw[n] ?? v)]));
  const inner = css('apps/app/src/styles/inner.css');
  const scoped = tokens(inner.match(/\.ways-page, \.kg-page\s*\{([^}]*)\}/)[1]);
  for (const page of ['ways-to-use', 'knowledge-graph']) {
    const kit = tokens(css(`packages/site-kit/src/styles/pages/${page}.css`).match(/:root\{([^}]*)\}/)[1]);
    for (const [name, value] of Object.entries(kit)) {
      if (name in global && global[name] !== value) assert.equal(scoped[name], value, `${page}: ${name} is ${value} in the page's CSS and ${global[name]} in global.css`);
    }
  }
  assert.ok(Object.keys(scoped).includes('--color-ok'), 'the "Available" dots');
});

test('the links of ways to use keep their colour when hovered: the page\'s own colours, restated above the specificity of global.css\'s `a:hover`', () => {
  const kit = css('packages/site-kit/src/styles/pages/ways-to-use.css');
  const inner = css('apps/app/src/styles/inner.css');
  const colourOf = (selector) => kit.match(new RegExp(`${selector.replace(/[.>]/g, '\\$&')}[^{]*\\{[^}]*?color:(#[0-9a-f]{3,6})`))?.[1];
  assert.equal(inner.match(/\.ways-page \.entry-body > a:hover, \.ways-page \.handoff-copy > a:hover \{ color: (#[0-9a-f]+); \}/)?.[1], colourOf('.entry-body>a,.handoff-copy>a'));
  assert.equal(inner.match(/\.ways-page \.status-list > a:hover \{ color: (#[0-9a-f]+); \}/)?.[1], colourOf('.status-list>a'));
  assert.equal(colourOf('.entry-body>a,.handoff-copy>a'), '#164c9c');
  assert.equal(colourOf('.status-list>a'), '#a9dbff');
});


// ---- pricing: ONE source, moved here ----

/** Every source file of the three sites and the kit (not dependencies, builds or caches). */
function sources(dir = root('.'), out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.astro', '.git', '.wrangler', 'test-results', 'spec', '.wb', '.wb-worklog'].includes(e.name)) continue;
    const full = `${dir}/${e.name}`;
    if (e.isDirectory()) sources(full, out);
    else if (/\.(?:astro|ts|mjs|json|md|css)$/.test(e.name) && !/\.test\.mjs$|\.spec\.ts$/.test(e.name)) out.push(full);
  }
  return out;
}

test('pricing: exactly one copy of each price and of each address rule in the repository, in the kit; datatug.io has no pricing page, no data and no checkout logic of its own', () => {
  const files = sources();
  const where = (re) => files.filter((f) => re.test(readFileSync(f, 'utf8'))).map((f) => f.slice(root(".").length).replace(/^\//, ""));
  assert.deepEqual(where(/^\s*monthly: (?:19|99),$/m), ['packages/site-kit/src/pricing/data.mjs'], 'the list prices of Pro and Business');
  assert.deepEqual(where(/export const PRICING = \{/), ['packages/site-kit/src/pricing/data.mjs']);
  assert.deepEqual(where(/datatug-pro-monthly/), ['packages/site-kit/src/pricing/checkout-config.mjs'], 'the plan names of the checkout');
  assert.deepEqual(where(/PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED !== '1'/), ['packages/site-kit/src/pricing/checkout-handoff.mjs'], 'the arm: the exact value 1');
  assert.deepEqual(where(/\/subscribe\?\$\{|'\/subscribe'/), ['packages/site-kit/src/pricing/checkout-handoff.mjs'], 'the address rule of the Subscribe button and the hand-off');
  for (const gone of ['apps/io/src/pages/pricing.astro', 'apps/io/src/components/PricingView.astro', 'apps/io/src/data', 'apps/io/src/lib/pricing.mjs', 'apps/io/src/lib/checkout-config.mjs', 'apps/io/src/lib/checkout-handoff.mjs', 'apps/app/src/data/pricing.mjs']) {
    assert.ok(!existsSync(root(gone)), `${gone} is gone`);
  }
  // the three sites read the prices from the kit
  for (const [file, re] of [['apps/ai/src/components/HomePage.astro', /from '@datatug\/site-kit\/pricing\/data\.mjs'/], ['apps/io/src/components/home/HomePage.astro', /from '@datatug\/site-kit\/pricing\/data\.mjs'/], ['apps/app/src/components/home/HomePage.astro', /from '@datatug\/site-kit\/pricing\/data\.mjs'/], ['apps/app/src/pages/en/pricing.astro', /from '@datatug\/site-kit\/pricing\/data\.mjs'/]]) {
    assert.match(text(file), re, file);
  }
  // and datatug.io\'s two hand-off pages use the kit\'s hand-off, with the fixed destination (no origin passed)
  assert.match(text('apps/io/src/components/CheckoutHandoff.astro'), /import \{ checkoutHandoff \} from '@datatug\/site-kit\/pricing\/checkout-handoff\.mjs';/);
  assert.match(text('apps/io/src/components/CheckoutHandoff.astro'), /checkoutHandoff\(location\.search, root\.dataset\.returning === 'true'\)/);
});

test('pricing: the page is a body component (the page\'s own markup, not a copy of anything) in a thin page file; the preview-state route sits beside it', () => {
  const page = text('apps/app/src/pages/en/pricing.astro');
  assert.match(page, /<PricingView pricing=\{PRICING\} \/>/);
  assert.ok(page.length < 1800, 'a wrapper');
  assert.ok(existsSync(root('apps/app/src/components/pricing/PricingView.astro')));
  assert.match(text('apps/app/src/pages/directions/pricing/[state].astro'), /process\.env\.PREVIEW_ROUTES === '1'/);
});
