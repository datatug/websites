#!/usr/bin/env node
/**
 * Runs every snippet of src/cli-snippets.ts, in order, in an empty folder per sequence, and writes what each one printed
 * (stdout and stderr together, as a terminal shows them) and its exit status to src/cli-examples.recorded.json.
 * The folder's path is replaced by /work in the recorded text; nothing else is edited.
 *
 *   node --experimental-strip-types scripts/record-cli-examples.mjs [work-dir]
 *
 * Needs datatug, git, curl, sqlite3 and jq on PATH and network access to github.com and northwind.demodb.dev (public
 * sample data only). Never point it at a real database.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SNIPPETS, SEQUENCES } from '../src/cli-snippets.ts';

const here = dirname(fileURLToPath(import.meta.url));
const base = process.argv[2] ?? tmpdir();
mkdirSync(base, { recursive: true });
const version = execFileSync('datatug', ['--version'], { encoding: 'utf8', env: { ...process.env, DATATUG_TELEMETRY: '0' } }).trim();
const steps = {};

for (const [name, ids] of Object.entries(SEQUENCES)) {
  const dir = realpathSync(mkdtempSync(join(base, `datatug-example-${name}-`)));
  const script = ids.map((id) => `echo "@@BEGIN ${id}"\n{\n${SNIPPETS[id]}\n} 2>&1\necho "@@EXIT $?"`).join('\n');
  const r = spawnSync('bash', ['-c', script], { cwd: dir, encoding: 'utf8', env: { ...process.env, DATATUG_TELEMETRY: '0' }, maxBuffer: 1 << 26 });
  const text = r.stdout.split(dir).join('/work');
  const re = /@@BEGIN (\S+)\n([\s\S]*?)@@EXIT (\d+)\n/g;
  for (const m of text.matchAll(re)) steps[m[1]] = { code: SNIPPETS[m[1]], output: m[2].replace(/\n+$/, ''), exit: Number(m[3]) };
}
for (const ids of Object.values(SEQUENCES)) for (const id of ids) if (!steps[id]) throw new Error(`step ${id} did not run`);

const date = new Date().toISOString().slice(0, 10);
writeFileSync(join(here, '..', 'src', 'cli-examples.recorded.json'), JSON.stringify({ version, date, steps }, null, 2) + '\n');
console.log(`recorded ${Object.keys(steps).length} steps with datatug ${version}`);
for (const [id, s] of Object.entries(steps)) console.log(`  ${id}: exit ${s.exit}, ${s.output.split('\n').length} lines`);
