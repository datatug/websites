import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browserMatrices, browserParts, sitesFor, selectSites } from './changed-sites.mjs';

const pick = (r) => ({ ai: r.ai, io: r.io, app: r.app });
const ALL = { ai: true, io: true, app: true };

test('a change to one site runs only its lanes', () => {
  assert.deepEqual(pick(sitesFor(['apps/ai/src/pages/index.astro'])), { ai: true, io: false, app: false });
  assert.deepEqual(pick(sitesFor(['apps/app/src/pages/en/index.astro', 'apps/app/README.md'])), { ai: false, io: false, app: true });
});

test('datatug.io also runs the datatug.app landing lanes (they compare against its build)', () => {
  assert.deepEqual(pick(sitesFor(['apps/io/src/styles/global.css'])), { ai: false, io: true, app: true });
});

test('shared inputs run everything', () => {
  for (const f of [
    'packages/site-kit/e2e/banner-layout.ts',
    'pnpm-lock.yaml',
    'package.json',
    'pnpm-workspace.yaml',
    '.github/workflows/build.yml',
    '.github/workflows/deploy-app.yml',
    '.github/scripts/changed-sites.mjs',
    'renovate.json',
    'some-new-root-file.json',
    'apps/new-site/index.astro',
  ]) {
    assert.deepEqual(pick(sitesFor(['apps/ai/x.ts', f])), ALL, f);
    assert.match(sitesFor([f]).reason, /shared input/, f);
  }
});

test('documentation runs no browser lane', () => {
  assert.deepEqual(pick(sitesFor(['docs/learn/x.md', 'spec/features/a/README.md', 'README.md', '.vscode/settings.json'])), { ai: false, io: false, app: false });
  assert.equal(sitesFor(['docs/x.md']).reason, 'documentation only');
  // a Markdown file below a site is that site's
  assert.deepEqual(pick(sitesFor(['apps/ai/README.md'])), { ai: true, io: false, app: false });
  // a Markdown file inside packages/ is shared
  assert.deepEqual(pick(sitesFor(['packages/site-kit/README.md'])), ALL);
});

test('an empty list fails safe', () => {
  assert.deepEqual(pick(sitesFor([])), ALL);
  assert.equal(sitesFor([]).focus, true);
});

test('Markdown guide endpoints use the short walk, but rendering or shared changes run full walks', () => {
  const guide = 'apps/ai/src/install/guides.ts';
  assert.equal(sitesFor([guide, 'apps/ai/src/pages/install-skills.md.ts']).focus, false);
  assert.equal(sitesFor([guide]).aiOnly, true);
  for (const path of ['apps/ai/src/pages/skills.astro', 'apps/ai/src/styles/site.css', 'packages/site-kit/e2e/banner-layout.ts']) {
    assert.equal(sitesFor([guide, path]).focus, true, path);
  }
  assert.equal(selectSites('base', 'head', 'pull_request', 'stacked').focus, true);
  assert.equal(selectSites('0000', 'head', 'push').aiOnly, false);
});

test('nightly runs only exhaustive walks and routine CI runs the normal suite with smoke', () => {
  const full = browserParts('pull_request', true, 3);
  assert.deepEqual(full.map(({ args }) => args), [
    '--grep @tab-walk --shard=1/3', '--grep @tab-walk --shard=2/3', '--grep @tab-walk --shard=3/3', '--grep-invert @tab-walk',
  ]);
  assert.deepEqual(browserParts('schedule', true, 3), full.slice(0, 3));
  assert.deepEqual(browserParts('workflow_dispatch', true, 3), full.slice(0, 3));
  assert.deepEqual(browserParts('pull_request', false, 3), full.slice(3));
  assert.deepEqual(browserParts('push', true, 3), full.slice(3));
  assert.deepEqual(browserParts('pull_request', true, 1, 2).map(({ unit }) => unit), [undefined, true, false]);
});

test('every selected browser configuration has exactly one build for all its shards', () => {
  for (const [event, counts, builds] of [
    ['pull_request', [17, 9, 15], 12],
    ['push', [5, 3, 10], 5],
    ['schedule', [12, 6, 5], 7],
    ['workflow_dispatch', [12, 6, 5], 7],
  ]) {
    const matrix = browserMatrices(event, { ...ALL, focus: true });
    const entries = matrix.builds.flatMap(({ site, configs }) => configs.map((config) => [`${site}-${config.id}`, config]));
    const selected = new Map(entries);
    assert.equal(selected.size, builds, event);
    assert.equal(entries.length, builds, event);
    assert.equal(new Set(matrix.builds.map(({ site }) => site)).size, matrix.builds.length, event);
    assert.deepEqual([matrix.ai.length, matrix.io.length, matrix.app.length], counts, event);
    for (const site of Object.keys(ALL)) {
      for (const { config, shared } of matrix[site]) {
        const artifact = selected.get(`${site}-${config.id}`);
        assert.deepEqual(artifact, shared ? config : undefined);
      }
    }
  }
  const aiOnly = browserMatrices('pull_request', sitesFor(['apps/ai/src/install/guides.ts']));
  assert.deepEqual(aiOnly.builds, []);
  assert.equal(aiOnly.ai.length, 5);
  assert.deepEqual(browserMatrices('pull_request', sitesFor(['README.md'])).builds, []);
});

test('an .ai-only main push skips .io and .app, including when compared against the actual previous tree', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'changed-sites-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: 'CI fixture', GIT_AUTHOR_EMAIL: 'fixture@example.invalid',
    GIT_COMMITTER_NAME: 'CI fixture', GIT_COMMITTER_EMAIL: 'fixture@example.invalid',
  };
  const git = (...args) => execFileSync('git', args, { cwd, env, encoding: 'utf8' }).trim();
  const script = fileURLToPath(new URL('./changed-sites.mjs', import.meta.url));
  const push = (base, head) => Object.fromEntries(execFileSync(process.execPath, [script, base, head, 'push'], { cwd, encoding: 'utf8' })
    .trim().split('\n').map((line) => line.split(/=(.*)/s, 2)));
  const commit = (path, parent) => {
    const target = join(cwd, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, path);
    git('add', path);
    return git('commit-tree', git('write-tree'), ...(parent ? ['-p', parent] : []), '-m', path);
  };
  git('init', '-q');
  const base = commit('README.md');
  const ai = commit('apps/ai/src/install/guides.ts', base);
  assert.equal(push(base, ai).aiOnly, 'true');
  assert.equal(push(base, ai).io, 'false');
  assert.equal(push(base, ai).app, 'false');
  git('read-tree', base);
  const other = commit('apps/io/src/index.ts', base);
  assert.equal(push(other, ai).aiOnly, 'false');
  assert.equal(push(other, ai).io, 'true');
  assert.equal(push(other, ai).app, 'true');
});
