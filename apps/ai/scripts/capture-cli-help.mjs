#!/usr/bin/env node
// Captures `datatug ... --help` for every command the agent install guides name (src/install/guides.ts) into
// tests/fixtures/datatug-help/, so tests/unit/install-guides.test.mjs can check that no guide names a command or a
// flag the CLI does not have. Re-run after a CLI release changes one of them: `node scripts/capture-cli-help.mjs`.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const COMMANDS = [[], ['query', 'run'], ['self-update'], ['projects'], ['mcp'], ['serve']];

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'tests', 'fixtures', 'datatug-help');
mkdirSync(out, { recursive: true });
const env = { ...process.env, DATATUG_TELEMETRY: '0', NO_COLOR: '1' };
const version = execFileSync('datatug', ['--version'], { env, encoding: 'utf8' }).trim();
for (const cmd of COMMANDS) {
  const text = execFileSync('datatug', [...cmd, '--help'], { env, encoding: 'utf8' });
  const name = cmd.length ? cmd.join('-') : 'root';
  writeFileSync(join(out, `${name}.txt`), `# ${version}: datatug ${[...cmd, '--help'].join(' ')}\n${text.replace(/[ \t]+$/gm, '').replace(/\s+$/, '')}\n`);
  console.log('wrote', name);
}
