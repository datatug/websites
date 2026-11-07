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

test('kitStrings keeps a translated list a list (not merged key by key into an object)', async () => {
  const { kitStrings } = await import('../src/strings.ts');
  assert.ok(Array.isArray(kitStrings('de').perimeter.points) && kitStrings('de').perimeter.points[0].startsWith('Sehen'));
});

test('reconcile: every kit locale has the section in its own words, with the matrix\'s three rows, the four points and the {name} slot; the registry says in development', async () => {
  const { kitStrings } = await import('../src/strings.ts');
  const { FEATURES } = await import('../src/features.ts');
  assert.equal(FEATURES.reconcile.status, 'in-development');
  const en = kitStrings('en').reconcile;
  for (const locale of ['en', 'ru', 'es', 'de', 'fr', 'it', 'pl', 'pt-br', 'tr', 'uk', 'ja', 'zh-cn', 'zh-tw', 'ko']) {
    const r = kitStrings(locale).reconcile;
    assert.equal(r.id, 'multi-tenant', locale);
    assert.ok(Array.isArray(r.rows) && r.rows.length === 3, `${locale}: three rows`);
    assert.ok(Array.isArray(r.points) && r.points.length === 4, `${locale}: four points`);
    assert.ok(r.instance.includes('{name}'), `${locale}: the factory name slot`);
    assert.ok(r.points[2].includes('DataTug Perimeter'), `${locale}: the Perimeter point names Perimeter`);
    if (locale !== 'en') assert.notEqual(r.lede, en.lede, `${locale}: translated`);
  }
});

