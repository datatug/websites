import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findSqlTableReferences, createTableProfileHref, createSqlTableLinkTransformer } from '../../src/lib/learn-sql-tables.mjs';
const examples = JSON.parse(readFileSync(new URL('../../src/content/learn/examples.json', import.meta.url), 'utf8'));
const references = query => findSqlTableReferences(query).map(ref => [query.slice(ref.start, ref.end), ref.table]);

test('SQL links only base table positions, never aliases, strings, comments or columns', () => {
  const query = `SELECT 'FROM Customer', "Customer", c.Customer, 'JOIN Invoice'
-- FROM Artist
FROM Customer AS Invoice /* JOIN Employee */
JOIN Invoice AS Customer ON Customer.CustomerId = Invoice.CustomerId;`;
  assert.deepEqual(references(query), [['Customer', 'Customer'], ['Invoice', 'Invoice']]);
});
test('quoted identifiers, schema qualifiers, comma joins and nested subqueries retain exact ranges', () => {
  const query = 'SELECT * FROM main."Customer" AS c, [Invoice] i WHERE EXISTS (SELECT 1 FROM `Track` t);';
  assert.deepEqual(references(query), [['"Customer"', 'Customer'], ['[Invoice]', 'Invoice'], ['`Track`', 'Track']]);
  assert.deepEqual(references('SELECT * FROM unrelated.Customer'), []);
});
test('CTE names and table-valued function names are not linked; scoped base tables remain linkable', () => {
  assert.deepEqual(references('WITH Customer AS (SELECT 1) SELECT * FROM Customer'), []);
  assert.deepEqual(references('WITH Customer(id) AS NOT MATERIALIZED (SELECT 1) SELECT * FROM main.Customer'), [['Customer', 'Customer']]);
  assert.deepEqual(references('SELECT * FROM (WITH Customer AS (SELECT 1) SELECT * FROM Customer) c JOIN Invoice i ON 1=1'), [['Invoice', 'Invoice']]);
  assert.deepEqual(references('SELECT * FROM Customer(1)'), []);
  for (const key of ['null-in', 'null-exists', 'ties', 'frames']) assert.deepEqual(references(examples[key].sql), [], key);
});
test('highlighter splits spans at link boundaries without changing any SQL character', () => {
  const query = 'SELECT * FROM Customer c JOIN Invoice i ON i.CustomerId=c.CustomerId;';
  const transformer = createSqlTableLinkTransformer(query);
  const tokens = transformer.tokens([[{ content: query, offset: 0, color: '#fff' }]])[0];
  assert.equal(tokens.map(token => token.content).join(''), query);
  const linked = [];
  for (const token of tokens) {
    const node = { tagName: 'span', properties: {}, children: [{ type: 'text', value: token.content }] };
    transformer.span(node, 1, 0, {}, token);
    if (node.tagName === 'a') linked.push([token.content, node.properties.href]);
  }
  assert.deepEqual(linked, [['Customer', createTableProfileHref('Customer')], ['Invoice', createTableProfileHref('Invoice')]]);
  for (const [id, example] of Object.entries(examples)) {
    const lines = example.sql.split('\n');
    let offset = 0;
    const input = lines.map(content => { const token = { content, offset }; offset += content.length + 1; return [token]; });
    assert.equal(createSqlTableLinkTransformer(example.sql).tokens(input).map(line => line.map(token => token.content).join('')).join('\n'), example.sql, id);
  }
});
test('table profiles use the existing default-branch public Chinook metadata route', () => {
  const url = new URL(createTableProfileHref('Invoice'));
  assert.equal(url.pathname, '/project/github.com/datatug/datatug-demo-project/demo-project-1/-/search-schema/chinook');
  assert.deepEqual([...url.searchParams], [['schema', 'main'], ['table', 'Invoice']]);
  assert.throws(() => createTableProfileHref('Customer" onclick="bad'), TypeError);
});
