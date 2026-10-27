import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { createQueryDockRunHref } from '../../src/lib/learn-querydock-link.mjs';
const examples = JSON.parse(readFileSync(new URL('../../src/content/learn/examples.json', import.meta.url), 'utf8'));
const licence = readFileSync(new URL('../../public/static/learn/chinook-LICENSE.md', import.meta.url), 'utf8');

test('every QueryDock link carries the exact query, complete lesson inputs and MIT notice in a portable fragment', async () => {
  const links = [];
  for (const [id, example] of Object.entries(examples)) {
    const href = await createQueryDockRunHref(id, example);
    links.push(href);
    const url = new URL(href);
    assert.equal(url.origin, 'https://querydock.run');
    assert.equal(url.pathname, '/sql/');
    assert.equal(url.search, '');
    const bytes = Buffer.from(url.hash.slice(3), 'base64url');
    const browserText = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    assert.equal(browserText, gunzipSync(bytes).toString());
    const snapshot = JSON.parse(browserText);
    assert.equal(snapshot.format, 'querydock-fiddle/1');
    assert.equal(snapshot.engine, 'sqlite');
    assert.equal(snapshot.engineVersion, '3.54.1');
    assert.deepEqual(snapshot.queries, [{ id, name: example.title, sql: example.sql, parameters: {} }]);
    assert.equal(snapshot.activeQueryId, id);
    assert.equal(snapshot.seed.format, 'sql');
    assert.match(snapshot.schemaSql, /Transformed subset.*complete Employee, Customer and Invoice/);
    assert.ok(snapshot.schemaSql.replaceAll(/^-- ?/gm, '').includes(licence.trim()));
    assert.ok(href.length < 16_000, id);
    assert.ok(Buffer.byteLength(browserText) < 512 * 1024, id);
  }
  assert.ok(gzipSync(links.join('\n')).length < 40_000, 'repeated article inputs should compress together');
});

test('QueryDock preserves Unicode and URL punctuation without server query parameters', async () => {
  const example = { title: 'Café 🐘', sql: "SELECT 'A&B #1 + 50% 🐘';\n-- café" };
  const href = await createQueryDockRunHref('unicode', example);
  const snapshot = JSON.parse(gunzipSync(Buffer.from(new URL(href).hash.slice(3), 'base64url')));
  assert.equal(snapshot.queries[0].sql, example.sql);
  assert.equal(snapshot.title, 'Chinook — Café 🐘');
});

test('incomplete examples cannot create dead-end QueryDock links', async () => {
  await assert.rejects(createQueryDockRunHref('', { title: 'Query', sql: 'SELECT 1' }), TypeError);
  await assert.rejects(createQueryDockRunHref('empty', { title: 'Query', sql: ' ' }), TypeError);
});
