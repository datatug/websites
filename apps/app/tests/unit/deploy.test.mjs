/**
 * The Worker's routes and the deploy workflow are what put this site on datatug.app, next to an app that answers every other
 * path with status 200. A wrong route is invisible until it is live, so they are pinned here.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { browserMatrices } from '../../../../.github/scripts/changed-sites.mjs';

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

const ALWAYS = [
  'datatug.app/.well-known/*',
  'datatug.app/de',
  'datatug.app/de/*',
  // exact: bare /demo only (dist/_redirects sends it to /en/demo/); /demo?…, /demo/start and the rest of /demo/… stay the app's
  'datatug.app/demo',
  // exact: the Incident Replay landing's bare logical entry only (dist/_redirects sends it to /en/features/incident-replay/);
  // its query-bearing, trailing-slash and subpath variants stay the app's, and there is no /features/* wildcard
  'datatug.app/features/incident-replay',
  // exact: bare /pain-points only (dist/_redirects sends it to /en/pain-points/)
  'datatug.app/pain-points',
  'datatug.app/en',
  'datatug.app/en/*',
  'datatug.app/es',
  'datatug.app/es/*',
  'datatug.app/favicon.ico',
  'datatug.app/favicon.svg',
  'datatug.app/fr',
  'datatug.app/fr/*',
  // exact: the CLI scripts at the root (founder 2026-11-04); never a wildcard, every other root path is the app's
  'datatug.app/get-cli',
  'datatug.app/get-cli.ps1',
  // the installers' previous home: two 301s to the root (dist/_redirects) and a plain-text 404 for any other miss
  'datatug.app/install/*',
  'datatug.app/it',
  'datatug.app/it/*',
  'datatug.app/ja',
  'datatug.app/ja/*',
  'datatug.app/ko',
  'datatug.app/ko/*',
  // exact: plain-text /llms.txt (public/llms.txt). Without it the app shell answers that path with status 200.
  'datatug.app/llms.txt',
  'datatug.app/pl',
  'datatug.app/pl/*',
  'datatug.app/pt-br',
  'datatug.app/pt-br/*',
  'datatug.app/robots.txt',
  'datatug.app/ru',
  'datatug.app/ru/*',
  'datatug.app/run-cli',
  'datatug.app/run-cli.ps1',
  'datatug.app/sitemap*',
  'datatug.app/static/*',
  'datatug.app/tr',
  'datatug.app/tr/*',
  'datatug.app/uk',
  'datatug.app/uk/*',
  'datatug.app/zh-cn',
  'datatug.app/zh-cn/*',
  'datatug.app/zh-tw',
  'datatug.app/zh-tw/*',
];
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
const landingMatrix = browserMatrices('pull_request', { app: true, focus: true }).app;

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
  // a `${{ ... }}` expression has spaces of its own: it is one token (and returned as such)
  const expressions = [];
  const tokens = line.replace(/^\s*smoke-command:\s*/, '').trim().replace(/\$\{\{[^}]*\}\}/g, (e) => `EXPR${expressions.push(e) - 1}`).split(/\s+/);
  assert.deepEqual(tokens.slice(0, 3), ['node', 'scripts/post-deploy-smoke.mjs', 'https://datatug.app'], 'the landing\'s smoke test, against the domain');
  const flags = tokens.slice(3);
  return { flags: new Set(flags.filter((t) => t.startsWith('--'))), all: flags, expressions };
}
const SMOKE_FLAGS = ['--pro-checkout', '--bare-root-is-landing', '--root-is-landing', '--root-fallback', '--locale-slash', '--pages-redirects', '--www', '--demo', '--indexable'];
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
  // A repository-local composite action (./.github/actions/<name>) is pinned by this commit; the actions it uses are checked too.
  const local = new Set();
  for (const [name, text] of [['deploy-app.yml', workflow], ['build.yml', build]]) {
    for (const m of text.matchAll(/^\s*(?:- )?uses: (\S+)/gm)) {
      if (m[1].startsWith('./.github/actions/')) local.add(m[1]);
      else assert.match(m[1], /@[0-9a-f]{40}$/, `${name}: ${m[1]}`);
    }
  }
  for (const path of local) {
    const text = read(`../../../../${path.slice(2)}/action.yml`);
    for (const m of text.matchAll(/^\s*(?:- )?uses: (\S+)/gm)) assert.match(m[1], /@[0-9a-f]{40}$/, `${path}: ${m[1]}`);
  }
  assert.match(workflow, /verify:[\s\S]*?permissions:\n      contents: read/);
  assert.match(workflow, /deploy:[\s\S]*?permissions:\n      contents: read/);
});

