/** The recorded run and the snippets agree, and the record is a real, complete one. */
import assert from 'node:assert/strict';
import test from 'node:test';
import RECORD from '../src/cli-examples.recorded.json' with { type: 'json' };
import { SNIPPETS, SEQUENCES } from '../src/cli-snippets.ts';
import { code, omittedLines, shownOutput } from '../src/cli-examples.ts';

test('every snippet was recorded, as written, and every sequence step ran', () => {
  for (const [id, text] of Object.entries(SNIPPETS)) {
    assert.ok(RECORD.steps[id], `${id} has no recorded run: run pnpm --filter @datatug/site-kit record:cli`);
    assert.equal(RECORD.steps[id].code, text, `${id}: the snippet changed since it was recorded`);
  }
  for (const ids of Object.values(SEQUENCES)) for (const id of ids) assert.ok(RECORD.steps[id], id);
  assert.equal(Object.keys(RECORD.steps).length, Object.keys(SNIPPETS).length, 'no stray recorded steps');
});

test('the record is of a real run: version, date, and the exit status each step is expected to have', () => {
  assert.match(RECORD.version, /^\d+\.\d+\.\d+$/);
  assert.match(RECORD.date, /^\d{4}-\d\d-\d\d$/);
  for (const [id, s] of Object.entries(RECORD.steps)) assert.equal(s.exit, id === 'copy-partial-again' ? 1 : 0, `${id} exit status`);
  // the refusal the page shows is the one the command printed, and the first copy it follows succeeded
  assert.match(RECORD.steps['copy-partial'].output, /^db copy: replicated schema for 2\/2 collections \(0 skipped\), copied 6 rows$/);
  assert.match(RECORD.steps['copy-partial-again'].output, /target table "Categories" already contains 3 row\(s\)/);
  assert.match(RECORD.steps['compare-run'].output, /^dev\/northwind-sqlite -> dev\/northwind-sqlite: \+1 added, -1 removed, ~6 changed, 3303 unchanged/);
});

test('a sequence that needs a file creates it first (nothing is assumed from outside the page)', () => {
  const order = SEQUENCES.backup.map((id) => code(id));
  const first = (needle) => order.findIndex((c) => c.includes(needle));
  assert.ok(first('part.sqlite "PRAGMA') >= 0 && first('part.sqlite "PRAGMA') < order.findIndex((c, i) => i > first('part.sqlite "PRAGMA') && c.includes('--to "sqlite://$PWD/part.sqlite"')) + 1);
  assert.ok(first('backup.sqlite "PRAGMA') < first('--to "sqlite://$PWD/backup.sqlite"') + 1);
  assert.ok(first('restored.sqlite "PRAGMA') >= 0);
});

test('the export step shows the record minus exactly the timestamped log lines, and says how many', () => {
  assert.equal(omittedLines('copy-export'), 10);
  assert.doesNotMatch(shownOutput('copy-export'), /Definition of collection/);
  for (const id of Object.keys(SNIPPETS)) if (id !== 'copy-export') assert.equal(shownOutput(id), RECORD.steps[id].output);
});

test('no example touches a hosted or private database, or carries a secret', () => {
  const all = Object.values(SNIPPETS).join('\n') + JSON.stringify(RECORD);
  assert.doesNotMatch(all, /postgres:\/\/|neon\.tech|password|token|secret/i);
});
