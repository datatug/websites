import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createQueryDockRunHref } from '../../src/lib/learn-querydock-link.mjs';
const json = (file) => JSON.parse(readFileSync(new URL(`../../src/content/learn/${file}`, import.meta.url), 'utf8'));
const examples = json('examples.json');
const manifest = json('querydock-curated.json');
const input = json('chinook-querydock.json');
const hash = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('every QueryDock article action pins the shipped catalog and complete snapshot revision', async () => {
  assert.equal(hash(examples), manifest.sourceExamplesDigest);
  assert.equal(hash(input), manifest.sourceInputDigest);
  assert.equal(Object.keys(manifest.catalog.examples).length, Object.keys(examples).length);
  assert.match(manifest.catalogDigest, /^[a-f0-9]{64}$/);
  for (const [id, example] of Object.entries(examples)) {
    const url = new URL(await createQueryDockRunHref(id, example));
    const entry = manifest.catalog.examples[id];
    assert.equal(url.origin, 'https://querydock.run');
    assert.equal(url.pathname, `/sql/example/${manifest.catalogDigest}/${id}/${entry.snapshotDigest}/`);
    assert.equal(url.search + url.hash, '');
    assert.deepEqual(manifest.queries[id], { id, name: example.title, sql: example.sql, parameters: {} });
    for (const key of ['datasetDigest', 'queryDigest', 'snapshotDigest']) assert.match(entry[key], /^[a-f0-9]{64}$/);
    assert.ok(url.href.length < 300);
  }
});
test('the derived complete input keeps non-ASCII values and the full MIT notice', () => {
  const licence = readFileSync(new URL('../../public/static/learn/chinook-LICENSE.md', import.meta.url), 'utf8');
  assert.ok(input.schemaSql.replaceAll(/^-- ?/gm, '').includes(licence.trim()));
  assert.match(input.schemaSql, /Transformed subset.*complete Employee, Customer and Invoice/);
  assert.match(input.seed.sql, /Luís/);
  assert.equal(input.engineVersion, '3.54.1');
});
test('unknown, changed or incomplete examples cannot publish a stale curated destination', async () => {
  await assert.rejects(createQueryDockRunHref('unknown', { title: 'Query', sql: 'SELECT 1' }), TypeError);
  await assert.rejects(createQueryDockRunHref('customers', { ...examples.customers, sql: 'SELECT 99' }), TypeError);
  await assert.rejects(createQueryDockRunHref('customers', undefined), TypeError);
});
