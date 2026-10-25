import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const root = new URL('../../', import.meta.url);
test('every teaching query and download executes against frozen expected results', () => {
  const result = spawnSync('python3', ['scripts/verify-learn-sql.py'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.match(result.stdout, /PASS: 30 SQL examples/);
});
test('learning metadata records the authorised publication date', () => {
  const layout = readFileSync(new URL('src/layouts/LearnLayout.astro', root), 'utf8');
  assert.match(layout, /'Article', 'TechArticle'/);
  assert.match(layout, /const publishedDate = '2026-10-25'/);
  assert.match(layout, /datePublished: publishedDate, dateModified: publishedDate/);
  assert.doesNotMatch(layout, /Publication pending/);
  assert.match(layout, /Published <time datetime=\{publishedDate\}/);
});
