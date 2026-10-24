/**
 * What the declared zone rules DO to an address, not what their requests look like. The script has not run against the live zone, and a rule that
 * redirects /en to /en, or www to www, or the apex host to itself, would take the app, the sign-in and the checkout down: these tests walk the rules over a
 * table of addresses with a small evaluator (rule-eval.mjs, which throws on any expression form it does not know), and show that the four breakages the
 * review of pull request 77 tried now fail.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { PAGES } from '../../scripts/zone-config.mjs';
import { declaredRules } from '../../scripts/zone-rules.mjs';
import { UnknownForm, matches, parseAddress, resolve } from './rule-eval.mjs';

/** The rules of a configuration: the `root` rewrite, or the `root-fallback` redirect (never both), plus the other four groups. */
const configs = {
  'root (the rewrite)': ['root', 'locale-slash', 'pages', 'www', 'demo'],
  'root-fallback (the redirect)': ['root-fallback', 'locale-slash', 'pages', 'www', 'demo'],
};
const rulesOf = (groups, all = declaredRules()) => all.filter((r) => groups.includes(r.group));

const APEX = 'datatug.app';
const WWW = 'www.datatug.app';
const DEMO = 'demo.datatug.app';
const TO_DEMO = (q = '') => ({ kind: 'redirect', location: `https://${APEX}/demo/start${q}`, status: 302 });
const at = (address, host) => parseAddress(address, host);
const LANDING = (p) => ({ kind: 'redirect', location: `https://${APEX}${p}`, status: 301 });
const NONE = { kind: 'none' };
const ONE_OF = (...o) => o;

/** [address, host, what each configuration does]. Redirect locations are what the browser is sent to (query string kept). */
const TABLE = [
  ['/', APEX, { root: { kind: 'rewrite', path: '/en/' }, fallback: NONE }],
  ['/?utm_source=x', APEX, { root: { kind: 'rewrite', path: '/en/' }, fallback: LANDING('/en/?utm_source=x') }],
  ['/en', APEX, LANDING('/en/')],
  ['/en?x=1', APEX, LANDING('/en/?x=1')],
  ['/ru', APEX, LANDING('/ru/')],
  ['/ru?x=1', APEX, LANDING('/ru/?x=1')],
  ['/terms', APEX, LANDING('/en/terms/')],
  ['/terms/', APEX, LANDING('/en/terms/')],
  ['/terms?x=1', APEX, LANDING('/en/terms/?x=1')],
  ['/privacy', APEX, LANDING('/en/privacy/')],
  ['/compare', APEX, LANDING('/en/compare/')],
  ['/pricing', APEX, LANDING('/en/pricing/')],
  ['/pricing/', APEX, LANDING('/en/pricing/')],
  ['/pricing?x=1', APEX, LANDING('/en/pricing/?x=1')],
  ['/pricing/?checkout=test', APEX, LANDING('/en/pricing/?checkout=test')],
  ['/pricing/return?session=abc', APEX, NONE],
  ['/subscribe?plan=pro', APEX, NONE],
  ['/home', APEX, NONE],
  ['/login', APEX, NONE],
  ['/my', APEX, NONE],
  ['/__/auth/handler?apiKey=k&mode=signIn', APEX, NONE],
  ['/__/firebase/init.json', APEX, NONE],
  ['/robots.txt', APEX, NONE],
  ['/favicon.ico', APEX, NONE],
  ['/static/x', APEX, NONE],
  ['/en/', APEX, NONE],
  ['/ru/', APEX, NONE],
  ['/en/terms/', APEX, NONE],
  ['/anything?x=1', WWW, LANDING('/anything?x=1')],
  ['/', WWW, LANDING('/')],
  ['/', DEMO, TO_DEMO()],
  ['/?utm_source=x', DEMO, TO_DEMO('?utm_source=x')],
  ['/anything?x=1', DEMO, TO_DEMO('?x=1')],
  ['/', 'app.incidentius.com', NONE],
  ['/en', 'app.incidentius.com', NONE],
  ['/terms', 'app.incidentius.com', NONE],
  ['/', 'other.datatug.app', NONE],
];
const expectation = (entry, which) => (entry && 'kind' in entry ? entry : entry[which]);

