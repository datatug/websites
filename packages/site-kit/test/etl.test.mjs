// The shared part of the three ETL landings (src/etl.ts): addresses, the two languages' words, the rich-text reader and the registry entries.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ETL_FLOW_NODES, ETL_LOCALES, ETL_PLACES, ETL_SOURCES, OPENFLANGE, etlCopyLinks, etlPath, etlPlaceHref, etlRich, etlShared, etlUrl, isEtlLocale } from '../src/etl.ts';
import { FEATURES } from '../src/features.ts';

const shape = (value) => (Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)])) : typeof value);
const strings = (value) => (typeof value === 'string' ? [value] : Object.values(value).flatMap(strings));

test('etl: the landings ship in English and Russian, and every other language is given the English page', () => {
  assert.deepEqual([...ETL_LOCALES], ['en', 'ru']);
  assert.ok(isEtlLocale('ru') && !isEtlLocale('de'));
  assert.equal(etlPath('app', 'en'), '/en/etl/');
  assert.equal(etlPath('app', 'ru'), '/ru/etl/');
  assert.equal(etlPath('app', 'de'), '/en/etl/');
  assert.equal(etlPath('io', 'ru'), '/ru/etl/');
  assert.equal(etlPath('ai', 'en'), '/etl/', 'datatug.ai keeps English at the root');
  assert.equal(etlPath('ai', 'ru'), '/ru/etl/');
  assert.equal(etlPath('ai', 'ja'), '/etl/');
  assert.equal(etlUrl('ai', 'ru'), 'https://datatug.ai/ru/etl/');
  assert.equal(etlUrl('io', 'en'), 'https://datatug.io/en/etl/');
  assert.equal(etlUrl('app', 'en'), 'https://datatug.app/en/etl/');
});

test('etl: the ecosystem strip has six places, three DataTug and three OpenFlange, each at a full https address', () => {
  assert.deepEqual([...ETL_PLACES], ['app', 'ai', 'io', 'org', 'com', 'dev']);
  assert.equal(etlPlaceHref('org', 'ru'), 'https://openflange.org/etl/');
  assert.equal(etlPlaceHref('com', 'en'), 'https://openflange.com/etl/');
  assert.equal(etlPlaceHref('dev', 'en'), 'https://openflange.dev/etl/');
  for (const locale of ETL_LOCALES) for (const place of ETL_PLACES) assert.match(etlPlaceHref(place, locale), /^https:\/\/(datatug\.(app|ai|io)|openflange\.(org|com|dev))\/([a-z]{2}\/)?etl\/$/);
  for (const url of [...Object.values(OPENFLANGE), ...Object.values(ETL_SOURCES)]) assert.match(url, /^https:\/\//);
});

test('etl: Russian has every string English has, in its own words, and the diagram names every node', () => {
  const en = etlShared('en');
  const ru = etlShared('ru');
  assert.deepEqual(shape(ru), shape(en));
  assert.equal(etlShared('de'), en, 'a language without the landing reads the English words');
  for (const s of strings(ru.ecosystem).concat(strings(ru.flow.phases), [ru.sketch, ru.flow.title, ru.flow.desc])) assert.match(s, /[А-Яа-яЁё]|^(DataTug|OpenFlange)\.\w+$/, s);
  for (const node of ETL_FLOW_NODES) {
    assert.ok(en.flow.nodes[node.id] && ru.flow.nodes[node.id], node.id);
    assert.ok(en.flow.desc.includes(node.tech) && ru.flow.desc.includes(node.tech), `the description read aloud names ${node.tech}`);
  }
  // the dataset's name is one DataTug would accept (the draft manifest's pattern), and a name is the same in both languages
  assert.match(en.flow.nodes.dataset, /^[a-z0-9][a-z0-9-]{0,63}$/);
  assert.equal(ru.flow.nodes.dataset, en.flow.nodes.dataset);
});

test('etl: the registry holds the two statuses the landings show, and neither says more than the product repositories do', () => {
  assert.equal(FEATURES['etl-pipelines'].status, 'available', 'released in DataTug CLI v0.162.0');
  assert.equal(FEATURES['pipeline-designer'].status, 'in-development');
});

test('etlRich reads code and links and nothing else', () => {
  assert.deepEqual(etlRich('Run `a b` then [read](https://x.test/y) it.'), [
    { kind: 'text', text: 'Run ' }, { kind: 'code', text: 'a b' }, { kind: 'text', text: ' then ' }, { kind: 'link', text: 'read', href: 'https://x.test/y' }, { kind: 'text', text: ' it.' },
  ]);
  assert.deepEqual(etlRich('plain <b>text</b>'), [{ kind: 'text', text: 'plain <b>text</b>' }], 'markup is text, never HTML');
  assert.deepEqual(etlCopyLinks({ a: 'see [x](/en/y/)', b: [{ c: '[z](https://z.test/)' }] }), ['/en/y/', 'https://z.test/']);
});
