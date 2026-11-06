/**
 * One copy of the words. The inner pages (ways to use, the knowledge graph, compare, terms, privacy, pricing)
 * live on datatug.app (`/en/<page>/`); datatug.io holds none of them (Task 12: deleted from apps/io, redirected with 302).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = (p) => fileURLToPath(new URL(`../../../../${p}`, import.meta.url));
const text = (p) => readFileSync(root(p), 'utf8');

const SHARED = { 'ways-to-use': 'WaysToUseBody', 'knowledge-graph': 'KnowledgeGraphBody', terms: 'TermsBody', privacy: 'PrivacyBody' };

test('ways to use, the knowledge graph, terms and privacy on datatug.app are ONE source: all import the kit\'s body', () => {
  for (const [page, body] of Object.entries(SHARED)) {
    const kit = `packages/site-kit/src/components/pages/${body}.astro`;
    assert.ok(existsSync(root(kit)), kit);
    const src = text(`apps/app/src/pages/en/${page}.astro`);
    assert.match(src, new RegExp(`import ${body} from '@datatug/site-kit/components/pages/${body}\\.astro';`), `apps/app/src/pages/en/${page}.astro`);
    // a wrapper: the layout, the body, and the page's title and description; no section of the page's own
    assert.doesNotMatch(src, /<section|<h[1-6][ >]|<p[ >]/, `apps/app/src/pages/en/${page}.astro holds markup of its own`);
    // Ways to use stays a wrapper around the kit body. Its related-reading list is the extra lines.
    const limit = page === 'ways-to-use' ? 2000 : 1500;
    assert.ok(src.length < limit, `apps/app/src/pages/en/${page}.astro is ${src.length} bytes: a wrapper, not a copy`);
  }
});

test('the legal pages say the same thing: terms and privacy are the kit\'s one text, and only addresses are passed in', () => {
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

test('compare on datatug.app has its own structured data, template and inner components', () => {
  const app = parts(text('apps/app/src/pages/en/compare.astro'));
  assert.ok(app.data.length > 500, 'the tools data is present');
  assert.ok(app.body.length > 10_000, 'the markup is present');
  assert.ok(app.style.length > 500, 'the style is present');
  assert.equal(app.layoutTag, 'InnerLayout');
  for (const c of ['PageHeader', 'Section', 'Planned']) {
    assert.ok(existsSync(root(`apps/app/src/components/inner/${c}.astro`)), `${c}.astro exists`);
  }
});

test('moved and retired pages are gone from datatug.io: no duplicate pages across domains', () => {
  const goneFromIo = [
    'apps/io/src/pages/pricing.astro',
    'apps/io/src/pages/compare.astro',
    'apps/io/src/pages/knowledge-graph.astro',
    'apps/io/src/pages/privacy.astro',
    'apps/io/src/pages/terms.astro',
    'apps/io/src/pages/ways-to-use.astro',
    'apps/io/src/pages/apps/web.astro',
    'apps/io/src/pages/apps/ios.astro',
    'apps/io/src/pages/apps/android.astro',
  ];
  for (const gone of goneFromIo) {
    assert.ok(!existsSync(root(gone)), `${gone} must be deleted from datatug.io`);
  }
});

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
  assert.deepEqual(where(/^\s*monthly: (?:19|199),$/m), ['packages/site-kit/src/pricing/data.mjs'], 'the list prices of Pro and Business');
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


test('terms cover the approved guarantee per Pro and Business subscription, excluding usage and add-ons', () => {
  const terms = text('packages/site-kit/src/components/pages/TermsBody.astro');
  assert.match(terms, /within 30 days of the first base-subscription payment for each Pro or Business subscription/);
  assert.match(terms, /whether monthly or annual/);
  assert.match(terms, /Usage charges, prepaid capacity and separate add-ons are excluded/);
  assert.match(terms, /A full refund ends the affected paid access immediately and releases any launch-discount place/);
  assert.doesNotMatch(terms, /Business purchase.*not offered under these Pro purchase terms/);
});
