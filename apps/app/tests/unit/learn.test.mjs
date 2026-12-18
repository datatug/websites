import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
const root = new URL('../../', import.meta.url);
test('every full Chinook query and download executes against frozen expected results', () => {
  const result = spawnSync('python3', ['scripts/verify-learn-sql.py'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr + result.stdout);
  const examples = JSON.parse(readFileSync(new URL('src/content/learn/examples.json', root), 'utf8'));
  assert.ok(result.stdout.includes(`PASS: ${Object.keys(examples).length} SQL examples`), result.stdout);
  assert.match(result.stdout, /all four downloads/);
});
test('learning metadata records the authorised publication date', () => {
  const layout = readFileSync(new URL('src/layouts/LearnLayout.astro', root), 'utf8');
  assert.match(layout, /'Article', 'TechArticle'/);
  assert.match(layout, /author: articlePublisher, publisher: articlePublisher/);
  assert.match(layout, /By DataTug/);
  assert.doesNotMatch(layout, /name: 'DataTug'/);
  assert.doesNotMatch(layout, /'@type': 'Person'/);
  assert.match(layout, /publishedDate = '2026-10-25'/);
  for (const slug of ['joins-vs-subqueries', 'window-functions']) {
    const page = readFileSync(new URL(`src/pages/en/learn/sql/${slug}.astro`, root), 'utf8');
    assert.doesNotMatch(page, /publishedDate=/, `${slug} preserves its original default date`);
    assert.match(page, /modifiedDate="2026-10-26"/);
  }
  const newArticle = readFileSync(new URL('src/pages/en/learn/sql/where-vs-having.astro', root), 'utf8');
  assert.match(newArticle, /publishedDate="2026-10-26"/);
  assert.match(layout, />\{publishedLabel\}<\/time>/);
  assert.match(layout, /datePublished: publishedDate, dateModified: modifiedDate/);
  assert.match(layout, /modifiedDate = publishedDate/);
  assert.match(layout, /Updated <time datetime=\{modifiedDate\}/);
  assert.doesNotMatch(layout, /Publication pending/);
  assert.match(layout, /Published <time datetime=\{publishedDate\}/);
});

test('SQL parity gate rejects a substituted RUN asset', () => {
  const directory = mkdtempSync(join(tmpdir(), 'learn-run-fixture-'));
  try {
    const original = readFileSync(new URL('public/static/learn/chinook.sqlite', root));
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

test('SQL hub connects every lesson with prerequisites, related topics and practice', () => {
  const hub = readFileSync(new URL('src/pages/en/learn/sql/index.astro', root), 'utf8');
  assert.match(hub, /CollectionPage/);
  assert.match(hub, /ItemList/);
  for (const slug of ['group-by-and-having', 'where-vs-having', 'joins-vs-subqueries', 'window-functions']) {
    assert.ok(hub.includes(`slug: '${slug}'`), slug);
    const page = readFileSync(new URL(`src/pages/en/learn/sql/${slug}.astro`, root), 'utf8');
    assert.match(page, /Prerequisite/);
    assert.match(page, /Related:/);
    assert.match(page, /href="#exercises"/);
    assert.ok(page.includes('href="/en/learn/sql/"'));
    if (slug === 'group-by-and-having') assert.match(page, /publishedDate="2026-10-26"/);
  }
});