test('build.yml checks, builds and tests the landing, records its hand-off markup, and runs its browser tests in each build mode', () => {
  for (const step of ['pnpm --filter datatug-app-landing check', 'pnpm --filter datatug-app-landing build', 'pnpm --filter datatug-app-landing expect-build', 'pnpm --filter datatug-app-landing test:e2e', 'uses: ./.github/actions/playwright-chromium\n        with: { package: datatug-app-landing }']) assert.ok(build.includes(step), step);
  assert.ok(read('../../../../.github/actions/playwright-chromium/action.yml').includes('pnpm --filter "$PACKAGE" exec playwright install --with-deps chromium'));
  assert.match(build, /e2e-app:\n\s+name: e2e datatug\.app landing/);
  for (const name of ['fallback', 'live demo', 'live demo, project chat', 'indexable']) assert.ok(landingMatrix.some(({ config }) => config.name === name), name);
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
  assert.match(buildCommand, /PUBLIC_DEMO_LIVE=false PUBLIC_DEMO_PROJECT_LIVE=false PUBLIC_SITE_INDEXABLE=true /);
  assert.match(buildCommand, / pnpm build$/);
});

test('the repository variables and secrets the two deploys name are the same set: the account id, the API token and the one pricing variable (nothing else is read)', () => {
  const expected = ['secrets.CLOUDFLARE_API_TOKEN', 'vars.CLOUDFLARE_ACCOUNT_ID', 'vars.DATATUG_BUSINESS_CHECKOUT_ENABLED', 'vars.DATATUG_PRO_CHECKOUT_ENABLED'];
  assert.deepEqual(referenced(workflow), expected, 'deploy-app.yml');
  // datatug.io\'s deploy named the same three before the move; its build has nothing that reads the pricing variable now, so it names two
  // ... and now names the repository variable once more, in its gate, as the EXPECTATION only (below)
  assert.deepEqual(referenced(io), ['secrets.CLOUDFLARE_API_TOKEN', 'vars.CLOUDFLARE_ACCOUNT_ID', 'vars.DATATUG_PRO_CHECKOUT_ENABLED'], 'deploy-io.yml');
  assert.ok(!uncommented(io).includes('PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED'), 'datatug.io\'s build no longer receives the pricing variable');
});

