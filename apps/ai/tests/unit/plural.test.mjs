/**
 * Plural agreement. Every count next to a noun is chosen with Intl.PluralRules,
 * so the numbers of the recorded demo run (or any other) cannot produce a wrong
 * word. The Russian rule is re-implemented here, independently, and compared
 * over a range of numbers.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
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
import { fmt, placeholdersOf, pluralCategories, pluralFormsOf } from '../../src/lib/format.ts';
import { kitStrings } from '@datatug/site-kit/strings';
import { HERO_RUN } from '@datatug/site-kit/demo';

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

function strings(node, path = '', out = []) {
  if (typeof node === 'string') out.push([path, node]);
  else if (Array.isArray(node)) node.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) strings(v, path ? `${path}.${k}` : k, out);
  return out;
}

/** The Russian rule for the noun after a whole number: "one", "few" or "many" (by the last digits). */
const ruForm = (n) => {
  const t = n % 100;
  const u = n % 10;
  if (u === 1 && t !== 11) return 'one';
  if (u >= 2 && u <= 4 && !(t >= 12 && t <= 14)) return 'few';
  return 'many';
};
const RU_COUNTRY = { one: 'страна', few: 'страны', many: 'стран' };

test('Intl.PluralRules and the independent Russian rule agree for 0 to 1100', () => {
  const pr = new Intl.PluralRules('ru');
  for (let n = 0; n <= 1100; n++) assert.equal(pr.select(n), ruForm(n), String(n));
  assert.equal(pr.select(1.5), 'other', 'fractions take the "other" form');
});

test('fmt picks the right Russian form for every number from 0 to 1100 (stats label, facts, rowCount)', () => {
  for (let n = 0; n <= 1100; n++) {
    assert.equal(fmt(ru.hero.stats.countries, { n }, 'ru'), RU_COUNTRY[ruForm(n)], `${n} стран`);
    assert.equal(fmt(ru.trace.real.facts.tokens, { n }, 'ru'), { one: 'токен ИИ', few: 'токена ИИ', many: 'токенов ИИ' }[ruForm(n)], `${n} токенов`);
    // after "из N" the noun is in the genitive: "из 21 страны", "из 22 стран", "из 25 стран"
    assert.equal(fmt(ru.result.rowCount, { n: 1, total: n }, 'ru'), `1 из ${n} ${ruForm(n) === 'one' ? 'страны' : 'стран'}`, `rowCount ${n}`);
    // the verb follows the number: "21 совпадает", "22 совпадают"
    assert.equal(fmt(ru.trace.real.facts.exact, { n }, 'ru'), ruForm(n) === 'one' ? 'совпадает с названием по ISO' : 'совпадают с названием по ISO', `${n} совпадают`);
  }
});

test('English: one and other, for 0 to 1100', () => {
  for (let n = 0; n <= 1100; n++) {
    assert.equal(fmt(en.hero.stats.countries, { n }, 'en'), n === 1 ? 'country' : 'countries');
    assert.equal(fmt(en.trace.real.facts.exact, { n }, 'en'), n === 1 ? 'equals the ISO name' : 'equal the ISO name');
    assert.equal(fmt(en.result.chart.showing, { n: 1, total: n }, 'en'), `Showing the top 1 of ${n} ${n === 1 ? 'row' : 'rows'} in the current order`);
  }
});

