import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createLearnRunHref } from '../../src/lib/learn-run-link.mjs';
const examples = JSON.parse(readFileSync(new URL('../../src/content/learn/examples.json', import.meta.url), 'utf8'));

test('every lesson RUN link preserves exact query in query parameters and requests one public-source execution', () => {
  for (const [id, example] of Object.entries(examples)) {
    const url = new URL(createLearnRunHref(example.sql));
    assert.equal(url.origin, 'https://datatug.app', id);
    assert.equal(url.pathname, '/project/github.com/datatug/datatug-demo-project/demo-project-1/-/query', id);
    assert.equal(url.hash, '', id);
    const params = url.searchParams;
    assert.equal(params.get('q'), example.sql, id);
    assert.equal(params.get('connection'), 'chinook-sqlite', id);
    assert.equal(params.get('run'), '1', id);
    assert.equal(params.has('ref'), false, id);
    assert.equal(params.get('queryType'), 'sql', id);
    assert.equal(params.has('sql'), false, id);
  }
});
test('SQL URL encoding preserves Unicode, newlines, quotes, plus signs and fragment characters', () => {
  const sql = "SELECT 'Luís + A&B #1 50% 🐘' AS Name, 2 + 3 AS Total;\n-- café";
  const url = new URL(createLearnRunHref(sql));
  assert.equal(url.searchParams.get('q'), sql);
});
test('empty lesson SQL cannot create a dead-end RUN link', () => {
  assert.throws(() => createLearnRunHref('  '), TypeError);
});
