/**
 * The agent install guides name only commands and flags the DataTug CLI really has: every `datatug ...` command in the built
 * guides (dist/install-*.md) and on the Perimeter page's scenario must be in the `--help` snapshots checked in under
 * tests/fixtures/datatug-help/ (captured by scripts/capture-cli-help.mjs from the installed CLI).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PERIMETER_STORY } from '../../src/data/structure.ts';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const fixtures = fileURLToPath(new URL('../fixtures/datatug-help/', import.meta.url));
const built = existsSync(join(dist, 'install-skills.md'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };

/** `query-run.txt` -> ['query', 'run']; `root.txt` -> []. */
const HELP = new Map(readdirSync(fixtures).filter((f) => f.endsWith('.txt')).map((f) => [f === 'root.txt' ? '' : f.slice(0, -4).replace(/-/g, ' '), readFileSync(join(fixtures, f), 'utf8')]));
// `self-update` is one word: the file name's dash is the command's own
if (HELP.has('self update')) HELP.set('self-update', HELP.get('self update'));
const flagsOf = (help) => new Set([...help.matchAll(/(?:^|\s)(--[a-z][\w-]*)/g)].map((m) => m[1]));
const ROOT_FLAGS = flagsOf(HELP.get(''));
const ROOT_COMMANDS = new Set([...HELP.get('').matchAll(/^ {4}([a-z][\w-]*) /gm)].map((m) => m[1]));

/** Every `datatug ...` command line in a text: inline code spans and fenced lines. */
function commands(text) {
  const spans = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]);
  const fenced = [...text.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].flatMap((m) => m[1].split('\n'));
  return [...spans, ...fenced].map((s) => s.trim()).filter((s) => /^datatug(\s|$)/.test(s));
}

function check(cmd) {
  const words = cmd.split(/\s+/).slice(1);
  const path = [];
  while (words.length && /^[a-z][\w-]*$/.test(words[0]) && !words[0].startsWith('-')) path.push(words.shift());
  if (path.length) assert.ok(ROOT_COMMANDS.has(path[0]), `unknown command: datatug ${path[0]} (in "${cmd}")`);
  const help = HELP.get(path.join(' '));
  assert.ok(help !== undefined, `no --help snapshot for "datatug ${path.join(' ')}" (in "${cmd}"): add it to scripts/capture-cli-help.mjs`);
  const allowed = new Set([...flagsOf(help), ...ROOT_FLAGS]);
  for (const flag of words.filter((w) => w.startsWith('--')).map((w) => w.split('=')[0])) assert.ok(allowed.has(flag), `datatug ${path.join(' ')} has no ${flag} (in "${cmd}")`);
}

test('every datatug command and flag in the agent guides exists in the CLI\'s --help', opts, () => {
  let n = 0;
  for (const name of ['install-skills.md', 'install-perimeter.md']) {
    const md = readFileSync(join(dist, name), 'utf8');
    for (const cmd of commands(md)) { check(cmd); n++; }
    // flags named on their own in the prose belong to `datatug query run`
    const queryRun = flagsOf(HELP.get('query run'));
    for (const flag of [...md.matchAll(/`(--[a-z][\w-]*)`/g)].map((m) => m[1])) assert.ok(queryRun.has(flag), `${name}: \`${flag}\` is not a datatug query run flag`);
  }
  assert.ok(n >= 8, `only ${n} commands found`);
});

test('the Perimeter page\'s scenario shows only real datatug commands and flags', () => {
  const shown = PERIMETER_STORY.map((s) => s.shows).filter((s) => s && s.startsWith('datatug '));
  assert.ok(shown.length >= 1);
  for (const cmd of shown) check(cmd);
});

test('the help snapshots are real CLI output', () => {
  for (const [cmd, help] of HELP) assert.match(help, /^# \d+\.\d+\.\d+: datatug /, `snapshot for "${cmd}" has its version header`);
  assert.ok(ROOT_COMMANDS.has('query') && ROOT_COMMANDS.has('self-update') && ROOT_COMMANDS.has('projects'));
});

test('install-skills.md offers the first run through the onboarding skill, after the check and before the report', opts, () => {
  const md = readFileSync(join(dist, 'install-skills.md'), 'utf8');
  const check = md.indexOf('. Check that it works');
  const offer = md.indexOf('. Offer the first run');
  const report = md.indexOf('. Report');
  assert.ok(check > 0 && offer > check && report > offer, 'the first-run offer sits between the check and the report');
  assert.match(md, /\/datatug:datatug-onboarding/);
  assert.match(md, /raw\.githubusercontent\.com\/datatug\/ai-plugin\/main\/skills\/datatug-onboarding\/SKILL\.md/);
  assert.match(md, /ends after the Perimeter demo/);
  assert.match(md, /\*\*No or later:\*\* go to the report/);
  assert.match(md, /a \*\*new task\*\*/);
  assert.doesNotMatch(md.slice(offer, report), /\bsafe\b/, "no safety claim in the first-run offer");
});