/** The paths of the app (and of the sign-in proxy) that no rule may touch, with and without a query string. */
const APP_PATHS = ['/home', '/login', '/my', '/project/github.com/o/r', '/demo', '/subscribe', '/pricing/return', '/pricing/return/', '/incidents', '/__/auth/handler', '/__/firebase/init.json', '/__/anything'];
const HOSTS = [APEX, WWW, DEMO, 'app.incidentius.com', 'other.datatug.app', 'incidentius.com'];
const PATHS = [...new Set([...TABLE.map(([a]) => a.split('?')[0]), ...APP_PATHS, '/en/', '/ru/', '/en/terms/', '/en/privacy/', '/en/compare/', '/en/pricing/', '/x'])];
const QUERIES = ['', 'x=1'];
const UNIVERSE = HOSTS.flatMap((host) => PATHS.flatMap((path) => QUERIES.map((query) => ({ host, path, query }))));
const WHICH_HOST = { 'root:rewrite': APEX, 'root-fallback:redirect': APEX, 'locale-slash:redirect': APEX, 'www:redirect': WWW, 'demo:redirect': DEMO };
const hostOf = (key) => WHICH_HOST[key] ?? APEX; // the pages rules too

/** Every violation of what the rules must do; empty when they are right. The mutations below must each make it non-empty. */
function violations(rules, config) {
  const out = [];
  const label = (r) => r.key;
  // 1. the table
  for (const [address, host, entry] of TABLE) {
    const want = expectation(entry, config === 'fallback' ? 'fallback' : 'root');
    const got = resolve(rules, at(address, host));
    const simple = (o) => (o.kind === 'redirect' ? { kind: 'redirect', location: o.location, status: o.status } : o.kind === 'rewrite' ? { kind: 'rewrite', path: o.path } : o);
    if (JSON.stringify(simple(got)) !== JSON.stringify(want)) out.push(`${host}${address}: ${JSON.stringify(simple(got))}, expected ${JSON.stringify(want)}`);
  }
  // 2. no loop, and no second hop except www onto the apex rules
  for (const req of UNIVERSE) {
    const hops = [];
    let cur = req;
    for (;;) {
      const o = resolve(rules, cur);
      if (o.kind !== 'redirect') break;
      hops.push(o);
      if (hops.length > 2) break;
      cur = parseAddress(o.location);
    }
    if (hops.length > 2) out.push(`${req.host}${req.path}${req.query && `?${req.query}`}: a redirect loop (${hops.map((h) => h.location).join(' -> ')} ...)`);
    else if (hops.length === 2 && hops[0].rule.key !== 'www:redirect') out.push(`${req.host}${req.path}: a second hop after ${label(hops[0].rule)}`);
    else if (hops.length === 2 && parseAddress(hops[0].location).host !== APEX) out.push(`${req.host}${req.path}: www did not land on the apex`);
  }
  // 3. every rule names its host: it fires on that host and no other; and each one does fire on its own
  for (const r of rules) {
    const host = hostOf(r.key);
    let fired = false;
    for (const req of UNIVERSE) {
      if (!matches(r.expression, req)) continue;
      if (req.host === host) fired = true;
      else out.push(`${label(r)} fires on ${req.host}${req.path}, not only on ${host}`);
    }
    if (!fired) out.push(`${label(r)} never fires on ${host}`);
  }
  // 4. no path of the app (or of the sign-in proxy) is touched by any rule, on the apex
  for (const path of APP_PATHS) {
    for (const query of QUERIES) {
      const o = resolve(rules, { host: APEX, path, query });
      if (o.kind !== 'none') out.push(`${path}${query && `?${query}`} (the app's) is ${o.kind === 'redirect' ? `redirected to ${o.location}` : 'rewritten'} by ${label(o.rule)}`);
    }
  }
  // 5. no two redirect rules fire on one request: the order they are created in cannot matter
  for (const req of UNIVERSE) {
    const firing = rules.filter((r) => r.kind === 'redirect' && matches(r.expression, req)).map(label);
    if (firing.length > 1) out.push(`${req.host}${req.path}: ${firing.join(' and ')} both fire`);
  }
  return out;
}

for (const [name, groups] of Object.entries(configs)) {
  const config = name.startsWith('root-fallback') ? 'fallback' : 'root';
  test(`the rules as declared, ${name}: the table of addresses, no loop, hosts named, the app's paths untouched`, () => {
    assert.deepEqual(violations(rulesOf(groups), config), []);
  });
}

test('the table covers every address the review named', () => {
  const have = new Set(TABLE.map(([a, h]) => `${h}${a.split('?')[0]}`));
  for (const want of ['datatug.app/', 'datatug.app/en', 'datatug.app/ru', 'datatug.app/terms', 'datatug.app/terms/', 'datatug.app/privacy', 'datatug.app/compare', 'datatug.app/pricing', 'datatug.app/pricing/return', 'datatug.app/subscribe', 'datatug.app/home', 'datatug.app/login', 'datatug.app/my', 'datatug.app/__/auth/handler', 'datatug.app/__/firebase/init.json', 'datatug.app/robots.txt', 'datatug.app/static/x', 'www.datatug.app/anything', 'demo.datatug.app/', 'app.incidentius.com/']) {
    assert.ok(have.has(want), want);
  }
  for (const n of PAGES) assert.ok(TABLE.some(([a, h]) => h === APEX && a === `/${n}`), `/${n}`);
});