test('reconcile: the grid\'s single unexpected cell is the Countries row of factory C, which is what the finding line says', async () => {
  const { readFile } = await import('node:fs/promises');
  const src = await readFile(new URL('../src/components/ReconcileSection.astro', import.meta.url), 'utf8');
  const block = src.match(/const MATRIX: Cell\[\]\[\] = \[([\s\S]*?)\n\];/)[1];
  const grid = [...block.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].split(',').map((c) => c.trim().replace(/'/g, '')));
  const factories = src.match(/const FACTORIES = \[([^\]]+)\]/)[1].split(',').map((c) => c.trim().replace(/'/g, ''));
  const hits = [];
  grid.forEach((row, i) => row.forEach((cell, j) => { if (cell === 'unexpected') hits.push([i, factories[j]]); }));
  assert.deepEqual(hits, [[0, 'C']], 'only Countries (row 0), factory C is an unexpected difference');
  const { kitStrings } = await import('../src/strings.ts');
  assert.equal(kitStrings('en').reconcile.rows[0].name, 'Countries');
  assert.match(kitStrings('en').reconcile.finding, /Factory C stands apart: its countries list/);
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
  // an explicit "false" or "0" is the fallback, an explicit anything else the live demo, and a host that sets
  // nothing gets the HONEST fallback unless it says otherwise (datatug.ai says so: it is designed for the demo)
  for (const on of [true, 'true', '1', 'yes']) assert.equal(resolveDemoLive(on), true, `"${on}" selects the live demo`);
  for (const off of ['false', '0', false]) assert.equal(resolveDemoLive(off), false);
  for (const unset of [undefined, '', '  ']) {
    assert.equal(resolveDemoLive(unset), false, `unset (${JSON.stringify(unset)}) must not advertise a demo`);
    assert.equal(resolveDemoLive(unset, true), true);
    assert.equal(resolveDemoLive(unset, false), false);
  }
  assert.equal(resolveDemoLive('false', true), false, 'an explicit off beats the host default');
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

test('ask: PUBLIC_DEMO_PROJECT_LIVE is an opt-in flag: only "true" or "1" turn it on', async () => {
  const { resolveProjectLive } = await import('../src/ask.ts');
  for (const on of [true, 'true', '1']) assert.equal(resolveProjectLive(on), true, `"${on}" selects the project hand-off`);
  for (const off of [undefined, '', '  ', 'false', '0', 'yes', 'TRUE', false]) assert.equal(resolveProjectLive(off), false, `${JSON.stringify(off)} must leave today's /demo hand-off`);
});

test('ask: the project address has the exact shape: …/datatug-demo-project/demo-project-1/start-chat#msg=…&lang=…, the question after #, no scenario', async () => {
  const { buildAskUrl, projectAskTarget, DEMO_PROJECT, DEMO_PROJECT_START_CHAT_PATH } = await import('../src/ask.ts');
  assert.equal(DEMO_PROJECT, 'github.com/datatug/datatug-demo-project/demo-project-1');
  assert.equal(DEMO_PROJECT_START_CHAT_PATH, '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat');
  const q = 'Which countries buy the most music relative to their population?';
  // URLSearchParams writes a space as `+`; the app reads the fragment with URLSearchParams, so both spellings mean a space
  assert.equal(buildAskUrl('https://datatug.app', q, 'en'), 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=Which+countries+buy+the+most+music+relative+to+their+population%3F&lang=en');
  // trimmed, encoded, and the trailing slash of the app URL does not double
  assert.equal(buildAskUrl('http://localhost:4200/', ' a&b=c ', 'ru'), 'http://localhost:4200/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=a%26b%3Dc&lang=ru');
  assert.equal(buildAskUrl('https://datatug.app', 'x'), 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=x');
  // the question never reaches the query string, and the old chat address is gone
  for (const l of ['en', undefined]) {
    const href = buildAskUrl('https://datatug.app', q, l);
    assert.equal(new URL(href).search, '', 'nothing in the query: the server never sees the question');
    assert.doesNotMatch(href, /\/chat\?|\?msg=/);
  }
  // Cyrillic is percent-encoded as UTF-8
  const ru = 'Какие страны покупают больше всего музыки?';
  const url = new URL(buildAskUrl('https://datatug.app', ru, 'ru'));
  assert.match(url.hash, /^#msg=%D0%9A%D0%B0/);
  assert.deepEqual([...new URLSearchParams(url.hash.slice(1)).keys()], ['msg', 'lang']);
  // an empty question is refused, exactly like the /demo branch
  assert.deepEqual(projectAskTarget({ appUrl: 'https://datatug.app', question: '   ' }), { href: null, external: true });
  assert.deepEqual(projectAskTarget({ appUrl: 'https://datatug.app', question: 'Who likes jazz?', locale: 'ru' }), {
    href: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=Who+likes+jazz%3F&lang=ru',
    external: true,
  });
});

test('ask: the fragment round-trips through URLSearchParams, the way the app reads it (Cyrillic, & # + % = ? emoji, newline, the longest question)', async () => {
  const { buildAskUrl, MAX_QUESTION } = await import('../src/ask.ts');
  const cases = [
    'Какие жанры лучше всего продаются в Канаде & Бразилии?',
    'a&b=c',
    'C# vs F# #1 seller',
    '1+1 is 2 and 100% of a+b',
    'already%20encoded %26 %2B %23 %',
    'what about ?msg=x&lang=zz as text',
    'emoji 🎵🎷 and 日本語 and é',
    'two\nlines',
    "quotes 'single' \"double\" <tag> ~tilde* (paren)",
    'ж'.repeat(MAX_QUESTION),
    'x'.repeat(MAX_QUESTION),
  ];
  for (const q of cases) {
    for (const lang of ['en', 'ru']) {
      const href = buildAskUrl('https://datatug.app', q, lang);
      const u = new URL(href);
      assert.equal(u.search, '', `${q.slice(0, 20)}: nothing in the query`);
      assert.equal(u.pathname, '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat');
      // exactly one `#`: every `#` of the text is encoded, so the browser's fragment is the whole payload
      assert.equal(href.split('#').length, 2, `${q.slice(0, 20)}: one #`);
      const p = new URLSearchParams(u.hash.slice(1));
      assert.deepEqual([...p.keys()], ['msg', 'lang']);
      assert.equal(p.get('msg'), q.trim(), q.slice(0, 20));
      assert.equal(p.get('lang'), lang);
    }
  }
});

test('ask: handoffTarget is askTarget exactly while the project flag is off, and the start-chat page when it is on', async () => {
  const { askTarget, handoffTarget } = await import('../src/ask.ts');
  const base = { appUrl: 'https://datatug.app', scenario: 'jazz-artists', question: 'Who likes jazz?', locale: 'ru', previewHref: '#trace' };
  const demo = { href: 'https://datatug.app/demo?scenario=jazz-artists&q=Who%20likes%20jazz%3F&lang=ru', external: true };
  const project = { href: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=Who+likes+jazz%3F&lang=ru', external: true };
  // flag off (absent, undefined or false): byte-for-byte today's address, in every case askTarget answers
  for (const o of [{ ...base, live: true }, { ...base, live: true, projectLive: undefined }, { ...base, live: true, projectLive: false }]) {
    assert.deepEqual(handoffTarget(o), demo);
    assert.deepEqual(handoffTarget(o), askTarget(o));
  }
  assert.deepEqual(handoffTarget({ ...base, live: true, question: '  ' }), { href: null, external: true });
  // flag on: the project's start-chat page, no scenario anywhere in the address
  assert.deepEqual(handoffTarget({ ...base, live: true, projectLive: true }), project);
  assert.doesNotMatch(handoffTarget({ ...base, live: true, projectLive: true }).href, /scenario|\/demo(?:[?#]|$)/);
  assert.equal(handoffTarget({ ...base, live: true, projectLive: true, scenario: 'custom' }).href, project.href, 'the scenario never reaches the address');
  assert.deepEqual(handoffTarget({ ...base, live: true, projectLive: true, question: '' }), { href: null, external: true });
  // the preview (fallback) build hands nothing off, whatever the project flag says
  for (const projectLive of [false, true]) assert.deepEqual(handoffTarget({ ...base, live: false, projectLive }), { href: '#trace', external: false });
});

test('the composer script folds PUBLIC_DEMO_PROJECT_LIVE at compile time, by the same rule as resolveProjectLive', () => {
  const src = read('src', 'scripts', 'ask-composer.ts');
  assert.match(src, /const PROJECT_BUILD = import\.meta\.env\.PUBLIC_DEMO_PROJECT_LIVE === 'true' \|\| import\.meta\.env\.PUBLIC_DEMO_PROJECT_LIVE === '1';/);
});

test('handoff-markup: extracts only the hand-off tags and the URL template, and ignores renamed minifier variables', async () => {
  const { extractHandoff } = await import('../scripts/handoff-markup.mjs');
  const html = [
    '<p class="x">unrelated <a href="https://example.com">link</a></p>',
    '<form class="dt-ask__form" method="get"\n   action="https://datatug.app/demo" data-ask-form novalidate>',
    '<textarea name="q" data-ask-input>',
    '<input type="hidden" name="lang" value="en">',
    '<script type="module">function e(a,b){return`${a}/demo?scenario=${b}&q=${c}${d}`}</script>',
  ].join('');
  const lines = extractHandoff(html).trim().split('\n');
  assert.deepEqual(lines, [
    'tag: <form class="dt-ask__form" method="get" action="https://datatug.app/demo" data-ask-form novalidate>',
    'tag: <textarea name="q" data-ask-input>',
    'tag: <input type="hidden" name="lang" value="en">',
    'script: `${…}/demo?scenario=${…}&q=${…}${…}`',
  ]);
  assert.equal(extractHandoff(html.replace('${a}', '${zz}')), extractHandoff(html.replace('`${a}/', '`${a}/')));
  assert.notEqual(extractHandoff(html), extractHandoff(html.replace('name="q"', 'name="msg"')), 'a renamed field is a difference');
  assert.notEqual(extractHandoff(html), extractHandoff(html.replace('/demo"', '/project/x/chat"')), 'a changed address is a difference');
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
  assert.deepEqual({ commit: HERO_RUN.source.commit, query: HERO_RUN.source.query }, {
    commit: '0e5b98f86f37f00a3c3be5bbbb515d15620c63c6',
    query: 'demo-project-1/queries/sales/chinook-sales-per-capita.query.dtql',
  }, 'the recorded query path belongs to the captured commit, before the TugQL rename');
  assert.equal(new Set(COUNTRY_ROWS.map((r) => r.iso3)).size, 24);
  for (const r of COUNTRY_ROWS) assert.equal(r.key, r.iso2.toLowerCase(), `${r.country}: the join key is the lower-case ISO alpha-2 code`);
  const ranked = byPerMillion();
  assert.equal(ranked[0].country, 'Ireland');
  assert.equal(rankOf('USA'), 17);
  assert.ok(Math.abs(perMillion(ranked[0]) - 8.318) < 0.001);
});

test('demo fixture: the run time on the page is the recorded measurement, not typed into a dictionary', async () => {
  const { HERO_RUN, RUN_SECONDS } = await import('../src/demo/hero-demo.ts');
  const t = HERO_RUN.timing;
  assert.ok(t.runsSeconds.length >= 5, 'a median needs several runs');
  const sorted = [...t.runsSeconds].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  assert.ok(Math.abs(median - t.medianSeconds) < 0.0005, 'medianSeconds is the median of runsSeconds');
  assert.equal(RUN_SECONDS, t.medianSeconds);
  assert.ok(RUN_SECONDS > 0 && RUN_SECONDS < 5);
  assert.match(t.measuredOn, /^\d{4}-\d{2}-\d{2}$/);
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

test('honest statuses for what the page prototypes (without the live demo)', async () => {
  const { FEATURES, statusOf } = await import('../src/features.ts');
  assert.equal(statusOf('investigation-trace', false), 'in-development');
  assert.equal(statusOf('anonymous-web-demo', false), 'in-development');
  assert.equal(statusOf('browser-cross-source', false), 'in-development');
  for (const id of ['detective-cases', 'reusable-checks']) {
    assert.equal(statusOf(id, false), 'in-development', `${id} fallback`);
    assert.equal(statusOf(id, true), 'in-development', `${id} with live demo`);
    assert.equal('whenDemoLive' in FEATURES[id], false, `${id} has no demo override`);
  }
  assert.equal(FEATURES['jev-decisions'].status, 'planned');
  assert.equal(FEATURES['meaninggraph-integration'].status, 'planned');
});

test('the three ways to use DataTug with AI: statuses checked against the code (review of 2026-10-02)', async () => {
  const { FEATURES, statusOf } = await import('../src/features.ts');
  // The local stdio MCP bridge ships; the MCP web app (UIBubbles) remains planned.
  assert.equal(FEATURES['skills-plugin'].status, 'available');
  assert.equal(FEATURES['mcp-server'].status, 'available');
  assert.equal(FEATURES['mcp-apps-explorer'].status, 'preview');
  for (const live of [false, true]) assert.equal(statusOf('mcp-apps-explorer', live), 'preview');
  assert.equal(FEATURES['uibubbles-runtime'].status, 'planned');
  // DataTug AI chat: `datatug chat`, the browser chat and the terminal-to-web session
  for (const id of ['cli-chat', 'browser-chat-byok', 'session-handoff']) assert.equal(FEATURES[id].status, 'available', id);
  // AI help where you build: the query builder and schema discovery have no AI assistant in the code, so they stay planned in both modes
  for (const id of ['query-builder-ai', 'schema-discovery-ai']) {
    assert.equal(FEATURES[id].status, 'planned', id);
    assert.equal(statusOf(id, true), 'planned', id);
    assert.equal('whenDemoLive' in FEATURES[id], false, id);
  }
});

test('the live demo is ONE switch: it moves the demo and what it delivers, and nothing else', async () => {
  const { FEATURE_IDS, DEMO_FEATURE_IDS, statusOf, featuresWithStatus, STATUSES } = await import('../src/features.ts');
  // what the demo delivers is Available when it is live (founder ruling); the three that depend on it:
  assert.deepEqual([...DEMO_FEATURE_IDS].sort(), ['anonymous-web-demo', 'browser-cross-source', 'investigation-trace']);
  for (const id of DEMO_FEATURE_IDS) {
    assert.equal(statusOf(id, true), 'available', `${id} live`);
    assert.equal(statusOf(id, false), 'in-development', `${id} fallback`);
  }
  // everything else is the same in both builds, so a planned feature cannot be turned into "available" by the demo
  for (const id of FEATURE_IDS.filter((x) => !DEMO_FEATURE_IDS.includes(x))) assert.equal(statusOf(id, true), statusOf(id, false), id);
  // what stays ahead in BOTH modes
  for (const id of ['meaninggraph-integration', 'meaning-learning-loop', 'jev-decisions', 'uibubbles-runtime', 'ovdb-directory', 'incidentius-integration', 'clone-demo', 'readonly-connections', 'approval-gates', 'meaning-masking', 'model-data-controls', 'audit-trail']) {
    for (const live of [true, false]) assert.ok(['planned', 'exploring'].includes(statusOf(id, live)), `${id} (live=${live}) must stay ahead`);
  }
  // code exists but is not generally usable (checked 2026-10-22, datatug-apps@00ac4893): in development in both modes, never moved by the demo
  for (const id of ['public-data', 'project-incidents', 'http-queries']) {
    for (const live of [true, false]) assert.equal(statusOf(id, live), 'in-development', `${id} (live=${live})`);
  }
  assert.equal(statusOf('web-managed-ai', true), 'available');
  assert.equal(statusOf('data-observations', true), 'in-development');
  // the grouped view the status list renders is built from the same function: every feature is in exactly one group
  for (const live of [true, false]) {
    const groups = STATUSES.flatMap((s) => featuresWithStatus(s, live));
    assert.deepEqual([...groups].sort(), [...FEATURE_IDS].sort());
  }
  assert.ok(!featuresWithStatus('in-development', true).includes('anonymous-web-demo'), 'live: the demo is not under "do not plan on it yet"');
  assert.ok(featuresWithStatus('in-development', false).includes('anonymous-web-demo'));
});

test('platform strip: three ways in, with AI chat inside the browser and terminal products and every agent integration status retained', async () => {
  const { PLATFORM_PARTS } = await import('../src/platform.ts');
  const { FEATURES } = await import('../src/features.ts');
  const { en, ru } = await import('../src/strings.ts');
  assert.deepEqual(PLATFORM_PARTS.map((p) => p.id), ['app', 'terminal', 'agent']);
  for (const [name, dict] of [['en', en], ['ru', ru]]) {
    assert.deepEqual(Object.keys(dict.platform.parts).sort(), PLATFORM_PARTS.map((p) => p.id).sort(), `${name}: a string entry per part, no extras`);
    for (const key of ['id', 'title', 'accent', 'lede', 'label', 'statusLabel']) assert.ok(dict.platform[key]?.trim(), `${name}: platform.${key}`);
    for (const part of PLATFORM_PARTS) {
      const t = dict.platform.parts[part.id];
      assert.ok(t.name.trim() && t.line.trim(), `${name}: ${part.id} has a name and a line`);
      // a part with several chips names each of them; one chip needs no name
      assert.equal(t.chips?.length ?? 0, part.features.length > 1 ? part.features.length : 0, `${name}: ${part.id} chip names`);
      for (const f of part.features) assert.ok(f in FEATURES, `${part.id}: unknown feature ${f}`);
    }
  }
  assert.equal(en.platform.id, ru.platform.id, 'the anchor is the same in every language');
});

test('platform strip: no raw placeholder reaches the page, Russian is Russian, and a line never states a status (the registry does)', async () => {
  const { en, ru } = await import('../src/strings.ts');
  const strings = (d) => [d.platform.title, d.platform.accent, d.platform.lede, d.platform.label, d.platform.statusLabel, ...Object.values(d.platform.parts).flatMap((t) => [t.name, t.line, ...(t.chips ?? [])])];
  for (const d of [en, ru]) for (const s of strings(d)) assert.doesNotMatch(s, /\{[^}]*\}|<[a-z/]/i, `raw placeholder or markup in: ${s}`);
  for (const s of [ru.platform.title, ru.platform.accent, ru.platform.lede, ru.platform.label, ru.platform.statusLabel, ...Object.values(ru.platform.parts).flatMap((t) => [t.line, ...(t.chips ?? [])])]) assert.match(s, /[А-Яа-яЁё]/, `ru: ${s}`);
  // a status in a sentence goes stale the day the registry changes; the chip next to it cannot
  const statusWords = /\b(available|planned|preview|coming|soon|next|today|in development)\b|доступн|в планах|в разработке|скоро|сегодня/i;
  for (const d of [en, ru]) for (const t of Object.values(d.platform.parts)) assert.doesNotMatch(t.line, statusWords, `a line states a status: ${t.line}`);
});

test('platform strip: the statuses it shows are the registry\'s, checked against the product repositories (2026-10-03)', async () => {
  const { PLATFORM_PARTS } = await import('../src/platform.ts');
  const { FEATURES, statusOf } = await import('../src/features.ts');
  const expected = { app: ['available', 'available', 'available'], terminal: ['available', 'available', 'available'], agent: ['available', 'available', 'preview'] };
  for (const part of PLATFORM_PARTS) {
    assert.deepEqual(part.features.map((f) => FEATURES[f].status), expected[part.id], part.id);
    // none of the four depends on the live demo, so every build says the same
    for (const f of part.features) assert.equal(statusOf(f, true), statusOf(f, false), f);
  }
});

test('platform strip: where each part links, per site', async () => {
  const { platformHref } = await import('../src/platform.ts');
  const ru = (route) => `/ru${route}`;
  // datatug.io: its own terminal docs, DataTug.ai for the agent integration, and the app's start page
  assert.equal(platformHref('io', 'app'), 'https://datatug.app/home');
  assert.equal(platformHref('io', 'app', { appUrl: 'https://staging.example/' }), 'https://staging.example/home');
  assert.equal(platformHref('io', 'app', { appUrl: 'http://localhost:4200' }), 'http://localhost:4200/home');
  assert.equal(platformHref('io', 'terminal'), '/apps/cli/');
  assert.equal(platformHref('io', 'agent'), 'https://datatug.ai/skills/');
  // datatug.ai: its skills page in the page's language, the terminal page on datatug.io, the first card of "Three ways"
  assert.equal(platformHref('ai', 'app'), 'https://datatug.app/home');
  assert.equal(platformHref('ai', 'app', { appUrl: 'https://staging.example' }), 'https://staging.example/home');
  assert.equal(platformHref('ai', 'terminal'), 'https://datatug.io/apps/cli/');
  assert.equal(platformHref('ai', 'agent'), '/skills/');
  assert.equal(platformHref('ai', 'agent', { localeHref: ru }), '/ru/skills/');
  // datatug.app's landing: the app card opens the app's start page (the domain's root is the landing itself); everything else is another site
  assert.equal(platformHref('app', 'app'), 'https://datatug.app/home');
  assert.equal(platformHref('app', 'app', { appUrl: 'https://staging.example/' }), 'https://datatug.app/home', 'a build\'s app override does not move the start page');
  assert.equal(platformHref('app', 'terminal'), 'https://datatug.io/apps/cli/');
  assert.equal(platformHref('app', 'agent'), 'https://datatug.ai/skills/');
});

test('platform strip: every site links every part, and a site that is on datatug.app links nothing by a path the app would answer itself', async () => {
  const { PLATFORM_LINKS, PLATFORM_PARTS, platformHref, platformWholeHref } = await import('../src/platform.ts');
  assert.deepEqual(Object.keys(PLATFORM_LINKS).sort(), ['ai', 'app', 'io']);
  for (const site of Object.keys(PLATFORM_LINKS)) assert.deepEqual(Object.keys(PLATFORM_LINKS[site]).sort(), PLATFORM_PARTS.map((p) => p.id).sort(), site);
  // on datatug.app any other path is the app, which answers 200 for everything: a root-relative link would never show as broken
  for (const p of PLATFORM_PARTS) assert.match(platformHref('app', p.id), /^https:\/\//, `app/${p.id}`);
  assert.equal(platformWholeHref('app'), undefined, 'the "whole platform" line is datatug.ai\'s alone');
});

test('the app\'s addresses: sign-in and the start page are one constant each, next to the domain they belong to', async () => {
  const { APP_SIGN_IN_URL, APP_HOME_URL, DOORS } = await import('../src/ecosystem.ts');
  assert.equal(APP_SIGN_IN_URL, 'https://datatug.app/login');
  assert.equal(APP_HOME_URL, 'https://datatug.app/home');
  assert.ok(APP_SIGN_IN_URL.startsWith(DOORS.app) && APP_HOME_URL.startsWith(DOORS.app));
});

test('the app\'s addresses on a build\'s own origin: the same two pages, whatever the trailing slash', async () => {
  const { APP_SIGN_IN_URL, APP_HOME_URL, appHomeUrl, appSignInUrl } = await import('../src/ecosystem.ts');
  assert.equal(appHomeUrl(), APP_HOME_URL);
  assert.equal(appSignInUrl(), APP_SIGN_IN_URL);
  assert.equal(appHomeUrl('http://localhost:4200'), 'http://localhost:4200/home');
  assert.equal(appHomeUrl('https://staging.example///'), 'https://staging.example/home');
  assert.equal(appSignInUrl('http://localhost:4200/'), 'http://localhost:4200/login');
});

test('the header\'s App door opens the start page on the build\'s app origin; the footer keeps naming the site by its origin', () => {
  assert.match(read('src', 'components', 'SiteHeader.astro'), /label: s\.doors\.app, href: appHomeUrl\(appUrl\) \}/);
  assert.match(read('src', 'components', 'SiteFooter.astro'), /<li><a href=\{appUrl\}>datatug\.app<\/a><\/li>/);
});

test('platform strip: the component states no status and no copy of its own; it reads the registry and the kit strings', () => {
  const src = read('src', 'components', 'PlatformStrip.astro');
  assert.match(src, /<StatusPill feature=\{f\} demoLive=\{demoLive\}/);
  assert.match(src, /kitStrings\(/);
  assert.doesNotMatch(src, /status="(available|planned|preview)"|>(Available|Planned|Preview)</);
});

test('platform strip: the intro\'s "whole platform" line names datatug.io in both locales, and only datatug.ai shows it', async () => {
  const { platformWholeHref } = await import('../src/platform.ts');
  const { en, ru } = await import('../src/strings.ts');
  assert.deepEqual(en.platform.whole, { label: 'The whole platform:', link: 'datatug.io' });
  assert.deepEqual(ru.platform.whole, { label: 'Вся платформа:', link: 'datatug.io' });
  assert.match(ru.platform.whole.label, /[А-Яа-яЁё]/, 'ru: the label is Russian; the address is the same in every language');
  // an explicit address, never a placeholder or markup
  for (const d of [en, ru]) for (const s of [d.platform.whole.label, d.platform.whole.link]) assert.doesNotMatch(s, /\{[^}]*\}|<[a-z/]/i, s);
  // datatug.ai links to datatug.io; datatug.io would be a self-link, so it gets none
  assert.equal(platformWholeHref('ai'), 'https://datatug.io/');
  assert.equal(platformWholeHref('io'), undefined);
  // the component renders the line from that helper only: no address and no wording of its own
  const src = read('src', 'components', 'PlatformStrip.astro');
  assert.match(src, /platformWholeHref\(site\)/);
  assert.match(src, /\{wholeHref && \(/);
  assert.match(src, /p\.whole\.label/);
  assert.match(src, /p\.whole\.link/);
  assert.doesNotMatch(src, /https:\/\/datatug\.io/, 'the address is DOORS.io in platform.ts, not typed in the component');
});

test('optional words and addresses: a host can word the Ask note and the pricing summary and address the platform strip\'s cards; with none passed the kit says what it always said', () => {
  const ask = read('src', 'components', 'AskComposer.astro');
  assert.match(ask, /previewNote\?: string;/);
  assert.match(ask, /\{!live && <p class="dt-ask__note" id=\{`\$\{id\}-note`\} data-ask-note>\{previewNote \?\? mode\.note\}<\/p>\}/, 'the note is the host\'s when it passes one, else the kit\'s string');
  assert.doesNotMatch(ask, /previewNote[^\n]*=\s*['"]/, 'no default of its own: the kit\'s strings are the default');
  const pricing = read('src', 'components', 'PricingSummary.astro');
  assert.match(pricing, /priceFormat = '\{currency\}\{amount\}'/, 'default: the currency sign first, as datatug.io and datatug.ai write it');
  assert.match(pricing, /const copy = \{ \.\.\.defaults, \.\.\.copyOverride \};/);
  assert.doesNotMatch(pricing, /copy: copyOverride = /, 'no default override');
  const strip = read('src', 'components', 'PlatformStrip.astro');
  assert.match(strip, /href=\{hrefs\?\.\[part\.id\] \?\? platformHref\(site, part\.id, \{ appUrl, localeHref \}\)\}/);
});

test('pricing summary: the app and pricing links default to the app\'s start page and the pricing page on datatug.app, the install link to datatug.io\'s, and a site can point them elsewhere', () => {
  const src = read('src', 'components', 'PricingSummary.astro');
  assert.match(src, /appHref = APP_HOME_URL/);
  assert.doesNotMatch(src, /https:\/\/datatug\.app/, 'the app\'s address is the kit\'s constant, not typed here');
  assert.match(src, /pricingHref = PRICING_URL/);
  assert.doesNotMatch(src, /datatug\.io\/pricing/, 'the pricing page\'s address is the kit\'s constant PRICING_URL, not typed here');
  assert.match(src, /installHref = 'https:\/\/datatug\.io\/install\/'/);
  assert.match(src, /actionsLabel = 'Pricing actions'/);
  assert.match(src, /<nav aria-label=\{actionsLabel\}>/);
  assert.match(src, /<a href=\{appHref\}>/);
  assert.match(src, /class="dt-price-summary__cta" href=\{pricingHref\} hreflang=\{pricingHreflang\}>/);
  assert.match(src, /Astro\.slots\.render\('pricing-mark'\)/, 'a host marks the link (the landing\'s Russian page: the pricing page is English only)');
  assert.match(src, /\{mark \? <span class="dt-price-summary__cta-label">\{copy\.action\}<Fragment set:html=\{mark\} \/><\/span> : copy\.action\}/, 'and without a mark the link\'s content is the words alone, as before');
});
