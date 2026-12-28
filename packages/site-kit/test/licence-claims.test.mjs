import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('../scripts/check-licence-claims.mjs', import.meta.url));
function check(html) {
  const root = mkdtempSync(join(tmpdir(), 'datatug-licence-claims-'));
  try {
    const page = join(root, 'apps', 'example', 'dist', 'index.html');
    mkdirSync(dirname(page), { recursive: true });
    writeFileSync(page, html);
    return spawnSync(process.execPath, [script, root], { encoding: 'utf8' });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('verified public CLI open source and Apache 2.0 claims pass with exact source links', () => {
  const result = check('<a href="https://github.com/datatug/datatug-cli">DataTug CLI is open source</a> under <a href="https://github.com/datatug/datatug-cli/blob/ec3d6714df17b69133dd76b7a7d82cd5dde291f8/LICENSE">Apache License 2.0</a>.');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /2 claim\(s\)/);
});

test('existing verified tools retain their allowlisted claims', () => {
  for (const repo of ['datatug/ai-plugin', 'filetug/filetug', 'dbeaver/cloudbeaver', 'dbeaver/dbeaver']) {
    const result = check(`<a href="https://github.com/${repo}">Open source</a>`);
    assert.equal(result.status, 0, result.stderr);
  }
});

test('unverified repositories, lookalikes and missing source evidence still fail', () => {
  for (const html of [
    'The web app is open source under Apache 2.0.',
    '<a href="https://github.com/datatug/datatug-apps">Open source web app</a>',
    '<a href="https://github.com/datatug/datatug-cli-other">Open source</a>',
    '<a href="https://github.com/other/datatug-cli">Apache 2.0</a>',
  ]) {
    const result = check(html);
    assert.equal(result.status, 1, html);
    assert.match(result.stderr, /not next to an allowlisted public repo/);
    assert.match(result.stderr, /does not cover other repositories or the hosted app/);
    assert.doesNotMatch(result.stderr, /CLI is free but closed/);
  }
});
