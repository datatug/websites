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
test('learning metadata declares article semantics without inventing publication dates', () => {
  const layout = readFileSync(new URL('src/layouts/LearnLayout.astro', root), 'utf8');
  assert.match(layout, /'Article', 'TechArticle'/);
  assert.doesNotMatch(layout, /datePublished|dateModified/);
  assert.match(layout, /Publication pending/);
});
