import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { de } from '../../src/i18n/locales/de.ts';
import { es } from '../../src/i18n/locales/es.ts';
import { fr } from '../../src/i18n/locales/fr.ts';
import { it } from '../../src/i18n/locales/it.ts';
import { pl } from '../../src/i18n/locales/pl.ts';
import { ptBr } from '../../src/i18n/locales/pt-br.ts';
import { tr } from '../../src/i18n/locales/tr.ts';
import { uk } from '../../src/i18n/locales/uk.ts';
import { ja } from '../../src/i18n/locales/ja.ts';
import { zhCn } from '../../src/i18n/locales/zh-cn.ts';
import { zhTw } from '../../src/i18n/locales/zh-tw.ts';
import { ko } from '../../src/i18n/locales/ko.ts';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';
import { fmt, placeholdersOf, pluralCategories, pluralFormsOf } from '../../src/lib/format.ts';
import { ru as kitRu } from '@datatug/site-kit/strings';
import { readFileSync } from 'node:fs';

const DICTS = {
  en,
  ru,
  de,
  es,
  fr,
  it,
  pl,
  'pt-br': ptBr,
  tr,
  uk,
  ja,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
  ko,
};

/** Flatten to "path -> value" for leaves; arrays index by position. */
function leaves(node, path = '', out = new Map()) {
  if (typeof node === 'string' || typeof node === 'number') out.set(path, node);
  else if (Array.isArray(node)) node.forEach((v, i) => leaves(v, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, path ? `${path}.${k}` : k, out);
  return out;
}
const placeholders = (s) => placeholdersOf(String(s)).join(',');

test('there is a dictionary for every configured locale, and English is the default', () => {
  assert.deepEqual(Object.keys(DICTS).sort(), [...LOCALES].sort());
  assert.equal(DEFAULT_LOCALE, 'en');
  const files = readdirSync(fileURLToPath(new URL('../../src/i18n/locales/', import.meta.url))).filter((f) => f.endsWith('.ts')).map((f) => f.replace(/\.ts$/, ''));
  assert.deepEqual(files.sort(), [...LOCALES].sort(), 'a dictionary file for a locale that is not listed (or the other way round)');
});

test('every locale has exactly the same keys, list lengths and placeholders as English', () => {
  const a = leaves(en);
  for (const [code, bDict] of Object.entries(DICTS)) {
    if (code === 'en') continue;
    const b = leaves(bDict);
    assert.deepEqual([...b.keys()].sort(), [...a.keys()].sort(), `key mismatch in ${code}`);
    for (const [k, v] of a) {
      // a pattern for the kit, in each language's own order: «{price}{month} {usage}» leaves out the English `{base}` on purpose
      if (!k.endsWith('.businessFormat')) assert.equal(placeholders(b.get(k)), placeholders(v), `placeholder mismatch at ${code}.${k}`);
      assert.ok(String(b.get(k)).trim().length > 0, `empty ${code} string at ${k}`);
      assert.ok(String(v).trim().length > 0, `empty en string at ${k}`);
    }
  }
});

/**
 * Product names, commands, the licence and symbols are the same in every language. A string is "neutral" when every word in it
 * is one of these (so a Russian sentence that merely mentions DataTug is NOT neutral and must be Russian).
 */
const NEUTRAL_WORDS = new Set(['DataTug', 'DataTug.ai', 'DALgo', 'GitHub', 'API', 'TugQL', 'CLI', 'SQLite', 'Chinook', 'HTTP', 'REST', 'CSV', 'Customer', 'Country', 'EN']);
const isNeutral = (v) => v.split(/[^A-Za-z0-9.\-]+/).filter((w) => /[A-Za-z]/.test(w)).every((w) => NEUTRAL_WORDS.has(w));

test('Russian copy is Russian: every prose string contains Cyrillic', () => {
  let russian = 0;
  for (const [k, v] of leaves(ru)) {
    if (typeof v !== 'string') continue;
    if (k.endsWith('.priceFormat') || k.endsWith('.businessFormat')) continue; // patterns for the kit (`{amount} {currency}`), not prose
    // English-only home promo. The section is not rendered outside /en/; the keys stay so Dict matches.
    if (k.startsWith('home.painPoints')) continue;
    if (/[А-Яа-яЁё]/.test(v)) russian++;
    else assert.ok(isNeutral(v), `ru string at ${k} is not Russian: ${v}`);
  }
  assert.ok(russian > 100, `only ${russian} Russian strings found`);
});

test('Russian wording: one word for "investigation" («исследование», never «расследование»), as on datatug.ai; skills are «навыки»', () => {
  const all = [...leaves(ru).values()].filter((v) => typeof v === 'string').join('\n');
  assert.doesNotMatch(all, /расследовани/i, 'use «исследование», not «расследование»');
  assert.match(all, /навык/, 'the skills of Claude Code are «навыки», the word the skills page of datatug.ai uses');
  assert.match(all, /ИИ/, 'AI is «ИИ» in prose');
  assert.doesNotMatch(all, /\bAI\b/, 'AI is «ИИ» in Russian prose, never «AI»');
});

test('English keeps the founder\'s checklist and buttons; the hero names the search phrase (2026-10-28)', () => {
  const h = en.home;
  assert.deepEqual(h.hero.title, ['Query multiple', 'databases', 'at once.']);
  assert.match(h.hero.intro, /data exploration tool/);
  assert.match(h.hero.intro, /SQL \(Structured Query Language\)/);
  assert.match(h.hero.intro, /CLI \(command-line interface\)/);
  assert.doesNotMatch(h.hero.intro, /from any source/);
  assert.deepEqual(h.hero.benefits, ['Connect to anything', 'Join data in seconds', 'AI-powered insights', 'Cloud or self-host']);
  assert.equal(h.hero.tryDemo, 'Explore the demo project');
  assert.equal(h.hero.openApp, 'Open DataTug');
  // founder, 2026-10-28: the hero's second button names the Web UI, with the CLI link under it
  assert.equal(h.hero.openWebUi, 'Open DataTug Web UI');
  // founder, 2026-10-28: the hero's second line
  assert.equal(h.hero.subtitle, 'Auto-join in 1 click — by meaning, no ON clause.');
  assert.equal(h.hero.vision, 'Build up your meaning graph with AI.');
  assert.equal(h.hero.installCli, 'or install the CLI');
  // free is a usage tier, not a trial
  assert.deepEqual(h.hero.fine, ['No sign-up for the demo', 'Free for personal and public projects']);
  assert.deepEqual(h.hero.illustrationNote, 'Product illustration');
  assert.equal(h.ask.title, 'Ask it in plain words.');
  assert.deepEqual(h.features.map((f) => f.title), ['Connect', 'Explore', 'Query', 'Analyse', 'AI Chat', 'Share']);
  assert.equal(h.incidentius.title, 'Incidents surface the truth. Preserve it.');
  assert.deepEqual(h.incidentius.rows.map((r) => r.state), ['Live', 'In development', 'Planned']);
  assert.deepEqual([h.sources.title, h.sources.worksToday, h.sources.comingSoon, h.sources.details], ['Connect the data sources you already use', 'Works today', 'Coming soon', 'See what each source supports']);
  assert.equal(h.proof.sources.label, 'Source types the CLI reads today');
  assert.deepEqual(en.home.window.sources.files, 'CSV / Files');
});

test('the Russian headline says the same three things in the same order', () => {
  assert.deepEqual(ru.home.hero.title, ['Запрос к разным', 'базам данных', 'сразу.']);
  assert.equal(ru.home.hero.benefits.length, en.home.hero.benefits.length);
});

test('plurals: every locale\'s forms cover what its language needs, and the pictured counts agree with their nouns', () => {
  const plural = [...leaves(ru)].filter(([, v]) => typeof v === 'string' && pluralFormsOf(v).length);
  assert.ok(plural.length >= 3, 'row counts of the pictured data');
  for (const [locale, dict] of Object.entries(DICTS)) {
    for (const [k, v] of leaves(dict)) {
      if (typeof v !== 'string') continue;
      for (const forms of pluralFormsOf(v)) for (const cat of pluralCategories(locale)) assert.ok(forms.includes(cat), `${locale} ${k}: no "${cat}" form`);
    }
  }
  const rows = (d, n) => fmt(d.home.explore.rows, { n, shown: String(n) }, d === en ? 'en' : 'ru');
  assert.deepEqual([21, 25, 214, 412, 3503].map((n) => rows(ru, n)), ['21 строка', '25 строк', '214 строк', '412 строк', '3503 строки']);
  assert.deepEqual([1, 21, 214].map((n) => rows(en, n)), ['1 row', '21 rows', '214 rows']);
  assert.equal(fmt(en.home.window.foot, { n: 10, s: '0.42' }, 'en'), '10 rows in 0.42s');
  assert.equal(fmt(ru.home.window.foot, { n: 10, s: '0,42' }, 'ru'), '10 строк за 0,42 с');
  assert.equal(fmt(en.home.builder.output.foot, { n: 100, s: '0.42' }, 'en'), '100 rows (0.42s)');
});

test('no markup and no address in a dictionary: components carry the markup, links.ts the destinations', () => {
  for (const [name, d] of Object.entries(DICTS)) {
    for (const [k, v] of leaves(d)) {
      if (typeof v !== 'string') continue;
      assert.doesNotMatch(v, /<[a-z/!]|&[a-z#0-9]+;/i, `${name} ${k}: markup in a dictionary string: ${v}`);
      assert.doesNotMatch(v, /https?:\/\/|(^|\s)\/[a-z]/i, `${name} ${k}: an address in a dictionary string: ${v}`);
    }
  }
});

test('every country the pictured tables name has a Russian name in the kit (they are labels, so they follow the page\'s language)', () => {
  for (const iso3 of ['USA', 'CAN', 'BRA', 'DEU', 'FRA', 'NLD']) assert.ok(kitRu.countries[iso3], iso3);
});

test('the English pricing words are the kit\'s own (so passing them changes nothing on the English page), and the Russian ones differ from the kit\'s where the review faulted them', () => {
  const kit = readFileSync(fileURLToPath(new URL('../../../../packages/site-kit/src/components/PricingSummary.astro', import.meta.url)), 'utf8');
  for (const key of ['title', 'body', 'month']) assert.ok(kit.includes(`${key}: '${en.home.pricing[key]}'`), `the kit's English ${key} is no longer "${en.home.pricing[key]}": change the English dictionary with it`);
  assert.equal(en.home.pricing.priceFormat, '{currency}{amount}');
  assert.match(ru.home.pricing.body, /ИИ-провайдера/);
  assert.match(ru.home.pricing.body, /управляемый ИИ/);
  assert.doesNotMatch(Object.values(ru.home.pricing).join(' '), /\bAI\b/);
  // the English order is the kit's default (the kit's own words fill it), so the English page is unchanged
  assert.ok(kit.includes(`businessFormat = '${en.home.pricing.businessFormat}'`), 'the English Business format is the kit\'s default');
});

test('the Russian pricing speaks of «тарифы» everywhere (title and body), and the Business chip reads «199 €/мес. + использование», without the kit\'s «база»', () => {
  const { title, body, businessFormat, month, priceFormat } = ru.home.pricing;
  assert.match(title, /Облачные тарифы/);
  assert.match(body, /облачные тарифы/);
  assert.doesNotMatch(`${title} ${body}`, /план/i, 'one word for one thing: тарифы, never планы');
  assert.equal(businessFormat, '{price}{month} {usage}');
  assert.doesNotMatch(businessFormat, /\{base\}/);
  // what the kit makes of it (its Russian «+ использование», the page's month and price format)
  const chip = businessFormat.replace('{price}', priceFormat.replace('{amount}', '199').replace('{currency}', '€')).replace('{month}', month).replace('{usage}', '+ использование');
  assert.equal(chip, '199 €/мес. + использование');
});
