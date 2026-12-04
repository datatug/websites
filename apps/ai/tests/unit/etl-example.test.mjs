// The ETL landing's example (src/i18n/etl-page.ts, ETL_EXAMPLE) runs as printed: this test writes the three files the page shows, runs each
// command of the page's terminal transcript against the `openflange` tool, and compares what the tool prints, stdout and stderr together, with
// what the page shows. Only timings ("(4ms)", "completed in 161µs") may differ from run to run, so both sides have them masked.
//
// The tool: $OPENFLANGE_BIN, or `openflange` on PATH, at the version the page names (OPENFLANGE_TOOL_VERSION). Without it the test is skipped,
// unless OPENFLANGE_REQUIRED=1 (CI installs it with `go install` and sets that), where a missing tool is a failure.
import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { OPENFLANGE_TOOL_VERSION } from '@datatug/site-kit/etl';
import { ETL_EXAMPLE } from '../../src/i18n/etl-page.ts';

const BIN = process.env.OPENFLANGE_BIN || 'openflange';
const WANT = OPENFLANGE_TOOL_VERSION.replace(/^v/, '');
const probe = spawnSync(BIN, ['version'], { encoding: 'utf8' });
const found = probe.status === 0 ? probe.stdout.trim() : '';
const required = process.env.OPENFLANGE_REQUIRED === '1';
const skip = found ? false : required ? false : `the openflange tool is not installed (go install github.com/openflange/openflange-go/cmd/openflange@${OPENFLANGE_TOOL_VERSION}, or set OPENFLANGE_BIN)`;

/** The transcript as commands and their expected output: a command starts with "$ " and continues while a line ends with a backslash. */
function parseTranscript(text) {
  const runs = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('$ ')) {
      if (!runs.length) throw new Error(`the transcript does not start with a command: ${lines[i]}`);
      runs.at(-1).output.push(lines[i]);
      continue;
    }
    let command = lines[i].slice(2);
    while (command.endsWith('\\')) command = `${command.slice(0, -1)}${lines[++i].trim()}`;
    runs.push({ command, output: [] });
  }
  // a blank line separates one command's output from the next command
  return runs.map((r) => ({ command: r.command, output: r.output.join('\n').replace(/\n+$/, '') }));
}

const mask = (s) => s.replace(/\(\d+(\.\d+)?(ns|µs|us|ms|s)\)/g, '(TIME)').replace(/completed in \d+(\.\d+)?(ns|µs|us|ms|s)\b/g, 'completed in TIME');

test('the transcript on the page parses into the three commands it shows', () => {
  const runs = parseTranscript(ETL_EXAMPLE.transcript);
  assert.deepEqual(runs.map((r) => r.command.split(' | ').at(-1).split(' ').slice(0, 2).join(' ')), ['openflange validate', 'openflange test', 'openflange run']);
  for (const r of runs) assert.ok(r.output, `${r.command}: the page shows its output`);
  // the manifest carries the visible link to openflange.org that the tool requires (E_ATTRIBUTION)
  assert.match(ETL_EXAMPLE.files['etl/pipes/clean-email/OPENFLANGE.md'], /\n---\n\n.*\[OpenFlange\]\(https:\/\/openflange\.org\/\)/);
});

test(`the example on datatug.ai/etl/ runs as printed against openflange ${WANT}`, { skip }, (t) => {
  assert.ok(found, `the openflange tool is required here (OPENFLANGE_REQUIRED=1): ${probe.error?.message ?? probe.stderr}`);
  assert.match(found, new RegExp(`^openflange ${WANT.replace(/\./g, '\\.')} `), `the page was checked against ${WANT}; this is ${found}`);
  const dir = mkdtempSync(join(tmpdir(), 'datatug-etl-example.'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [path, content] of Object.entries(ETL_EXAMPLE.files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), `${content}\n`);
  }
  const env = { ...process.env, PATH: `${dirname(BIN) === '.' ? '' : `${dirname(BIN)}:`}${process.env.PATH}`, NO_COLOR: '1' };
  for (const { command, output } of parseTranscript(ETL_EXAMPLE.transcript)) {
    const run = spawnSync('sh', ['-c', `${command} 2>&1`], { cwd: dir, encoding: 'utf8', env });
    assert.equal(run.status, 0, `${command} failed:\n${run.stdout}${run.stderr}`);
    assert.equal(mask(run.stdout.replace(/\n+$/, '')), mask(output), `${command}: the output differs from the page`);
  }
});
