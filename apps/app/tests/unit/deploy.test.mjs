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

/** The routes that are always there. The bare root, `datatug.app/`, is the one optional route: the root can be given back to the app (see below). */
const ALWAYS = ['datatug.app/en', 'datatug.app/en/*', 'datatug.app/favicon.ico', 'datatug.app/favicon.svg', 'datatug.app/robots.txt', 'datatug.app/ru', 'datatug.app/ru/*', 'datatug.app/static/*'];
const ROOT_ROUTE = 'datatug.app/';

test('the routes are the landing\'s paths on the datatug.app zone, and nothing that would take a path of the app', () => {
  const patterns = wrangler.routes.map((r) => r.pattern).sort();
  const hasRoot = patterns.includes(ROOT_ROUTE);
  // the routes are pinned, with ONE optional member: giving the root back to the app removes `datatug.app/` from wrangler.jsonc and needs no edit here
  assert.deepEqual(patterns, hasRoot ? [ROOT_ROUTE, ...ALWAYS].sort() : ALWAYS);
  for (const r of wrangler.routes) assert.equal(r.zone_name, 'datatug.app', r.pattern);
  for (const r of wrangler.routes) assert.doesNotMatch(r.pattern, /\?/, 'a Cloudflare route may not contain a query string');
  // the bare root is an exact route (it misses `/?utm_source=…`, which still reaches the app); `datatug.app/*` is the whole domain, the app's
  assert.ok(!wrangler.routes.some((r) => r.pattern === 'datatug.app/*' || r.pattern === 'datatug.app'));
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

/** The flags of the smoke test, from the `smoke-command:` line of the workflow (comments skipped). */
function smokeCommand() {
  const line = workflow.split('\n').filter((l) => !l.trim().startsWith('#')).find((l) => /^\s*smoke-command:/.test(l));
  assert.ok(line, 'deploy-app.yml has a smoke-command');
  const tokens = line.replace(/^\s*smoke-command:\s*/, '').trim().split(/\s+/);
  assert.deepEqual(tokens.slice(0, 3), ['node', 'scripts/post-deploy-smoke.mjs', 'https://datatug.app'], 'the landing\'s smoke test, against the domain');
  const flags = tokens.slice(3);
  return { flags: new Set(flags.filter((t) => t.startsWith('--'))), all: flags };
}
const SMOKE_FLAGS = ['--bare-root-is-landing', '--root-is-landing', '--root-fallback', '--locale-slash', '--pages-redirects', '--www', '--indexable'];
const SMOKE_VALUE_FLAGS = ['--attempts', '--delay', '--timeout', '--deadline'];

test('deploy-app.yml: a verify job (check, build, test) and then the same pinned reusable deploy as datatug.io, from apps/app, with the landing\'s smoke test', () => {
  for (const step of ['pnpm --filter datatug-app-landing check', 'pnpm --filter datatug-app-landing build', 'pnpm --filter datatug-app-landing test']) assert.ok(workflow.includes(step), step);
  const io = read('../../../../.github/workflows/deploy-io.yml');
  const pin = (text) => text.match(/uses: (sneat-co\/cicd\/\.github\/workflows\/cf-deploy\.yml@[0-9a-f]{40})/)?.[1];
  assert.ok(pin(workflow), 'the reusable workflow is pinned by commit');
  assert.equal(pin(workflow), pin(io), 'the same commit deploy-io.yml uses');
  assert.match(workflow, /working-directory: apps\/app\n/);
  assert.match(workflow, /needs: verify/);
  smokeCommand();
});

test('the smoke command agrees with the routes: the bare root is expected to be the landing exactly when the route datatug.app/ exists', () => {
  // Not one frozen state: giving the root back to the app removes the route and the flag, in one commit, and this test follows.
  const hasRoot = wrangler.routes.some((r) => r.pattern === ROOT_ROUTE);
  const { flags } = smokeCommand();
  assert.equal(flags.has('--bare-root-is-landing'), hasRoot, hasRoot ? 'the route datatug.app/ is there: the smoke test must require the landing on the bare root (--bare-root-is-landing)' : 'no route datatug.app/: the bare root is the app\'s again, so --bare-root-is-landing must go');
});

test('the smoke command uses only flags the smoke test knows; the query-string root and the zone-rule flags are allowed with or without the root route, but the two root alternatives are not both', () => {
  const { flags, all } = smokeCommand();
  for (const f of flags) assert.ok([...SMOKE_FLAGS, ...SMOKE_VALUE_FLAGS].includes(f), `unknown smoke flag ${f}`);
  // a number flag takes a POSITIVE number (`--attempts 0` would pass the smoke test without one request); --attempts and --delay are whole numbers
  for (const f of SMOKE_VALUE_FLAGS) {
    if (!flags.has(f)) continue;
    const v = all[all.indexOf(f) + 1] ?? '';
    const whole = f === '--attempts' || f === '--delay';
    assert.match(v, whole ? /^[1-9]\d*$/ : /^(?=.*[1-9])\d+(\.\d+)?$/, `${f} takes a positive ${whole ? 'whole number' : 'number'}, got "${v}"`);
  }
  assert.ok(!(flags.has('--root-is-landing') && flags.has('--root-fallback')), '--root-is-landing and --root-fallback are alternatives');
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

// ---- the pricing page's build variable: moved with the page from datatug.io's deploy to this one ----

/**
 * What datatug.io's deploy passed its build before the page moved (origin/main 7a07eb58, .github/workflows/deploy-io.yml): ONE build variable,
 *   PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED = ${{ vars.DATATUG_PRO_CHECKOUT_ENABLED == '1' && '1' || '0' }}
 * in the verify job's env and in the deploy job's build-command, and the Cloudflare account id and API token. The live Pro Subscribe button opens only for the exact value '1'; the
 * expression writes '1' only when the repository variable is exactly '1'. This test is the proof that this deploy passes the page the same variable, from the same repository variable,
 * in the same words; the lead checks that the repository variable exists and what it holds (nothing in this repository can read it).
 */
const ARM_EXPRESSION = "${{ vars.DATATUG_PRO_CHECKOUT_ENABLED == '1' && '1' || '0' }}";
const io = read('../../../../.github/workflows/deploy-io.yml');
const uncommented = (text) => text.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
const referenced = (text) => [...new Set([...uncommented(text).matchAll(/\b(vars|secrets)\.([A-Z][A-Z0-9_]*)/g)].map((m) => `${m[1]}.${m[2]}`))].sort();

test('deploy-app.yml passes the pricing page the build variable datatug.io\'s deploy passed it: same name, same repository variable, same expression, in the verify job and in the deployed build', () => {
  const text = uncommented(workflow);
  assert.ok(text.includes(`PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: ${ARM_EXPRESSION}\n`), 'the verify job\'s env');
  const buildCommand = text.split('\n').find((l) => /^\s*build-command:/.test(l));
  assert.ok(buildCommand.includes(`PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED=${ARM_EXPRESSION}`), 'the deployed build');
  assert.equal(buildCommand.match(/PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED=/g).length, 1);
  // and the build flags that were there stay as they were
  assert.match(buildCommand, /PUBLIC_DEMO_LIVE=false PUBLIC_DEMO_PROJECT_LIVE=false PUBLIC_SITE_INDEXABLE=false /);
  assert.match(buildCommand, / pnpm build$/);
});

test('the repository variables and secrets the two deploys name are the same set: the account id, the API token and the one pricing variable (nothing else is read)', () => {
  const expected = ['secrets.CLOUDFLARE_API_TOKEN', 'vars.CLOUDFLARE_ACCOUNT_ID', 'vars.DATATUG_PRO_CHECKOUT_ENABLED'];
  assert.deepEqual(referenced(workflow), expected, 'deploy-app.yml');
  // datatug.io\'s deploy named the same three before the move; its build has nothing that reads the pricing variable now, so it names two
  assert.deepEqual(referenced(io), ['secrets.CLOUDFLARE_API_TOKEN', 'vars.CLOUDFLARE_ACCOUNT_ID'], 'deploy-io.yml');
  assert.ok(!uncommented(io).includes('PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED'), 'datatug.io\'s build no longer receives the pricing variable');
});

test('nothing but the pricing page reads the pricing variable, and it reads exactly PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED === \'1\' (the build variables the page can see are the one this deploy passes)', () => {
  const read2 = (rel) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8');
  const kit = read2('../../../../packages/site-kit/src/pricing/checkout-handoff.mjs');
  assert.match(kit, /env\?\.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED !== '1'/);
  // the other PUBLIC_DATATUG_* names in the checkout configuration (API origin, Firebase) belong to a function nothing calls (checkoutConfig); no site build passes them
  for (const name of ['PUBLIC_DATATUG_API_ORIGIN', 'PUBLIC_DATATUG_PLAN_API_ORIGIN', 'PUBLIC_DATATUG_FIREBASE_API_KEY', 'PUBLIC_DATATUG_CHECKOUT_MODE']) {
    assert.ok(!uncommented(workflow).includes(name) && !uncommented(io).includes(name), name);
  }
});
