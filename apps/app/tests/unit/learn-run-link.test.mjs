import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createLearnRunHref } from '../../src/lib/learn-run-link.mjs';
const examples = JSON.parse(readFileSync(new URL('../../src/content/learn/examples.json', import.meta.url), 'utf8'));

test('every lesson RUN link preserves exact SQL in a fragment and requests one public-source execution', () => {
  for (const [id, example] of Object.entries(examples)) {
    const url = new URL(createLearnRunHref(example.sql));
    assert.equal(url.origin, 'https://datatug.app', id);
    assert.equal(url.pathname, '/project/github.com/datatug/datatug-demo-project/demo-project-1/-/query', id);
    assert.equal(url.search, '', id);
    const fragment = new URLSearchParams(url.hash.slice(1));
    assert.equal(fragment.get('sql'), example.sql, id);
    assert.equal(fragment.get('connection'), 'chinook-sqlite', id);
    assert.equal(fragment.get('run'), '1', id);
  }
});
test('SQL URL encoding preserves Unicode, newlines, quotes, plus signs and fragment characters', () => {
  const sql = "SELECT 'Luís + A&B #1' AS Name, 2 + 3 AS Total;\n-- café";
  const url = new URL(createLearnRunHref(sql));
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('sql'), sql);
});
test('empty lesson SQL cannot create a dead-end RUN link', () => {
  assert.throws(() => createLearnRunHref('  '), TypeError);
});
