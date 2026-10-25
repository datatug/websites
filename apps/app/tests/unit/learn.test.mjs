import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

test('SQL parity gate rejects a substituted RUN asset', () => {
  const directory = mkdtempSync(join(tmpdir(), 'learn-run-fixture-'));
  try {
    const original = readFileSync(new URL('public/static/learn/chinook-teaching.sqlite', root));
    original[original.length - 1] ^= 1;
    const fixture = join(directory, 'substituted.sqlite');
    writeFileSync(fixture, original);
    const result = spawnSync('python3', ['scripts/verify-learn-sql.py', '--run-fixture', fixture], { cwd: root, encoding: 'utf8' });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /RUN fixture SHA mismatch/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
