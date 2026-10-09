/**
 * The Worker's routes and the deploy workflow are what put this site on datatug.app, next to an app that answers every other
 * path with status 200. A wrong route is invisible until it is live, so they are pinned here.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const read = (rel) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
/** wrangler.jsonc: JSON with whole-line comments. */
const wrangler = JSON.parse(read('../../wrangler.jsonc').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));

test('the Worker is a static one named datatug-app-landing: assets from ./dist, no script, no workers.dev, no preview URLs', () => {
  assert.equal(wrangler.name, 'datatug-app-landing');
  assert.equal(wrangler.main, undefined, 'no worker script: it would run in front of the pages');
  assert.deepEqual(wrangler.assets, { directory: './dist', html_handling: 'auto-trailing-slash', not_found_handling: '404-page' });
  assert.equal(wrangler.workers_dev, false);
  assert.equal(wrangler.preview_urls, false);
});

test('the routes are the landing\'s paths on the datatug.app zone, and nothing that would take a path of the app', () => {
  assert.deepEqual(
    wrangler.routes.map((r) => r.pattern).sort(),
    ['datatug.app/en', 'datatug.app/en/*', 'datatug.app/favicon.ico', 'datatug.app/favicon.svg', 'datatug.app/robots.txt', 'datatug.app/ru', 'datatug.app/ru/*', 'datatug.app/static/*'],
  );
  for (const r of wrangler.routes) assert.equal(r.zone_name, 'datatug.app', r.pattern);
  for (const r of wrangler.routes) assert.doesNotMatch(r.pattern, /\?/, 'a Cloudflare route may not contain a query string');
  // the root is not a route: an exact `datatug.app/` misses `/?utm_source=…`, and `datatug.app/*` is the whole domain, the app's
  assert.ok(!wrangler.routes.some((r) => r.pattern === 'datatug.app/' || r.pattern === 'datatug.app/*' || r.pattern === 'datatug.app'));
  assert.ok(!('custom_domain' in wrangler) && !wrangler.routes.some((r) => r.custom_domain), 'a custom domain would take the whole hostname from the app');
});

test('every locale the site builds has both its wildcard route and its exact one (a locale that is not routed is answered by the app)', async () => {
  const { LOCALES } = await import('../../locales.mjs');
  const patterns = wrangler.routes.map((r) => r.pattern);
  for (const l of LOCALES) for (const p of [`datatug.app/${l}`, `datatug.app/${l}/*`]) assert.ok(patterns.includes(p), p);
});

const workflow = read('../../../../.github/workflows/deploy-app.yml');
const build = read('../../../../.github/workflows/build.yml');

test('deploy-app.yml: on a push to main for this site and what it is built from, or by hand; no schedule; nothing by default; its own concurrency group', () => {
  assert.match(workflow, /^on:\n  workflow_dispatch:\n  push:\n    branches: \[main\]\n    paths:\n/m);
  for (const p of ['apps/app/**', 'packages/site-kit/**', 'package.json', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', '.github/workflows/deploy-app.yml']) assert.ok(workflow.includes(`      - ${p}\n`), p);
  assert.doesNotMatch(workflow, /^\s*schedule:|cron:/m);
  assert.match(workflow, /^permissions: \{\}$/m);
  assert.match(workflow, /group: deploy-datatug-app-landing\n\s+cancel-in-progress: false/);
});

test('deploy-app.yml: a verify job (check, build, test) and then the same pinned reusable deploy as datatug.io, from apps/app, with the landing\'s smoke test and not yet the root flag', () => {
  for (const step of ['pnpm --filter datatug-app-landing check', 'pnpm --filter datatug-app-landing build', 'pnpm --filter datatug-app-landing test']) assert.ok(workflow.includes(step), step);
  const io = read('../../../../.github/workflows/deploy-io.yml');
  const pin = (text) => text.match(/uses: (sneat-co\/cicd\/\.github\/workflows\/cf-deploy\.yml@[0-9a-f]{40})/)?.[1];
  assert.ok(pin(workflow), 'the reusable workflow is pinned by commit');
  assert.equal(pin(workflow), pin(io), 'the same commit deploy-io.yml uses');
  assert.match(workflow, /working-directory: apps\/app\n/);
  assert.match(workflow, /needs: verify/);
  assert.match(workflow, /smoke-command: node scripts\/post-deploy-smoke\.mjs https:\/\/datatug\.app --bare-root-is-landing\n/);
  assert.doesNotMatch(workflow.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n'), /(^|\s)--root-is-landing(\s|$)/m, 'the query-string root (--root-is-landing) is switched on when a zone rule exists');
});

test('every action in the workflows is pinned by commit, and every job has least-privilege permissions', () => {
  for (const [name, text] of [['deploy-app.yml', workflow], ['build.yml', build]]) {
    for (const m of text.matchAll(/^\s*(?:- )?uses: (\S+)/gm)) assert.match(m[1], /@[0-9a-f]{40}$/, `${name}: ${m[1]}`);
  }
  assert.match(workflow, /verify:[\s\S]*?permissions:\n      contents: read/);
  assert.match(workflow, /deploy:[\s\S]*?permissions:\n      contents: read/);
});

test('build.yml checks, builds and tests the landing, records its hand-off markup, and runs its browser tests in each build mode', () => {
  for (const step of ['pnpm --filter datatug-app-landing check', 'pnpm --filter datatug-app-landing build', 'pnpm --filter datatug-app-landing expect-build', 'pnpm --filter datatug-app-landing test:e2e', 'pnpm --filter datatug-app-landing exec playwright install --with-deps chromium']) assert.ok(build.includes(step), step);
  assert.match(build, /e2e-app:\n\s+name: e2e datatug\.app landing/);
  for (const name of ['fallback', 'live demo', 'live demo, project chat', 'indexable']) assert.ok(build.includes(`name: "${name}"`), name);
});