test('pricing is one of the pages (zone-config.mjs): /pricing goes to /en/pricing/ with its query string kept, and /pricing/return is still the app\'s', () => {
  assert.ok(PAGES.includes('pricing'));
  const rules = declaredRules();
  const rule = rules.find((r) => r.key === 'pages:pricing');
  assert.ok(rule, 'the rule exists');
  assert.equal(rule.action_parameters.from_value.target_url.value, 'https://datatug.app/en/pricing/');
  const want = (a) => resolve(rulesOf(configs['root (the rewrite)'], rules), at(a, APEX));
  assert.equal(want('/pricing?x=1').location, 'https://datatug.app/en/pricing/?x=1');
  assert.equal(want('/pricing/?checkout=test').location, 'https://datatug.app/en/pricing/?checkout=test');
  for (const kept of ['/pricing/return', '/pricing/return?mode=test&session_id=cs_test_a', '/pricing/return/', '/pricing/return/?mode=live', '/pricing/anything', '/pricing.html', '/pricingx']) assert.equal(want(kept).kind, 'none', `${kept} stays the app's`);
  assert.equal(rule.action_parameters.from_value.status_code, 301, 'a permanent redirect');
  assert.equal(rule.action_parameters.from_value.preserve_query_string, true);
});

// ---- the four breakages the review tried: each must now fail ----

const mutate = (key, change) => {
  const rules = declaredRules();
  // a key that matches no rule would change nothing, and the test would pass with no assertion: refuse it here
  if (!rules.some((r) => r.key === key)) throw new Error(`mutation of ${key}: no such rule`);
  return rules.map((r) => (r.key === key ? change(structuredClone(r)) : structuredClone(r)));
};
const targetExpr = (r) => r.action_parameters.from_value.target_url;

const MUTATIONS = {
  'the /en rule redirects /en to /en (the slash is lost)': (rs) => mutate('locale-slash:redirect', (r) => ((targetExpr(r).expression = 'concat("https://datatug.app", http.request.uri.path)'), r)),
  'www redirects to www (a loop)': () => mutate('www:redirect', (r) => ((targetExpr(r).expression = 'concat("https://www.datatug.app", http.request.uri.path)'), r)),
  'the www rule matches the apex host (every request of the app redirects)': () => mutate('www:redirect', (r) => ((r.expression = '(http.host eq "datatug.app")'), r)),
  'the demo rule matches the apex host (every request of the app redirects to the demo)': () => mutate('demo:redirect', (r) => ((r.expression = '(http.host eq "datatug.app")'), r)),
  'the demo rule drops the query string': () => mutate('demo:redirect', (r) => ((r.action_parameters.from_value.preserve_query_string = false), r)),
  'the demo redirects to itself (a loop)': () => mutate('demo:redirect', (r) => ((targetExpr(r).value = 'https://demo.datatug.app/'), r)),
  'root without the host condition': () => mutate('root:rewrite', (r) => ((r.expression = '(http.request.uri.path eq "/")'), r)),
  'pages without the host condition': () => mutate('pages:terms', (r) => ((r.expression = '(http.request.uri.path in {"/terms" "/terms/"})'), r)),
  'a redirect to a page that redirects again (privacy to terms)': () => mutate('pages:privacy', (r) => ((targetExpr(r).value = 'https://datatug.app/terms'), r)),
  'the root-fallback redirect fires without a query string (a loop through /)': () => mutate('root-fallback:redirect', (r) => ((r.expression = '(http.host eq "datatug.app" and http.request.uri.path eq "/")'), (targetExpr(r).value = 'https://datatug.app/'), r)),
  'a rule takes a path of the app (/home)': () => mutate('pages:compare', (r) => ((r.expression = '(http.host eq "datatug.app" and http.request.uri.path in {"/compare" "/home"})'), r)),
  'the sign-in proxy path is caught (/__/auth/handler)': () => mutate('locale-slash:redirect', (r) => ((r.expression = '(http.host eq "datatug.app" and http.request.uri.path in {"/en" "/ru" "/__/auth/handler"})'), r)),
  'a redirect drops the query string': () => mutate('pages:terms', (r) => ((r.action_parameters.from_value.preserve_query_string = false), r)),
  'the redirect is temporary (the table says 301)': () => mutate('pages:terms', (r) => ((r.action_parameters.from_value.status_code = 302), r)),
};

for (const [name, make] of Object.entries(MUTATIONS)) {
  test(`mutation, caught: ${name}`, () => {
    let looked = 0;
    for (const [cfgName, groups] of Object.entries(configs)) {
      const config = cfgName.startsWith('root-fallback') ? 'fallback' : 'root';
      const rules = rulesOf(groups, make());
      // a mutation of a group the configuration does not have changes nothing for it, so look at the configuration that has it
      if (JSON.stringify(rules) === JSON.stringify(rulesOf(groups))) continue;
      looked++;
      assert.notDeepEqual(violations(rules, config), [], `${cfgName}: the mutation went unnoticed`);
    }
    assert.ok(looked >= 1, 'the mutation changed no configuration, so nothing was asserted');
  });
}

