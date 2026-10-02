import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (...p) => readFileSync(join(root, ...p), 'utf8');

test('tokens: light is the default, and ONE navy block serves the dark theme and the immersive sections', () => {
  const css = read('src', 'styles', 'tokens.css');
  assert.match(css, /:root \{\s*color-scheme: light;/);
  assert.match(css, /:root\[data-theme='dark'\],\n\.dt-immersive \{\s*color-scheme: dark;/);
  assert.equal((css.match(/color-scheme: dark/g) ?? []).length, 1, 'the navy palette must be declared exactly once');
  assert.doesNotMatch(css, /prefers-color-scheme/, 'light is the default whatever the OS prefers; dark is only ever a choice');
});

test('theme bootstrap: light unless the visitor chose dark; the OS preference is not consulted', () => {
  const src = read('src', 'components', 'ThemeScript.astro');
  assert.doesNotMatch(src, /prefers-color-scheme|matchMedia/);
  assert.match(src, /localStorage\.getItem\('dt-theme'\) === 'dark'/);
});

test('tokens: the @sneat/astro --color-* contract is fully mapped', () => {
  const css = read('src', 'styles', 'tokens.css');
  for (const name of ['bg', 'bg-2', 'bg-3', 'surface', 'soft', 'border', 'text', 'text-muted', 'text-faint', 'accent', 'accent-strong', 'accent-soft', 'accent-text', 'danger']) {
    assert.match(css, new RegExp(`--color-${name}:`), `missing --color-${name}`);
  }
});

test('features: every status is valid and every feature has a name in every kit locale', async () => {
  const { FEATURES, STATUSES } = await import('../src/features.ts');
  const { en, ru } = await import('../src/strings.ts');
  for (const [id, rec] of Object.entries(FEATURES)) {
    assert.ok(STATUSES.includes(rec.status), `${id}: bad status ${rec.status}`);
    assert.ok(en.features[id], `en missing name for ${id}`);
    assert.ok(ru.features[id], `ru missing name for ${id}`);
  }
});

test('provenance: every class has a glyph, strings and a colour token in both themes', async () => {
  const { PROVENANCE, PROVENANCE_GLYPH } = await import('../src/provenance.ts');
  const { en, ru } = await import('../src/strings.ts');
  const css = read('src', 'styles', 'tokens.css');
  for (const { id } of PROVENANCE) {
    assert.ok(PROVENANCE_GLYPH[id]);
    assert.ok(en.provenance[id] && ru.provenance[id]);
    assert.equal((css.match(new RegExp(`--dt-prov-${id}:`, 'g')) ?? []).length, 2, `--dt-prov-${id} must be set once for light and once for navy`);
  }
});

test('kitStrings falls back to English per key', async () => {
  const { kitStrings, en } = await import('../src/strings.ts');
  assert.equal(kitStrings('xx').status.available, en.status.available);
  assert.equal(kitStrings('ru').status.available, 'Доступно');
});

test('ask: hand-off URL has the exact shape, encodes the question and carries the language', async () => {
  const { buildDemoUrl, resolveAppUrl, resolveDemoLive, resolveFlag } = await import('../src/ask.ts');
  assert.equal(
    buildDemoUrl('https://datatug.app', 'countries-music-per-capita', 'Which countries buy the most music relative to their population?', 'en'),
    'https://datatug.app/demo?scenario=countries-music-per-capita&q=Which%20countries%20buy%20the%20most%20music%20relative%20to%20their%20population%3F&lang=en',
  );
  assert.equal(buildDemoUrl('http://localhost:4200/', 'custom', ' a&b=c ', 'ru'), 'http://localhost:4200/demo?scenario=custom&q=a%26b%3Dc&lang=ru');
  assert.equal(buildDemoUrl('https://datatug.app', 'custom', 'x'), 'https://datatug.app/demo?scenario=custom&q=x');
  assert.equal(resolveAppUrl(undefined), 'https://datatug.app');
  assert.equal(resolveAppUrl('  http://localhost:4200/ '), 'http://localhost:4200');
  // the live demo is the default; only an explicit "false" or "0" selects the fallback
  for (const on of [undefined, '', true, 'true', '1', 'yes']) assert.equal(resolveDemoLive(on), true, `"${on}" must leave the live demo on`);
  for (const off of ['false', '0', false]) assert.equal(resolveDemoLive(off), false);
  for (const on of [true, 'true', '1']) assert.equal(resolveFlag(on), true);
  for (const off of [undefined, '', 'false', '0', 'yes', false]) assert.equal(resolveFlag(off), false, `"${off}" must not turn an opt-in flag on`);
});

test('ask: the two modes. Preview opens the on-page prototype; live hands off, and refuses an empty question', async () => {
  const { askTarget, scenarioOf, CUSTOM_SCENARIO } = await import('../src/ask.ts');
  const base = { appUrl: 'https://datatug.app', scenario: 'jazz-artists', question: 'Who likes jazz?', locale: 'ru', previewHref: '#trace' };
  assert.deepEqual(askTarget({ ...base, live: false }), { href: '#trace', external: false });
  assert.deepEqual(askTarget({ ...base, live: false, question: '' }), { href: '#trace', external: false });
  assert.deepEqual(askTarget({ ...base, live: true }), { href: 'https://datatug.app/demo?scenario=jazz-artists&q=Who%20likes%20jazz%3F&lang=ru', external: true });
  assert.deepEqual(askTarget({ ...base, live: true, question: '   ' }), { href: null, external: true });
  const qs = { a: 'First question?', b: 'Second question?' };
  assert.equal(scenarioOf(' First question? ', qs), 'a');
  assert.equal(scenarioOf('First question, edited', qs), CUSTOM_SCENARIO);
});

test('ask: every scenario has a label, a question and a description in every kit locale', async () => {
  const { SCENARIO_IDS, MAX_QUESTION } = await import('../src/ask.ts');
  const { en, ru } = await import('../src/strings.ts');
  for (const d of [en, ru]) {
    assert.deepEqual(Object.keys(d.ask.scenarios), [...SCENARIO_IDS]);
    for (const id of SCENARIO_IDS) {
      const s = d.ask.scenarios[id];
      assert.ok(s.label && s.q && s.shows, id);
      assert.ok(s.q.length <= MAX_QUESTION);
    }
    for (const mode of [d.ask.live, d.ask.preview]) assert.ok(mode.cta && mode.note && mode.bar);
  }
  assert.notEqual(en.ask.live.cta, en.ask.preview.cta, 'the preview call to action must not promise the live demo');
  assert.match(en.ask.preview.note, /in development/);
});

test('demo fixture: the recorded run is internally consistent (nothing typed by hand)', async () => {
  const { HERO_RUN, COUNTRY_ROWS, byPerMillion, perMillion, rankOf } = await import('../src/demo/hero-demo.ts');
  const c = HERO_RUN.counts;
  assert.equal(COUNTRY_ROWS.length, c.resultRows);
  assert.equal(c.resultRows, 24);
  assert.equal(c.aiTokens, 0);
  assert.equal(COUNTRY_ROWS.filter((r) => r.match === 'manual').length, c.aliasesManual);
  assert.equal(COUNTRY_ROWS.filter((r) => r.match === 'exact').length, c.aliasesExact);
  assert.deepEqual(COUNTRY_ROWS.filter((r) => r.match === 'manual').map((r) => r.country).sort(), ['Czech Republic', 'Netherlands', 'USA']);
  assert.ok(HERO_RUN.log.some((l) => l.includes(`${c.invoices} rows`)), 'the invoice count must appear in the recorded log');
  assert.match(HERO_RUN.source.commit, /^[0-9a-f]{40}$/);
  assert.equal(new Set(COUNTRY_ROWS.map((r) => r.iso3)).size, 24);
  for (const r of COUNTRY_ROWS) assert.equal(r.key, r.iso2.toLowerCase(), `${r.country}: the join key is the lower-case ISO alpha-2 code`);
  const ranked = byPerMillion();
  assert.equal(ranked[0].country, 'Ireland');
  assert.equal(rankOf('USA'), 17);
  assert.ok(Math.abs(perMillion(ranked[0]) - 8.318) < 0.001);
});

test('strings: every country in the fixture has a Russian name, and English keeps the source spelling', async () => {
  const { COUNTRY_ROWS } = await import('../src/demo/hero-demo.ts');
  const { countryName } = await import('../src/strings.ts');
  for (const r of COUNTRY_ROWS) {
    assert.match(countryName('ru', r), /[А-Яа-яЁё]/, `no Russian name for ${r.country}`);
    assert.equal(countryName('en', r), r.country);
  }
});

test('the composer imports nothing site-specific (it must stay reusable on datatug.io)', () => {
  for (const f of [['src', 'components', 'AskComposer.astro'], ['src', 'scripts', 'ask-composer.ts'], ['src', 'ask.ts']]) {
    const src = read(...f);
    for (const m of src.matchAll(/from '([^']+)'|import '([^']+)'/g)) {
      const spec = m[1] ?? m[2];
      assert.ok(spec.startsWith('./') || spec.startsWith('../'), `${f.at(-1)} imports ${spec}`);
      assert.doesNotMatch(spec, /apps\//);
    }
  }
});

test('honest statuses for what the page prototypes', async () => {
  const { FEATURES } = await import('../src/features.ts');
  assert.equal(FEATURES['investigation-trace'].status, 'in-development');
  assert.equal(FEATURES['anonymous-web-demo'].status, 'in-development');
  assert.equal(FEATURES['browser-cross-source'].status, 'in-development');
  assert.equal(FEATURES['jev-decisions'].status, 'planned');
  assert.equal(FEATURES['meaninggraph-integration'].status, 'planned');
});
