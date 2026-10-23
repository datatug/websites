/**
 * Checks on the platform home preview page (/directions/platform/index.html):
 * built only in PREVIEW_ROUTES=1 builds (Task 11).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { appHomeUrl } from '@datatug/site-kit/ecosystem';
import { builtAppOrigin } from './app-origin.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const previewFile = join(dist, 'directions', 'platform', 'index.html');
const present = existsSync(previewFile);

if (!present && process.env.PREVIEW_ROUTES === '1') {
  throw new Error('the preview build has no /directions/platform/ page: build with PREVIEW_ROUTES=1 before running these tests');
}
const opts = { skip: present ? false : 'not a preview build (PREVIEW_ROUTES=1 pnpm build)' };

const APP_ORIGIN = existsSync(dist) ? builtAppOrigin(dist) : 'https://datatug.app';
const html = () => readFileSync(previewFile, 'utf8');

test('the platform preview page is noindex and private', opts, () => {
  const page = html();
  assert.match(page, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(page, /class="preview-switcher"/);
});

test('the platform preview carries the one-line install command and docs links at the top', opts, () => {
  const page = html();
  assert.match(page, /curl -fsSL https:\/\/datatug\.app\/install\/get-cli \| sh/);
  assert.match(page, /href="\/docs"/);
  assert.match(page, /href="\/install\/"/);
});

test('the platform preview carries the three ways in (interfaces)', opts, () => {
  const page = html();
  assert.match(page, /Terminal UI &amp; CLI|Terminal UI & CLI/);
  assert.match(page, /Integrated into your AI agent/);
  assert.match(page, /Model Context Protocol/);
  assert.match(page, /Claude Code skills/);
  assert.match(page, /DataTug\.app/);

  // Link destinations
  assert.match(page, /href="\/apps\/cli\/"/);
  assert.match(page, /href="\/docs\/integrations\/mcp"/);
  assert.match(page, /href="https:\/\/datatug\.ai\/skills\/"/);
  assert.match(page, /href="\/docs\/integrations\/skills-claude-code"/);
  assert.match(page, new RegExp(`href="${appHomeUrl(APP_ORIGIN)}"`));
});

test('the platform preview carries the three open formats and one unified registry', opts, () => {
  const page = html();
  assert.match(page, /Git-native projects/i);
  assert.match(page, /TugQL query language/i);
  assert.match(page, /MeaningGraph registry/i);
  assert.match(page, /ModelSpec remains the supported logical model format/);
  assert.match(page, /semantic links are optional/);
});

test('the platform preview features Incidentius as built on DataTug', opts, () => {
  const page = html();
  assert.match(page, /Incidentius/);
  assert.match(page, /href="https:\/\/incidentius\.com"/);
  assert.match(page, /Where Incidentius Stands/);
});

test('the platform preview features inGitDB, DALgo, and SpecScore as open-source substrate', opts, () => {
  const page = html();
  assert.match(page, /inGitDB/);
  assert.match(page, /href="https:\/\/ingitdb\.com\/"/);
  assert.match(page, /DALgo/);
  assert.match(page, /href="https:\/\/dalgo\.io\/"/);
  assert.match(page, /SpecScore/);
  assert.match(page, /href="https:\/\/specscore\.md\/"/);
  assert.match(page, /href="\/built-with\/"/);
});

test('the platform preview carries a prominent link to the product DataTug.app', opts, () => {
  const page = html();
  assert.match(page, new RegExp(`href="${appHomeUrl(APP_ORIGIN)}"`));
  assert.match(page, /Open DataTug\.app/);
});