test('the evaluator fails loudly on a form it does not know (a new expression cannot slip past the tests)', () => {
  const req = { host: APEX, path: '/', query: '' };
  for (const bad of [
    '(http.host eq "datatug.app" or http.request.uri.path eq "/")',
    '(not http.host eq "datatug.app")',
    '(http.host contains "tug")',
    '(starts_with(http.request.uri.path, "/en"))',
    '(http.request.uri.path matches "^/en")',
    '(http.request.uri.path wildcard "/en*")',
    '(ip.src.country eq "GB")',
    '(http.host eq "datatug.app" and )',
    '(http.host eq "datatug.app"',
    'http.host eq datatug.app',
    '(http.request.uri.path in {})',
  ]) assert.throws(() => matches(bad, req), UnknownForm, bad);
});

test('the probe\'s temporary rule matches its own random path on the apex and nothing else, not the sign-in route', async () => {
  const { main } = await import('../../scripts/zone-rules.mjs');
  // run the real probe against a recording fetch to capture the rule it creates
  let created;
  const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const fetchImpl = async (u, init = {}) => {
    const url = new URL(String(u));
    if (url.host === 'datatug.app') return new Response('<html lang="en"><sneat-datatug-root></sneat-datatug-root></html>', { status: 200, headers: { 'content-type': 'text/html' } });
    const m = init.method ?? 'GET';
    if (url.pathname.endsWith('/zones')) return json(200, { success: true, result: [{ id: 'z', name: 'datatug.app' }] });
    if (m === 'GET') return json(404, { success: false, errors: [{ code: 10003, message: 'none' }], result: null });
    const body = JSON.parse(init.body);
    if (url.pathname.endsWith('/rulesets')) {
      created = body.rules[0];
      return json(200, { success: true, result: { id: 'rs', rules: [{ ...created, id: 'r1' }] } });
    }
    return json(200, { success: true, result: { id: 'rs', rules: [] } });
  };
  await main(['probe', '--probe-seconds', '1'], { env: { CLOUDFLARE_API_TOKEN: 't' }, fetch: fetchImpl, sleep: async () => {}, now: (() => { let t = 0; return () => (t += 1000); })(), out: () => {}, err: () => {}, random: () => 'abc123' });
  assert.ok(created, 'the probe created a rule');
  const path = '/__zone-rule-probe-abc123';
  assert.ok(matches(created.expression, { host: APEX, path, query: '' }));
  assert.ok(matches(created.expression, { host: APEX, path, query: 'x=1' }));
  for (const other of [{ host: WWW, path }, { host: 'app.incidentius.com', path }, ...APP_PATHS.map((p) => ({ host: APEX, path: p })), { host: APEX, path: '/' }, { host: APEX, path: `${path}x` }]) {
    assert.ok(!matches(created.expression, { ...other, query: '' }), `${other.host}${other.path}`);
  }
});

test('a mutation whose key matches no rule fails instead of passing with no assertion', () => {
  assert.throws(() => mutate('no-such:rule', (r) => r), /no such rule/);
});

test('resolve() throws where it would otherwise guess: a rewrite with a query, two rewrites on one request, a redirect target with its own query string', () => {
  const rules = declaredRules();
  const root = rules.find((r) => r.key === 'root:rewrite');
  const req = { host: APEX, path: '/', query: 'x=1' };
  assert.equal(resolve([root], req).kind, 'rewrite');
  const withQuery = structuredClone(root);
  withQuery.action_parameters.uri.query = { value: '' };
  assert.throws(() => resolve([withQuery], req), UnknownForm);
  const dynamicPath = structuredClone(root);
  dynamicPath.action_parameters.uri = { path: { expression: '"/en/"' } };
  assert.throws(() => resolve([dynamicPath], req), UnknownForm);
  const second = { ...structuredClone(root), key: 'root:second' };
  assert.throws(() => resolve([root, second], req), /two rewrites match one request/);
  const redirect = structuredClone(rules.find((r) => r.key === 'pages:terms'));
  redirect.action_parameters.from_value.target_url.value = 'https://datatug.app/en/terms/?ref=1';
  assert.throws(() => resolve([redirect], { host: APEX, path: '/terms', query: 'x=1' }), /already has a query string/);
  // without preserve_query_string the target's own query is fine
  redirect.action_parameters.from_value.preserve_query_string = false;
  assert.equal(resolve([redirect], { host: APEX, path: '/terms', query: '' }).location, 'https://datatug.app/en/terms/?ref=1');
});
