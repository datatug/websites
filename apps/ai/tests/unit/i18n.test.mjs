import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { DIFFERS, CHANNELS, MODELS, HOMES, SAFETY, JOURNEY } from '../../src/data/structure.ts';
import { buildDemoUrl, resolveAppUrl } from '../../src/lib/handoff.ts';
import { fmt } from '../../src/lib/format.ts';
import { SCENARIO_IDS } from '../../src/mock/scenarios.ts';
import { TRACE } from '../../src/mock/investigation.ts';
import { COUNTRY_ROWS, perMillion, byPerMillion } from '../../src/mock/results.ts';
import { FEATURES } from '@datatug/site-kit/features';

/** Flatten to "path -> value" for leaves; arrays index by position. */
function leaves(node, path = '', out = new Map()) {
  if (typeof node === 'string' || typeof node === 'number') out.set(path, node);
  else if (Array.isArray(node)) node.forEach((v, i) => leaves(v, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, path ? `${path}.${k}` : k, out);
  return out;
}

test('every locale has exactly the same keys, list lengths and placeholders as English', () => {
  // agText is a free-form map of AG Grid locale overrides: English intentionally uses the grid defaults.
  const strip = (m) => new Map([...m].filter(([k]) => !k.includes('.agText.')));
  const a = strip(leaves(en));
  const b = strip(leaves(ru));
  assert.deepEqual([...b.keys()].sort(), [...a.keys()].sort());
  for (const [k, v] of a) {
    if (typeof v !== 'string') continue;
    const ph = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
    assert.equal(ph(b.get(k)), ph(v), `placeholder mismatch at ${k}`);
    assert.ok(String(b.get(k)).trim().length > 0, `empty ru string at ${k}`);
  }
});

test('Russian copy is real Russian: long prose strings contain Cyrillic', () => {
  const NEUTRAL = /(\.|\[\d\]|\.(id|prompt|sessionName|relation|exampleRelation|inspectorTitle|sub|mapColumns|mapRows|gridHead|rows|licenceFallback|snippetLabel))/;
  let checked = 0;
  for (const [k, v] of leaves(ru)) {
    if (typeof v !== 'string' || v.length < 40 || /^[\w.\-→ ·/,"()]+$/.test(v)) continue;
    assert.match(v, /[А-Яа-яЁё]/, `ru string at ${k} is not Russian: ${v}`);
    checked++;
  }
  assert.ok(checked > 80, `only ${checked} prose strings checked`);
});

test('every scenario has a question, label and description in every locale', () => {
  for (const d of [en, ru]) for (const id of SCENARIO_IDS) assert.ok(d.scenarios[id].q && d.scenarios[id].label && d.scenarios[id].shows);
  assert.deepEqual(Object.keys(en.scenarios), [...SCENARIO_IDS]);
});

test('page skeleton ids are all named in the dictionaries (locales cannot reorder or drop items)', () => {
  for (const d of [en, ru]) {
    for (const x of DIFFERS) assert.ok(d.investigate.differs[x.id], x.id);
    for (const x of CHANNELS) assert.ok(d.interfaces.channels[x.id], x.id);
    for (const x of MODELS) assert.ok(d.interfaces.models[x.id], x.id);
    for (const x of HOMES) assert.ok(d.data.homes[x.id], x.id);
    for (const x of JOURNEY) assert.ok(d.start.journey[x.id], x.id);
    for (const f of SAFETY) assert.ok(d.safety.items[f], f);
    for (const s of TRACE) assert.ok(d.trace.steps[s.id].title, s.id);
  }
});

test('every feature referenced by the page skeleton exists in the shared status registry', () => {
  const ids = [...DIFFERS.map((d) => d.feature), ...CHANNELS.flatMap((c) => c.features), ...MODELS.flatMap((m) => m.features), ...HOMES.map((h) => h.feature), ...SAFETY, ...JOURNEY.map((j) => j.feature).filter(Boolean), ...TRACE.map((t) => t.feature).filter(Boolean)];
  for (const id of ids) assert.ok(id in FEATURES, `unknown feature ${id}`);
});

test('hand-off URL: exact shape, encoded question, trailing slashes tolerated', () => {
  assert.equal(
    buildDemoUrl('https://datatug.app', 'countries-music-per-capita', 'Which countries buy the most music relative to their population?'),
    'https://datatug.app/demo?scenario=countries-music-per-capita&q=Which%20countries%20buy%20the%20most%20music%20relative%20to%20their%20population%3F',
  );
  assert.equal(buildDemoUrl('http://localhost:4200/', 'custom', 'a&b=c'), 'http://localhost:4200/demo?scenario=custom&q=a%26b%3Dc');
  assert.equal(resolveAppUrl(undefined), 'https://datatug.app');
  assert.equal(resolveAppUrl('  http://localhost:4200/ '), 'http://localhost:4200');
});

test('fmt fills placeholders and leaves unknown ones visible', () => {
  assert.equal(fmt('{n} of {total}', { n: 1, total: 24 }), '1 of 24');
  assert.equal(fmt('a {x}', {}), 'a {x}');
});

test('the snapshot matches the real demo run: 24 countries, Ireland first, USA 17th', () => {
  assert.equal(COUNTRY_ROWS.length, 24);
  const ranked = byPerMillion();
  assert.equal(ranked[0].country, 'Ireland');
  assert.equal(ranked.findIndex((r) => r.country === 'USA') + 1, 17);
  assert.ok(Math.abs(perMillion(ranked[0]) - 8.318) < 0.001);
  assert.equal(new Set(COUNTRY_ROWS.map((r) => r.iso3)).size, 24);
});

test('the grounded observations are computed from the snapshot, not typed by hand', async () => {
  const { observations } = await import('../../src/mock/observations.ts');
  const [usa, leaders, europe] = observations(COUNTRY_ROWS);
  assert.deepEqual(usa.rows, ['USA']);
  assert.equal(usa.vars.sales, 523.06);
  assert.equal(usa.vars.pm.toFixed(2), '1.53');
  assert.deepEqual(leaders.rows, ['IRL', 'CZE']);
  assert.equal(leaders.vars.a.toFixed(2), '8.32');
  assert.equal(leaders.vars.b.toFixed(2), '8.29');
  assert.equal(europe.rows.length, 10);
  assert.equal(europe.vars.n, 9, 'nine of the top ten are the small European countries; Canada is the exception');
});
