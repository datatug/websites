import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sitesFor } from './changed-sites.mjs';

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
});