test('the numbers of the recorded run read correctly in both languages (the former "24 стран", "24 названий", "21 совпадают")', () => {
  const c = HERO_RUN.counts;
  assert.equal(`${c.resultRows} ${fmt(ru.hero.stats.countries, { n: c.resultRows }, 'ru')}`, '24 страны');
  assert.equal(`${c.aliases} ${fmt(ru.trace.real.facts.aliases, { n: c.aliases }, 'ru')}`, '24 названия стран в таблице псевдонимов');
  assert.equal(`${c.aliasesExact} ${fmt(ru.trace.real.facts.exact, { n: c.aliasesExact }, 'ru')}`, '21 совпадает с названием по ISO');
  assert.equal(`${c.aliasesManual} ${fmt(ru.trace.real.facts.manual, { n: c.aliasesManual }, 'ru')}`, '3 сопоставлены вручную');
  assert.equal(`${c.invoices} ${fmt(ru.trace.real.facts.invoices, { n: c.invoices }, 'ru')}`, '412 счетов Chinook прочитано');
  assert.equal(`${c.populationRecords} ${fmt(ru.trace.real.facts.population, { n: c.populationRecords }, 'ru')}`, '216 записей Всемирного банка о населении в снимке');
  assert.equal(`${c.aiTokens} ${fmt(ru.trace.real.facts.tokens, { n: c.aiTokens }, 'ru')}`, '0 токенов ИИ');
  assert.equal(`${c.aliasesExact} ${fmt(en.trace.real.facts.exact, { n: c.aliasesExact }, 'en')}`, '21 equal the ISO name');
  const m = { total: c.aliases, exact: c.aliasesExact, manual: c.aliasesManual };
  assert.equal(fmt(ru.trace.steps.mapping.summary, m, 'ru'), 'Все 24 названия из Chinook сопоставлены со страной по ISO. Совпадают с названием по ISO: 21. Сопоставлено вручную: 3.');
  assert.equal(fmt(en.trace.steps.mapping.summary, m, 'en'), 'All 24 Chinook names map to an ISO country. Equal to the ISO name: 21. Matched by hand: 3.');
  // 21 and 31 are "one" in Russian but are not singular sentences: "Все 21 название", not "Название"
  assert.match(fmt(ru.trace.steps.mapping.summary, { ...m, total: 21 }, 'ru'), /^Все 21 название из Chinook сопоставлены/);
  assert.match(fmt(ru.trace.steps.mapping.summary, { ...m, total: 1 }, 'ru'), /^Название из Chinook сопоставлено/);
  assert.match(fmt(en.trace.steps.mapping.summary, { ...m, total: 1 }, 'en'), /^The Chinook name maps/);
  // "В первой десятке 9 стран с населением меньше 11 миллионов" and its neighbours
  const small = (n, limit) => fmt(ru.result.follow.items.small, { n, limit, exception: 'Канада', pop: '40,1' }, 'ru');
  assert.match(small(9, 11), /В первой десятке 9 стран с населением меньше 11 миллионов\./);
  assert.match(small(1, 21), /В первой десятке 1 страна с населением меньше 21 миллиона\./);
  assert.match(small(2, 22), /В первой десятке 2 страны с населением меньше 22 миллионов\./);
  assert.match(fmt(en.result.follow.items.small, { n: 1, limit: 11, exception: 'Canada', pop: '40.1' }, 'en'), /^1 of the top ten has fewer than 11 million/);
  assert.match(fmt(en.result.follow.items.small, { n: 9, limit: 11, exception: 'Canada', pop: '40.1' }, 'en'), /^9 of the top ten have fewer than 11 million/);
});

test('every plural in every dictionary declares every form its locale needs, and "other"', () => {
  const sets = Object.entries(DICTS).map(([loc, d]) => [loc, [...strings(d), ...strings(kitStrings(loc))]]);
  let seen = 0;
  for (const [locale, all] of sets) {
    const need = pluralCategories(locale === 'pt-br' ? 'pt-BR' : locale);
    for (const [path, text] of all) {
      for (const forms of pluralFormsOf(text)) {
        seen++;
        // English "one" is exactly 1, so an exact "=1" form covers it; in Russian "one" also means 21, 31, ... and must be written
        for (const cat of need) assert.ok(forms.includes(cat) || (locale === 'en' && cat === 'one' && forms.includes('=1')), `${locale} ${path}: no "${cat}" form (${text})`);
        assert.ok(forms.includes('other'), `${locale} ${path}: no "other" form`);
      }
    }
  }
  assert.ok(seen >= 20, `only ${seen} plurals found`);
  assert.deepEqual([...pluralCategories('ru')].sort(), ['few', 'many', 'one', 'other']);
  assert.deepEqual([...pluralCategories('en')].sort(), ['one', 'other']);
});

test('no dictionary string types a recorded count by hand (24, 21, 3, 412, 216 come from the run)', () => {
  const counts = new Set(Object.values(HERO_RUN.counts).filter((n) => n > 0).map(String));
  for (const [locale, d] of Object.entries(DICTS)) {
    for (const [path, text] of strings(d)) {
      const prose = text.replace(/ISO 3166|SP\.POP\.TOTL|\{[^{}]*,\s*plural\s*,|=\d+\s*\{|\d{4}-/g, ' ');
      for (const m of prose.matchAll(/(?<![\w.{=-])(\d+)(?![\w.}])/g)) assert.ok(!counts.has(m[1]), `${locale} ${path} types the count ${m[1]} by hand: ${text}`);
    }
  }
});

test('plural plumbing: a locale is required, the selector must be a number, a missing form fails loudly', () => {
  const t = '{n, plural, one {{n} cat} other {{n} cats}}';
  assert.equal(fmt(t, { n: 1 }, 'en'), '1 cat');
  assert.equal(fmt(t, { n: 2 }, 'en'), '2 cats');
  assert.throws(() => fmt(t, { n: 2 }), /locale/);
  assert.throws(() => fmt(t, { n: '2' }, 'en'), /number/);
  assert.throws(() => fmt('{n, plural, one {a} other {b}}', { n: 2 }, 'ru'), /no "few" form/, 'a Russian string with English forms fails instead of printing a wrong word');
  assert.throws(() => fmt('{n, plural, one {a}}', { n: 1 }, 'en'), /other/);
  // ordinary placeholders still work, and unknown ones stay visible
  assert.equal(fmt('{a} and {b}', { a: 1 }), '1 and {b}');
  assert.equal(fmt('(${sales})', { sales: '5' }), '($5)');
  assert.deepEqual(placeholdersOf('{a} {n, plural, one {{n} {x}} other {{y}}}'), ['a', 'n', 'x', 'y']);
  assert.equal(fmt('{n, plural, =0 {none} one {one} other {many}}', { n: 0 }, 'en'), 'none');
});