test('no workflow sets PUBLIC_DATATUG_APP_URL: the pricing page\'s checkout addresses always lead to https://datatug.app (a build that set it would send buyers to another origin)', () => {
  const dir = fileURLToPath(new URL('../../../../.github/workflows/', import.meta.url));
  const files = readdirSync(dir).filter((f) => /\.ya?ml$/.test(f));
  assert.ok(files.includes('deploy-app.yml') && files.includes('deploy-io.yml') && files.includes('build.yml'));
  for (const f of files) assert.ok(!uncommented(readFileSync(dir + f, 'utf8')).includes('PUBLIC_DATATUG_APP_URL'), f);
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

// ---- the switch for live payments: never a default (verify job), told to the smoke test, and the gate in front of datatug.io's deploy ----

/** The text of one job of a workflow (from `  name:` to the next job or the end). */
function job(text, name) {
  const body = uncommented(text).split(new RegExp(`^  ${name}:\\n`, 'm'))[1];
  assert.ok(body !== undefined, `job ${name}`);
  return body.split(/^  [a-z][\w-]*:\n/m)[0];
}

test('deploy-app.yml: the verify job fails first unless the variable is exactly 0 or 1, and after the build checks and records what the build holds', () => {
  const verify = job(workflow, 'verify');
  const steps = verify.split(/^      - /m).slice(1);
  const at = (needle) => steps.findIndex((st) => st.includes(needle));
  const guard = at('checkout-state.mjs expect');
  assert.ok(guard >= 0 && guard < at('pnpm install'), 'the guard runs before anything is installed or built');
  assert.ok(guard < at('pnpm --filter datatug-app-landing build'));
  // the variable reaches the script as an environment variable, never in the command line
  const env = `DATATUG_PRO_CHECKOUT_ENABLED: \${{ vars.DATATUG_PRO_CHECKOUT_ENABLED }}`;
  assert.ok(steps[guard].includes(env), 'the guard reads the repository variable as it is (no default, no coercion)');
  const built = at('checkout-state.mjs built');
  assert.ok(built > at('pnpm --filter datatug-app-landing build') && built > at('expect-build'), 'after the build');
  assert.ok(steps[built].includes(env));
});

test('deploy-app.yml: the smoke test is told the expected state from the same variable, in the same words as the build', () => {
  const { flags, all, expressions } = smokeCommand();
  assert.ok(flags.has('--pro-checkout'));
  const expression = expressions[Number(all[all.indexOf('--pro-checkout') + 1].replace('EXPR', ''))];
  // 'open' only for the exact value '1', exactly as the build's expression writes '1' only for '1'
  assert.equal(expression, "${{ vars.DATATUG_PRO_CHECKOUT_ENABLED == '1' && 'open' || 'closed' }}");
  assert.equal(expressions.length, 1);
});

test('deploy-io.yml: a gate between verify and deploy, and the deploy needs it; the reusable deploy is untouched and datatug.io\'s build never sees the variable', () => {
  const text = uncommented(io);
  const gate = job(io, 'gate');
  assert.match(gate, /^    needs: verify$/m, 'the gate comes after verify');
  assert.match(job(io, 'deploy'), /^    needs: \[verify, gate\]$/m, 'nothing deploys before the gate has passed');
  assert.doesNotMatch(gate, /uses: sneat-co\/cicd/, 'the gate is not the reusable deploy');
  assert.match(gate, /run: node apps\/io\/scripts\/await-landing-pricing\.mjs$/m);
  assert.match(gate, /timeout-minutes: 15/, 'a bounded job: the script waits 10 minutes at most');
  // the variable: the gate\'s expectation only (one environment variable of one step), nowhere else in the file
  assert.equal(text.match(/DATATUG_PRO_CHECKOUT_ENABLED/g).length, 2, 'the name of the environment variable and the variable it reads, once');
  assert.ok(gate.includes('DATATUG_PRO_CHECKOUT_ENABLED: ${{ vars.DATATUG_PRO_CHECKOUT_ENABLED }}'));
  assert.ok(!job(io, 'verify').includes('DATATUG_PRO_CHECKOUT_ENABLED'));
  assert.ok(!job(io, 'deploy').includes('DATATUG_PRO_CHECKOUT_ENABLED'));
  // The showcase switch belongs only to datatug.io and must match in the verify and deploy builds.
  assert.match(job(io, 'deploy'), /smoke-command: node scripts\/post-deploy-smoke\.mjs https:\/\/datatug\.io$/m);
  assert.match(job(io, 'verify'), /- run: PUBLIC_VISUAL_SHOWCASE_LIVE=1 pnpm --filter datatug-io build$/m);
  assert.match(job(io, 'deploy'), /working-directory: apps\/io\n\s+build-command: PUBLIC_VISUAL_SHOWCASE_LIVE=1 pnpm build\n/);
  // and the comments say why (they are what the next person reads before removing it)
  assert.match(io, /Why the gate/);
});


test('Business deploy arm is separate, dormant by default, and identical in verify and deploy builds', () => {
  const expression = "${{ vars.DATATUG_BUSINESS_CHECKOUT_ENABLED == '1' && '1' || '0' }}";
  const text = uncommented(workflow);
  assert.ok(text.includes(`PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED: ${expression}\n`));
  assert.ok(text.includes(`PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED=${expression} `));
  assert.equal(text.match(/DATATUG_BUSINESS_CHECKOUT_ENABLED: \$\{\{ vars.DATATUG_BUSINESS_CHECKOUT_ENABLED \|\| '0' \}\}/g)?.length, 2, 'expect and built guards both receive explicit dormant default');
});


test('the existing armed browser matrix also exercises Business, without another CI job', () => {
  const configs = new Set(landingMatrix.map(({ config }) => config));
  const armed = [...configs].filter(({ armed, businessArmed }) => armed === '1' || businessArmed === '1');
  assert.deepEqual(armed.map(({ name, armed, businessArmed }) => ({ name, armed, businessArmed })), [
    { name: 'pro checkout armed', armed: '1', businessArmed: '1' },
  ]);
  assert.ok(build.includes('PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED: ${{ matrix.config.businessArmed }}'));
});


test('deployment and build matrices test existing output without rebuilding its mode', () => {
  const appPackage = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  assert.equal(appPackage.scripts['test:built'], 'node --test "tests/unit/*.test.mjs"');
  assert.match(appPackage.scripts.test, /^astro build && /);
  const deployment = readFileSync(new URL('../../../../.github/workflows/deploy-app.yml', import.meta.url), 'utf8');
  const ci = readFileSync(new URL('../../../../.github/workflows/build.yml', import.meta.url), 'utf8');
  assert.match(deployment, /run: pnpm --filter datatug-app-landing test:built/);
  for (const yaml of [deployment, ci]) assert.doesNotMatch(yaml, /run: pnpm --filter datatug-app-landing test\n/);
  assert.match(ci, /run: pnpm test:built/);
});
