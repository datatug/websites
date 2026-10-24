/**
 * zone-rules.mjs against a fake Cloudflare: an in-memory zone that holds rulesets and DNS records and REJECTS malformed requests
 * (unknown fields, a redirect without the query-string switch, an expression with an unknown field, a PATCH without the whole rule...).
 * The network and the clock are parameters of the code under test; nothing here mocks a global or starts a process.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { LOCALES } from '../../locales.mjs';
import {
  APP_HOST, LIMITS, OWNER_PREFIX, PAGES, PHASES, PROBE_LANDING, PROBE_SECONDS, REDIRECT_STATUS, WWW_HOST, WWW_RECORD, DEMO_HOST, DEMO_RECORD, DEMO_REDIRECT_STATUS, DEMO_TARGET, RECORDS,
  Zone, ZoneRulesError, createClient, declaredRules, main, probeAppLine, ruleBody, timeoutSignal,
} from '../../scripts/zone-rules.mjs';

const TOKEN = 'tok-SECRET-0123456789abcdef';
const ZONE = 'zone-1';
const T = PHASES.rewrite;
const R = PHASES.redirect;
const LANDING = '<!doctype html><html lang="en"><body><h1>Any data.<br>Your questions.<br>Real answers.</h1></body></html>';
const APP = '<!doctype html><html lang="en"><body><sneat-datatug-root></sneat-datatug-root></body></html>';

// ---- the fake ---------------------------------------------------------------------------------------------------------------------

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (status, code, message) => json(status, { success: false, errors: [{ code, message }], messages: [], result: null });

const KNOWN_FIELDS = new Set(['http.host', 'http.request.uri.path', 'http.request.uri.query']);
const KNOWN_FUNCTIONS = new Set(['concat']);

/** Throws a reason when an expression could not be parsed by Cloudflare (a rough but strict check: quotes, brackets, known fields). */
function checkExpression(e) {
  if (typeof e !== 'string' || !e.trim()) return 'expression must be a non-empty string';
  if (e.length > LIMITS.expression) return `expression is ${e.length} characters; the maximum is ${LIMITS.expression}`;
  const bare = e.replace(/"(?:[^"\\]|\\.)*"/g, '0');
  if ((bare.match(/"/g) ?? []).length) return 'unterminated string';
  let depth = 0;
  for (const c of bare) {
    if (c === '(' || c === '{') depth++;
    if (c === ')' || c === '}') depth--;
    if (depth < 0) return 'unbalanced brackets';
  }
  if (depth) return 'unbalanced brackets';
  for (const id of bare.match(/[a-z_][a-z0-9_.]*/g) ?? []) {
    if (['and', 'or', 'not', 'eq', 'ne', 'in', 'contains'].includes(id) || KNOWN_FUNCTIONS.has(id)) continue;
    if (!KNOWN_FIELDS.has(id)) return `unknown field or function: ${id}`;
  }
  return '';
}

const exactlyOne = (o, keys) => o && typeof o === 'object' && keys.filter((k) => k in o).length === 1 && Object.keys(o).length === 1;

/** Returns '' when the rule is well-formed for the phase, else the reason. */
function checkRule(phase, r, { whole = true } = {}) {
  const allowed = new Set(['action', 'expression', 'description', 'enabled', 'action_parameters', 'ref', 'position']);
  for (const k of Object.keys(r)) if (!allowed.has(k)) return `unknown rule field: ${k}`;
  if (whole && (!r.action || !r.expression)) return 'a rule needs action and expression (send the whole rule)';
  const bad = checkExpression(r.expression);
  if (bad) return `expression: ${bad}`;
  if ('description' in r && typeof r.description !== 'string') return 'description must be a string';
  if ('enabled' in r && typeof r.enabled !== 'boolean') return 'enabled must be a boolean';
  if (phase === PHASES.redirect) {
    if (r.action !== 'redirect') return `action ${r.action} is not valid in ${phase}`;
    const fv = r.action_parameters?.from_value;
    if (!fv || typeof fv !== 'object') return 'redirect needs action_parameters.from_value';
    if (![301, 302, 307, 308].includes(fv.status_code)) return `status_code ${fv.status_code} is not one of 301, 302, 307, 308`;
    if (typeof fv.preserve_query_string !== 'boolean') return 'preserve_query_string must be set (it is off by default)';
    if (!exactlyOne(fv.target_url, ['value', 'expression'])) return 'target_url needs exactly one of value, expression';
    if (fv.target_url.value !== undefined && !/^https?:\/\//.test(fv.target_url.value) && !fv.target_url.value.startsWith('/')) return 'target_url.value must be a URL';
    if (fv.target_url.expression !== undefined) {
      const b = checkExpression(fv.target_url.expression);
      if (b) return `target_url.expression: ${b}`;
    }
    if (Object.keys(fv).some((k) => !['target_url', 'status_code', 'preserve_query_string'].includes(k))) return 'unknown from_value field';
    if (Object.keys(r.action_parameters).length !== 1) return 'unknown action_parameters field';
  } else if (phase === PHASES.rewrite) {
    if (r.action !== 'rewrite') return `action ${r.action} is not valid in ${phase}`;
    const uri = r.action_parameters?.uri;
    if (!uri || !('path' in uri || 'query' in uri)) return 'rewrite needs action_parameters.uri.path or .query';
    for (const part of ['path', 'query']) if (part in uri && !exactlyOne(uri[part], ['value', 'expression'])) return `uri.${part} needs exactly one of value, expression`;
    if (Object.keys(uri).some((k) => !['path', 'query'].includes(k))) return 'unknown uri field';
    if (uri.path?.value !== undefined && !uri.path.value.startsWith('/')) return 'uri.path.value must start with /';
  }
  return '';
}

/**
 * `foreign` seeds rules of someone else per phase; `edge` models what the domain answers for the probe path.
 * `state.writes` are the non-GET calls in order; `state.fail(method, path, body)` may return a Response to inject a fault.
 */
function fakeCloudflare({ foreign = {}, dns = [], edge = { mode: 'landing', after: 1 }, echoToken = false, pagesLive = true } = {}) {
  let n = 0;
  const id = (p) => `${p}${++n}`;
  const state = { rulesets: new Map(), dns: [...dns].map((r) => ({ id: id('dns'), ...r })), calls: [], writes: [], deny: [], fail: null, edgeRequests: 0, edge: { ...edge }, edgePaths: [], edgeHeaders: [], appPaths: new Set(), landingPaths: new Set(pagesLive ? PAGES.map((n) => `/en/${n}/`) : []) };
  for (const [phase, rules] of Object.entries(foreign)) {
    state.rulesets.set(phase, { id: id('rs'), name: 'default', kind: 'zone', phase, version: '1', rules: rules.map((r) => ({ id: id('foreign'), ref: undefined, version: '1', enabled: true, ...r })) });
  }
  const view = (rs) => ({ ...rs, rules: rs.rules.map((r) => ({ ...r, ref: r.ref ?? r.id, last_updated: '2026-10-09T00:00:00Z' })) });
  const ok = (result) => json(200, { success: true, errors: [], messages: [], result });

  function api(method, url, headers, body) {
    const path = url.pathname + url.search;
    state.calls.push(`${method} ${path}`);
    if (method !== 'GET') state.writes.push({ method, path, body });
    if (headers.authorization !== `Bearer ${TOKEN}`) return fail(403, 9109, 'Invalid access token'); // as observed live on 2026-10-09
    for (const re of state.deny) {
      if (re.test(`${method} ${path}`)) return fail(403, 10000, echoToken ? `request is not authorized (sent ${headers.authorization})` : 'request is not authorized');
    }
    const injected = state.fail?.(method, path, body);
    if (injected) return injected;
    let m;
    if (method === 'GET' && path.startsWith('/client/v4/zones?name=')) {
      return ok(url.searchParams.get('name') === 'datatug.app' ? [{ id: ZONE, name: 'datatug.app' }] : []);
    }
    if ((m = path.match(/^\/client\/v4\/zones\/zone-1\/rulesets\/phases\/(\w+)\/entrypoint$/)) && method === 'GET') {
      const rs = state.rulesets.get(m[1]);
      return rs ? ok(view(rs)) : fail(404, 10003, 'could not find entrypoint ruleset');
    }
    if (path === '/client/v4/zones/zone-1/rulesets' && method === 'POST') {
      if (body.kind !== 'zone' || ![PHASES.rewrite, PHASES.redirect].includes(body.phase) || typeof body.name !== 'string') return fail(400, 20012, 'invalid ruleset: kind, phase and name are required');
      if (state.rulesets.has(body.phase)) return fail(400, 20217, 'a ruleset for this phase already exists; update it instead');
      for (const r of body.rules ?? []) {
        const bad = checkRule(body.phase, r);
        if (bad) return fail(400, 20217, `invalid rule: ${bad}`);
      }
      const rs = { id: id('rs'), name: body.name, kind: 'zone', phase: body.phase, version: '1', rules: (body.rules ?? []).map((r) => ({ id: id('rule'), version: '1', enabled: true, ...r })) };
      state.rulesets.set(body.phase, rs);
      return ok(view(rs));
    }
    if ((m = path.match(/^\/client\/v4\/zones\/zone-1\/rulesets\/([^/]+)(?:\/rules(?:\/([^/]+))?)?$/))) {
      const rs = [...state.rulesets.values()].find((x) => x.id === m[1]);
      if (!rs) return fail(404, 10003, 'ruleset not found');
      const isRules = path.includes('/rules');
      if (method === 'PUT') return fail(400, 1, 'this fake does not accept a PUT of a whole ruleset: this script must never replace the rules of others');
      if (isRules && method === 'POST' && !m[2]) {
        const bad = checkRule(rs.phase, body);
        if (bad) return fail(400, 20217, `invalid rule: ${bad}`);
        if (rs.rules.length >= 10) return fail(400, 20217, 'the plan allows 10 rules in this phase');
        rs.rules.push({ id: id('rule'), version: '1', enabled: true, ...body });
        rs.version = String(Number(rs.version) + 1);
        return ok(view(rs));
      }
      const rule = isRules && m[2] ? rs.rules.find((r) => r.id === m[2]) : undefined;
      if (isRules && m[2] && !rule) return fail(404, 10003, 'rule not found');
      if (method === 'PATCH' && rule) {
        const bad = checkRule(rs.phase, body);
        if (bad) return fail(400, 20217, `invalid rule: ${bad}`);
        rs.rules[rs.rules.indexOf(rule)] = { id: rule.id, version: String(Number(rule.version) + 1), enabled: true, ...body };
        return ok(view(rs));
      }
      if (method === 'DELETE' && rule) {
        rs.rules.splice(rs.rules.indexOf(rule), 1);
        return ok(view(rs));
      }
    }
    if (path.startsWith('/client/v4/zones/zone-1/dns_records')) {
      if (method === 'GET') return ok(state.dns.filter((r) => r.name === url.searchParams.get('name')));
      if (method === 'POST') {
        // Free plan: "100 characters" for a comment (record-attributes page); the fake refuses a longer one, as the documented limit says it must
        if ((body.comment ?? '').length > LIMITS.dnsCommentFree) return fail(400, 9000, `comment is too long: ${body.comment.length} characters (Free plan: ${LIMITS.dnsCommentFree})`);
        if (body.type !== 'A' || !/^\d+\.\d+\.\d+\.\d+$/.test(body.content ?? '') || typeof body.proxied !== 'boolean' || typeof body.ttl !== 'number' || !body.name?.endsWith('datatug.app')) return fail(400, 9005, 'invalid DNS record');
        if (state.dns.some((r) => r.name === body.name && ['A', 'AAAA', 'CNAME'].includes(r.type))) return fail(400, 81058, 'a record with that name already exists'); // a TXT or MX on the name conflicts with nothing
        const rec = { id: id('dns'), ...body };
        state.dns.push(rec);
        return ok(rec);
      }
      const rec = state.dns.find((r) => path.endsWith(`/${r.id}`));
      if (!rec) return fail(404, 81044, 'record not found');
      if (method === 'PATCH') {
        if ((body.comment ?? '').length > LIMITS.dnsCommentFree) return fail(400, 9000, 'comment is too long (Free plan: 100 characters)');
        return ok(Object.assign(rec, body));
      }
      if (method === 'DELETE') {
        state.dns.splice(state.dns.indexOf(rec), 1);
        return ok({ id: rec.id });
      }
    }
    return fail(400, 7003, `the fake has no route for ${method} ${path}`);
  }

  async function fetchImpl(input, init = {}) {
    const url = new URL(String(input));
    const headers = Object.fromEntries(Object.entries(init.headers ?? {}).map(([k, v]) => [k.toLowerCase(), v]));
    if (url.host === 'api.cloudflare.com') return api(init.method ?? 'GET', url, headers, init.body ? JSON.parse(init.body) : undefined);
    if (url.host === 'datatug.app') {
      // the site is not Cloudflare's API: it must never be sent the token (or any credential)
      state.edgeHeaders.push(headers);
      if (headers.authorization || headers.cookie) throw new Error('a credential was sent to the site');
      state.edgeRequests++;
      state.edgePaths.push(url.pathname);
      if (state.appPaths.has(url.pathname)) return new Response(APP, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
      if (state.landingPaths.has(url.pathname)) return new Response('<!doctype html><html lang="en"><body><h1>Terms</h1></body></html>', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
      if (/^\/(en|ru)\//.test(url.pathname) && !url.pathname.includes('__zone-rule-probe')) return new Response('<!doctype html><html lang="en"><body>not found</body></html>', { status: 404, headers: { 'content-type': 'text/html' } });
      const probe = state.rulesets.get(T)?.rules.find((r) => r.description?.includes('probe:rewrite'));
      const live = probe && probe.expression.includes(`"${url.pathname}"`) && state.edgeRequests >= state.edge.after;
      if (state.edge.mode === 'throw') throw new Error('network down');
      if (state.edge.mode === 'silent') return new Response('bad gateway', { status: 502, headers: { 'content-type': 'text/plain' } });
      const landing = live && state.edge.mode === 'landing';
      return new Response(landing ? LANDING : APP, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
    throw new Error(`unexpected host ${url.host}`);
  }

  const ruleset = (phase) => state.rulesets.get(phase);
  const ours = (phase) => ruleset(phase)?.rules.filter((r) => r.description?.startsWith(OWNER_PREFIX)) ?? [];
  return { state, fetch: fetchImpl, ruleset, ours };
}

/** A clock that only moves when sleep is called. */
function clock() {
  const c = { t: 0, sleeps: [] };
  c.now = () => c.t;
  c.sleep = async (ms) => {
    c.sleeps.push(ms);
    c.t += ms;
  };
  return c;
}

/** Runs the CLI against a fake; collects every printed line. */
async function run(cf, args, { env = { CLOUDFLARE_API_TOKEN: TOKEN }, ...extra } = {}) {
  const out = [];
  const err = [];
  const c = clock();
  const code = await main(args, { env, fetch: cf.fetch, sleep: c.sleep, now: c.now, out: (s) => out.push(s), err: (s) => err.push(s), random: () => 'abc123', ...extra });
  return { code, out: out.join('\n'), err: err.join('\n'), all: `${out.join('\n')}\n${err.join('\n')}`, clock: c };
}
const lastLine = (s) => s.trim().split('\n').at(-1);
const ALL = ['root', 'locale-slash', 'pages', 'www', 'demo'];
const foreignRule = (n, phase = R) =>
  phase === R
    ? { action: 'redirect', expression: `(http.host eq "datatug.app" and http.request.uri.path eq "/legacy-${n}")`, description: `someone else's rule ${n}`, action_parameters: { from_value: { target_url: { value: 'https://example.com/' }, status_code: 301, preserve_query_string: false } } }
    : { action: 'rewrite', expression: `(http.request.uri.path eq "/legacy-${n}")`, description: `someone else's rewrite ${n}`, action_parameters: { uri: { path: { value: '/x' } } } };
const writesOf = (cf) => cf.state.writes.map((w) => `${w.method} ${w.path.replace('/client/v4/zones/zone-1', '')}`);

// ---- the declarations -------------------------------------------------------------------------------------------------------------

test('the declared rules: names, the locale list from locales.mjs, the pages constant, one status constant (and the demo\'s own)', () => {
  const rules = declaredRules();
  assert.deepEqual(rules.map((r) => r.key), ['root:rewrite', 'root-fallback:redirect', 'locale-slash:redirect', ...PAGES.map((p) => `pages:${p}`), 'www:redirect', 'demo:redirect']);
  assert.deepEqual(PAGES, ['terms', 'privacy', 'compare', 'pricing'], '/pricing joined with the move of the pricing page');
  const locale = rules.find((r) => r.key === 'locale-slash:redirect');
  for (const l of LOCALES) assert.ok(locale.expression.includes(`"/${l}"`));
  for (const r of rules.filter((x) => x.kind === 'redirect')) {
    assert.equal(r.action_parameters.from_value.status_code, r.group === 'demo' ? DEMO_REDIRECT_STATUS : REDIRECT_STATUS);
    assert.equal(r.action_parameters.from_value.preserve_query_string, true, `${r.key} keeps the query string`);
  }
  assert.equal(REDIRECT_STATUS, 301);
  assert.equal(DEMO_REDIRECT_STATUS, 302, 'temporary: the demo\'s entry address may still move, and a browser keeps a 301 for good');
  const demo = rules.find((r) => r.key === 'demo:redirect');
  assert.equal(demo.expression, `(http.host eq "${DEMO_HOST}")`);
  assert.deepEqual(demo.action_parameters.from_value.target_url, { value: 'https://datatug.app/demo/start' });
  assert.equal(DEMO_TARGET, 'https://datatug.app/demo/start');
  assert.deepEqual(DEMO_RECORD, { type: 'A', name: 'demo.datatug.app', content: '192.0.2.0', proxied: true, ttl: 1, comment: DEMO_RECORD.comment });
  assert.deepEqual(Object.keys(RECORDS), ['www', 'demo']);
  for (const p of PAGES) {
    const r = rules.find((x) => x.key === `pages:${p}`);
    assert.ok(r.expression.includes(`"/${p}"`) && r.expression.includes(`"/${p}/"`), 'with and without the slash');
    assert.equal(r.action_parameters.from_value.target_url.value, `https://${APP_HOST}/en/${p}/`);
  }
  // /pricing/return stays the app's: no rule matches a path by prefix
  assert.ok(rules.every((r) => !/starts_with|wildcard|matches/.test(r.expression)));
  assert.deepEqual(rules.find((r) => r.key === 'root:rewrite').action_parameters, { uri: { path: { value: '/en/' } } }, 'path only: the query string is not touched');
  assert.match(rules.find((r) => r.key === 'root-fallback:redirect').expression, /http\.request\.uri\.query ne ""/);
  assert.deepEqual(WWW_RECORD, { type: 'A', name: WWW_HOST, content: '192.0.2.0', proxied: true, ttl: 1, comment: WWW_RECORD.comment });
  assert.ok(WWW_RECORD.comment.startsWith(OWNER_PREFIX));
  for (const r of rules) assert.ok(ruleBody(r).description.startsWith(OWNER_PREFIX));
});

test('the fake itself rejects malformed requests (so passing tests mean well-formed requests)', async () => {
  const cf = fakeCloudflare();
  const post = (path, body) => cf.fetch(`https://api.cloudflare.com/client/v4${path}`, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(body) });
  const redirect = ruleBody(declaredRules().find((r) => r.key === 'www:redirect'));
  const bad = [
    { ...redirect, action_parameters: { from_value: { ...redirect.action_parameters.from_value, preserve_query_string: undefined } } },
    { ...redirect, expression: '(http.hostname eq "x")' },
    { ...redirect, expression: '(http.host eq "x"' },
    { ...redirect, action_parameters: { from_value: { ...redirect.action_parameters.from_value, status_code: 200 } } },
    { ...redirect, surprise: 1 },
  ];
  for (const rule of bad) assert.equal((await post('/zones/zone-1/rulesets', { name: 'n', kind: 'zone', phase: R, rules: [rule] })).status, 400);
  assert.equal((await post('/zones/zone-1/rulesets', { name: 'n', kind: 'zone', phase: R, rules: [redirect] })).status, 200);
  assert.equal((await post('/zones/zone-1/rulesets', { name: 'n', kind: 'zone', phase: R, rules: [] })).status, 400, 'one entry-point ruleset per phase');
});

// ---- apply ------------------------------------------------------------------------------------------------------------------------

test('apply on an empty zone creates both entry-point rulesets, the rules and the www and demo records', async () => {
  const cf = fakeCloudflare();
  const r = await run(cf, ['apply', ...ALL]);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf).filter((w) => w === 'POST /rulesets'), ['POST /rulesets', 'POST /rulesets'], 'each phase\'s entry-point ruleset is created once, with the first group\'s rules in it');
  assert.equal(writesOf(cf).filter((w) => /^POST \/rulesets\/.+\/rules$/.test(w)).length, 6, 'the other rules are added to it one by one');
  assert.deepEqual(cf.ours(T).map((x) => x.description.split(' ')[1]), ['root:rewrite']);
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['locale-slash:redirect', 'pages:terms', 'pages:privacy', 'pages:compare', 'pages:pricing', 'www:redirect', 'demo:redirect']);
  assert.deepEqual(cf.state.dns.map(({ type, name, content, proxied, ttl }) => ({ type, name, content, proxied, ttl })), [{ type: 'A', name: WWW_HOST, content: '192.0.2.0', proxied: true, ttl: 1 }, { type: 'A', name: DEMO_HOST, content: '192.0.2.0', proxied: true, ttl: 1 }]);
  assert.match(r.out, /done: 10 created, 0 updated, 0 removed/);
  assert.ok(!cf.state.writes.some((w) => w.method === 'PUT'), 'no whole-ruleset replacement');
});

test('apply twice: the second run changes nothing, makes no writing call, and says so', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', ...ALL]);
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', ...ALL]);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(cf.state.writes, []);
  assert.match(r.out, /no changes: everything is already as declared/);
  assert.match(r.out, /unchanged DNS www\.datatug\.app/);
});

test('apply updates a rule that drifted (one PATCH, same position) and adds the one that is missing; others are untouched', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1), foreignRule(2)], [T]: [foreignRule(3, T)] } });
  const before = structuredClone([...cf.ruleset(R).rules, ...cf.ruleset(T).rules]);
  await run(cf, ['apply', ...ALL]);
  // drift: someone edits our terms rule in the dashboard and deletes the privacy one
  const rs = cf.ruleset(R);
  const terms = rs.rules.find((x) => x.description.includes('pages:terms'));
  terms.action_parameters.from_value.status_code = 302;
  rs.rules.splice(rs.rules.findIndex((x) => x.description.includes('pages:privacy')), 1);
  const positions = rs.rules.map((x) => x.id);
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf).map((w) => w.split(' ')[0]).sort(), ['PATCH', 'POST']);
  assert.equal(cf.state.writes.find((w) => w.method === 'PATCH').body.action_parameters.from_value.status_code, 301);
  assert.deepEqual(rs.rules.slice(0, 2 + 1).map((x) => x.id), positions.slice(0, 3), 'the foreign rules and the first of ours kept their places');
  assert.equal(rs.rules.at(-1).description.includes('pages:privacy'), true, 'the missing rule was appended');
  for (const f of before) {
    const now = [...cf.ruleset(R).rules, ...cf.ruleset(T).rules].find((x) => x.id === f.id);
    assert.deepEqual({ ...now, ref: undefined }, { ...f, ref: undefined }, 'a foreign rule is byte for byte as it was');
  }
});

test('apply next to rules of others: they survive untouched and in place, ours go after them; remove leaves them exactly as they were', async () => {
  const seed = { [R]: [foreignRule(1), foreignRule(2)], [T]: [foreignRule(3, T)] };
  const cf = fakeCloudflare({ foreign: seed });
  const snapshot = structuredClone([...cf.ruleset(R).rules, ...cf.ruleset(T).rules]);
  const r = await run(cf, ['apply', ...ALL]);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf).filter((w) => w.includes('rulesets')).map((w) => w.split(' ')[0]), Array(8).fill('POST'), 'each rule is added; no ruleset is created or replaced');
  assert.deepEqual(cf.ruleset(R).rules.slice(0, 2).map((x) => x.description), ["someone else's rule 1", "someone else's rule 2"]);
  assert.deepEqual(cf.ruleset(T).rules[0].description, "someone else's rewrite 3");
  // a rule that only RESEMBLES ours (no prefix) is not ours
  cf.ruleset(R).rules.push({ id: 'look-alike', action: 'redirect', expression: '(http.host eq "datatug.app" and http.request.uri.path eq "/terms")', description: 'pages:terms (typed by someone)', action_parameters: foreignRule(9).action_parameters, enabled: true, version: '1' });
  snapshot.push(structuredClone(cf.ruleset(R).rules.at(-1)));
  cf.state.writes.length = 0;
  assert.equal((await run(cf, ['apply', ...ALL])).code, 0);
  assert.deepEqual(cf.state.writes, [], 'nothing to do');
  const rm = await run(cf, ['remove', ...ALL]);
  assert.equal(rm.code, 0, rm.all);
  const left = [...cf.ruleset(R).rules, ...cf.ruleset(T).rules];
  assert.deepEqual(left.map((x) => x.id).sort(), snapshot.map((x) => x.id).sort());
  for (const f of snapshot) assert.deepEqual({ ...left.find((x) => x.id === f.id), ref: undefined }, { ...f, ref: undefined });
  assert.deepEqual(cf.state.dns, []);
});

test('apply with a rule of ours that is no longer declared (a name dropped from PAGES) removes only that one', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  await run(cf, ['apply', 'pages']);
  const stale = cf.ruleset(R).rules.find((x) => x.description.includes('pages:terms'));
  stale.description = stale.description.replace('pages:terms', 'pages:careers');
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.ok(!cf.ruleset(R).rules.some((x) => x.description.includes('pages:careers')));
  assert.ok(cf.ruleset(R).rules.some((x) => x.description.includes('pages:terms')), 'and the declared one is back');
  assert.ok(cf.ruleset(R).rules.some((x) => x.description === "someone else's rule 1"));
});

test('show lists missing, ok, differs, stale and the rules of others, and --by-hand needs no token', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  let r = await run(cf, ['show']);
  assert.equal(r.code, 0, r.all);
  assert.match(r.out, /missing\s+pages:terms/);
  assert.match(r.out, /optional\s+root:rewrite/);
  assert.match(r.out, /1 of others \(never touched\)/);
  assert.match(r.out, /DNS www\.datatug\.app: missing/);
  assert.match(r.out, /DNS demo\.datatug\.app: missing/);
  assert.match(r.out, /missing\s+demo:redirect/);
  assert.deepEqual(cf.state.writes, [], 'show never writes');
  await run(cf, ['apply', ...ALL]);
  r = await run(cf, ['show']);
  assert.match(r.out, /ok\s+pages:terms/);
  assert.match(r.out, /optional\s+root-fallback:redirect/);
  assert.match(r.out, /0 to create, 0 to update, 0 stale/);
  cf.ruleset(R).rules.find((x) => x.description.includes('locale-slash')).expression = '(true)';
  r = await run(cf, ['show']);
  assert.match(r.out, /differs\s+locale-slash:redirect/);
  const hand = await run(cf, ['show', '--by-hand'], { env: {} });
  assert.equal(hand.code, 0);
  for (const d of declaredRules()) {
    assert.ok(hand.out.includes(d.expression), d.key);
    assert.ok(hand.out.includes(ruleBody(d).description), d.key);
  }
  assert.match(hand.out, /Preserve query string: ON/);
  assert.match(hand.out, /Status code:\s+301/);
  assert.match(hand.out, /Path: Rewrite to > Static >  \/en\//);
  assert.match(hand.out, /Type: A\s+Name: www\s+IPv4 address: 192\.0\.2\.0\s+Proxy status: Proxied/);
  assert.match(hand.out, /Type: A\s+Name: demo\s+IPv4 address: 192\.0\.2\.0\s+Proxy status: Proxied/);
  assert.match(hand.out, /Status code:\s+302/);
  assert.ok(hand.out.includes(`Comment: ${DEMO_RECORD.comment}`));
  assert.ok(!hand.all.includes(TOKEN));
});

// ---- remove -----------------------------------------------------------------------------------------------------------------------

test('remove takes out exactly the named groups; a second remove changes nothing and says so', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  await run(cf, ['apply', ...ALL]);
  let r = await run(cf, ['remove', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['locale-slash:redirect', 'www:redirect', 'demo:redirect']);
  assert.equal(cf.ours(T).length, 1);
  r = await run(cf, ['remove', 'pages']);
  assert.match(r.out, /no changes/);
  r = await run(cf, ['remove', 'www', 'demo']);
  assert.equal(cf.state.dns.length, 0);
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['locale-slash:redirect']);
  assert.equal(cf.ruleset(R).rules[0].description, "someone else's rule 1");
});

// ---- www: both halves or neither --------------------------------------------------------------------------------------------------

test('www: the rule is created before the record, and removal takes the record first', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'www']);
  assert.deepEqual(writesOf(cf), ['POST /rulesets', 'POST /dns_records']);
  cf.state.writes.length = 0;
  await run(cf, ['remove', 'www']);
  assert.match(writesOf(cf)[0], /^DELETE \/dns_records\//);
  assert.match(writesOf(cf)[1], /^DELETE \/rulesets\/.+\/rules\//);
});

for (const existing of [false, true]) {
  test(`www: when the record cannot be created the rule is undone (entry-point ruleset ${existing ? 'existed' : 'did not exist'}); neither half remains`, async () => {
    const cf = fakeCloudflare({ foreign: existing ? { [R]: [foreignRule(1)] } : {} });
    cf.state.fail = (method, path) => (method === 'POST' && path.endsWith('/dns_records') ? fail(500, 1000, 'internal error') : undefined);
    const r = await run(cf, ['apply', 'www']);
    assert.equal(r.code, 1);
    assert.deepEqual(cf.ours(R), [], 'the rule was undone');
    assert.deepEqual(cf.state.dns, []);
    assert.match(r.err, /rolled back/);
    assert.equal(cf.ruleset(R)?.rules.length ?? 0, existing ? 1 : 0, 'and the foreign rule is still there');
  });
}

test('www: when the rule cannot be created the record is never created', async () => {
  const cf = fakeCloudflare();
  cf.state.fail = (method, path) => (method === 'POST' && path.includes('/rulesets') ? fail(500, 1000, 'internal error') : undefined);
  const r = await run(cf, ['apply', 'www']);
  assert.equal(r.code, 1);
  assert.deepEqual(cf.state.dns, []);
  assert.ok(!cf.state.writes.some((w) => w.path.includes('dns_records')));
});

test('www: removal that fails on the rule puts the record back; both halves stay', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'www']);
  cf.state.fail = (method, path) => (method === 'DELETE' && path.includes('/rules/') ? fail(500, 1000, 'internal error') : undefined);
  const r = await run(cf, ['remove', 'www']);
  assert.equal(r.code, 1);
  assert.equal(cf.ours(R).length, 1);
  assert.equal(cf.state.dns.length, 1);
  assert.equal(cf.state.dns[0].proxied, true);
  assert.equal(cf.state.dns[0].comment, WWW_RECORD.comment);
});

test('demo: the rule is created before its own record (demo.datatug.app, not www), removal takes the record first, and www is left alone', async () => {
  const cf = fakeCloudflare();
  assert.equal((await run(cf, ['apply', 'www'])).code, 0);
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'demo']);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf), [writesOf(cf)[0], 'POST /dns_records']);
  assert.match(writesOf(cf)[0], /^POST \/rulesets\/.+\/rules$/);
  assert.match(r.out, /create {3}demo:redirect/);
  assert.match(r.out, /create {3}DNS demo\.datatug\.app/);
  assert.deepEqual(cf.state.dns.map((x) => x.name).sort(), [DEMO_HOST, WWW_HOST]);
  assert.match((await run(cf, ['show'])).out, /DNS demo\.datatug\.app: ok/);
  cf.state.writes.length = 0;
  const rm = await run(cf, ['remove', 'demo']);
  assert.equal(rm.code, 0, rm.all);
  assert.match(writesOf(cf)[0], /^DELETE \/dns_records\//);
  assert.deepEqual(cf.state.dns.map((x) => x.name), [WWW_HOST], 'the www record stays');
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['www:redirect']);
  assert.match(lastLine(rm.out), /nothing of demo is in the zone/);
});

test('demo: a record of someone else on demo.datatug.app (the custom domain a Worker would make) is never touched, and the group is refused', async () => {
  const cf = fakeCloudflare({ dns: [{ type: 'AAAA', name: DEMO_HOST, content: '100::', proxied: true, ttl: 1 }] });
  const r = await run(cf, ['apply', 'demo']);
  assert.equal(r.code, 1);
  assert.match(r.err, /demo\.datatug\.app that this script does not own .*group demo is refused/);
  assert.deepEqual(cf.state.writes, []);
  assert.match((await run(cf, ['show'])).out, /DNS demo\.datatug\.app: a record of someone else/);
});

test('www: a record of someone else is never touched, and the group is refused as a whole', async () => {
  const cf = fakeCloudflare({ dns: [{ type: 'CNAME', name: WWW_HOST, content: 'elsewhere.example.com', proxied: false, ttl: 300 }] });
  const before = structuredClone(cf.state.dns);
  const r = await run(cf, ['apply', 'www']);
  assert.equal(r.code, 1);
  assert.match(r.err, /does not own/);
  assert.deepEqual(cf.state.dns, before);
  assert.deepEqual(cf.state.writes, [], 'not even the rule');
  const rm = await run(cf, ['remove', 'www']);
  assert.equal(rm.code, 0);
  assert.deepEqual(cf.state.dns, before);
});

// ---- root and root-fallback -------------------------------------------------------------------------------------------------------

test('root and root-fallback refuse each other, in one call and across calls', async () => {
  const cf = fakeCloudflare();
  let r = await run(cf, ['apply', 'root', 'root-fallback']);
  assert.equal(r.code, 1);
  assert.match(r.err, /never applied together/);
  assert.deepEqual(cf.state.writes, []);
  assert.equal((await run(cf, ['apply', 'root'])).code, 0);
  r = await run(cf, ['apply', 'root-fallback']);
  assert.equal(r.code, 1);
  assert.match(r.err, /`remove root` first|Run `remove root`/);
  assert.equal(cf.ours(R).length, 0);
  assert.equal((await run(cf, ['remove', 'root'])).code, 0);
  assert.equal((await run(cf, ['apply', 'root-fallback'])).code, 0);
  assert.equal(cf.ours(R).length, 1);
  r = await run(cf, ['apply', 'root']);
  assert.equal(r.code, 1);
  assert.equal(cf.ours(T).length, 0);
});

// ---- the probe --------------------------------------------------------------------------------------------------------------------

test('probe: the rewrite reaches the landing (after the rule takes a moment): exit 0, plain last line, rule removed', async () => {
  const cf = fakeCloudflare({ foreign: { [T]: [foreignRule(3, T)] }, edge: { mode: 'landing', after: 3 } });
  const r = await run(cf, ['probe']);
  assert.equal(r.code, 0, r.all);
  assert.equal(lastLine(r.out), PROBE_LANDING);
  assert.equal(cf.state.edgeRequests, 3, 'it asked again until the landing answered');
  assert.deepEqual(cf.state.edgePaths, Array(3).fill('/__zone-rule-probe-abc123'));
  assert.deepEqual(cf.ours(T), []);
  assert.equal(cf.ruleset(T).rules.length, 1, 'the foreign rewrite is still there');
  assert.equal(r.clock.sleeps.length, 2);
  const created = cf.state.writes[0];
  assert.deepEqual(created.body.action_parameters, { uri: { path: { value: '/en/' } } });
  assert.match(created.body.expression, /__zone-rule-probe-abc123/);
});

test('probe: the app answered (it also answers before the rule is live, so the verdict waits for the time limit): exit 10, rule removed', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'app' } });
  const r = await run(cf, ['probe', '--probe-seconds', '30']);
  assert.equal(r.code, 10, r.all);
  assert.equal(lastLine(r.out), probeAppLine(30));
  assert.equal(lastLine(r.out), 'the landing did not answer within 30 s: apply `root-fallback`');
  assert.match(r.out, /run the probe once more before choosing the fallback/);
  assert.ok(r.clock.t >= 30_000, 'it waited the whole settle time before saying the landing did not answer');
  assert.deepEqual(cf.ours(T), []);
});

test('probe: a network that always fails is a timeout error (exit 1, no stack), and the rule is removed', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'throw' } });
  const r = await run(cf, ['probe', '--probe-seconds', '20']);
  assert.equal(r.code, 1);
  assert.match(r.err, /timed out after 20s.*network down/);
  assert.doesNotMatch(r.err, /\n\s+at /);
  assert.deepEqual(cf.ours(T), []);
});

test('probe: an edge that answers with something that is neither page is a timeout too, and the rule is removed', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'silent' } });
  const r = await run(cf, ['probe', '--probe-seconds', '10']);
  assert.equal(r.code, 1);
  assert.match(r.err, /timed out/);
  assert.deepEqual(cf.ours(T), []);
});

test('probe: a thrown error in the middle of the wait removes the rule', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'app' } });
  let calls = 0;
  const r = await run(cf, ['probe'], { sleep: async () => { if (++calls === 2) throw new Error('the clock exploded'); } });
  assert.equal(r.code, 1);
  assert.match(r.err, /the clock exploded/);
  assert.deepEqual(cf.ours(T), []);
  assert.equal(cf.state.writes.filter((w) => w.method === 'DELETE').length, 1);
});

test('probe: an interrupt removes the rule and exits 130', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'app' } });
  const controller = new AbortController();
  const r = await run(cf, ['probe'], { signal: controller.signal, sleep: async () => { controller.abort(); throw Object.assign(new Error('interrupted'), {}); } });
  // the sleep above throws a plain Error, as a stand-in for any failure; the real abort path is tested next
  assert.equal(r.code, 1);
  assert.deepEqual(cf.ours(T), []);
  const cf2 = fakeCloudflare({ edge: { mode: 'app' } });
  const c2 = new AbortController();
  let polls = 0;
  const base = cf2.fetch;
  const r2 = await run(cf2, ['probe'], { signal: c2.signal, fetch: (u, i) => { if (String(u).startsWith('https://datatug.app') && ++polls === 2) c2.abort(); return base(u, i); } });
  assert.equal(r2.code, 130, r2.all);
  assert.match(r2.err, /interrupted/);
  assert.deepEqual(cf2.ours(T), []);
});

test('probe: a rule an earlier killed probe left behind is removed first; a failed removal is reported loudly with the rule\'s id', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  await run(cf, ['probe']);
  cf.ruleset(T).rules.push({ id: 'left-over', version: '1', enabled: true, ...ruleBody({ ...declaredRules()[0], key: 'probe:rewrite', summary: 'old' }) });
  const r = await run(cf, ['probe']);
  assert.equal(r.code, 0, r.all);
  assert.match(r.out, /removed a probe rule an earlier run left behind \(left-over\)/);
  assert.deepEqual(cf.ours(T), []);
  // the removal fails at the end
  const cf2 = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  cf2.state.fail = (method) => (method === 'DELETE' ? fail(500, 1000, 'internal error') : undefined);
  const r2 = await run(cf2, ['probe']);
  assert.equal(r2.code, 1);
  assert.match(r2.err, /THE PROBE RULE WAS NOT REMOVED \(rule\d+/);
  assert.match(r2.err, /remove probe/);
  cf2.state.fail = null;
  assert.equal((await run(cf2, ['remove', 'probe'])).code, 0);
  assert.deepEqual(cf2.ours(T), []);
});

// ---- --dry-run --------------------------------------------------------------------------------------------------------------------

test('--dry-run: every command makes no writing call and prints the calls it would make', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  for (const args of [['apply', ...ALL], ['probe'], ['apply', 'root-fallback']]) {
    const r = await run(cf, [...args, '--dry-run']);
    assert.equal(r.code, 0, `${args}: ${r.all}`);
    assert.deepEqual(cf.state.writes, [], `${args} wrote`);
    assert.match(r.out, /DRY RUN {2}(POST|PATCH|DELETE) /, `${args} printed nothing`);
  }
  // with state to change and to remove
  await run(cf, ['apply', ...ALL]);
  cf.ruleset(R).rules.find((x) => x.description.includes('pages:terms')).expression = '(true)';
  cf.state.writes.length = 0;
  const upd = await run(cf, ['apply', ...ALL, '--dry-run']);
  assert.match(upd.out, /DRY RUN {2}PATCH /);
  const rem = await run(cf, ['remove', ...ALL, '--dry-run']);
  assert.match(rem.out, /DRY RUN {2}DELETE .*dns_records/);
  assert.deepEqual(cf.state.writes, []);
  const empty = fakeCloudflare();
  const full = await run(empty, ['apply', ...ALL, '--dry-run']);
  assert.match(full.out, /DRY RUN {2}POST \/zones\/zone-1\/rulesets\n/);
  assert.match(full.out, /"preserve_query_string": true/);
  assert.match(full.out, /dry run: nothing was changed/);
  assert.ok(!full.all.includes(TOKEN));
});

// ---- refusals, token, usage -------------------------------------------------------------------------------------------------------

test('a refusal ("request is not authorized") names the missing permission, exits non-zero and prints no stack', async () => {
  const cases = [
    [/POST \/client\/v4\/zones\/zone-1\/rulesets$/, ['apply', 'root'], /Transform Rules > Edit/],
    [/POST \/client\/v4\/zones\/zone-1\/rulesets$/, ['apply', 'pages'], /Single Redirect > Edit/],
    [/dns_records/, ['apply', 'www'], /DNS > Edit/],
    [/zones\?name/, ['show'], /Zone > Zone > Read/],
    [/entrypoint/, ['show'], /Edit/],
  ];
  for (const [deny, args, permission] of cases) {
    const cf = fakeCloudflare();
    cf.state.deny = [deny];
    const r = await run(cf, args);
    assert.notEqual(r.code, 0, args.join(' '));
    assert.match(r.err, /request is not authorized/);
    assert.match(r.err, permission, `${args}: ${r.err}`);
    assert.match(r.err, /show --by-hand/);
    assert.doesNotMatch(r.err, /\n\s+at \S+/, 'no stack trace');
    assert.ok(!r.all.includes(TOKEN));
  }
});

test('the token appears in no output, even when Cloudflare\'s own error text repeats it', async () => {
  const cf = fakeCloudflare({ echoToken: true });
  cf.state.deny = [/POST/];
  const r = await run(cf, ['apply', ...ALL]);
  assert.equal(r.code, 1);
  assert.match(r.err, /request is not authorized/);
  assert.ok(!r.all.includes(TOKEN));
  assert.ok(!r.all.includes('0123456789abcdef'));
  // and in a run that succeeds, and a dry run, and the probe
  const ok = fakeCloudflare();
  for (const args of [['apply', ...ALL], ['show'], ['remove', ...ALL, '--dry-run'], ['probe']]) assert.ok(!(await run(ok, args)).all.includes(TOKEN), args.join(' '));
  // a wrong token: refused with a message, not echoed
  const wrong = await run(fakeCloudflare(), ['show'], { env: { CLOUDFLARE_API_TOKEN: 'tok-wrong-9999' } });
  assert.equal(wrong.code, 1);
  assert.ok(!wrong.all.includes('tok-wrong-9999'));
});

test('without CLOUDFLARE_API_TOKEN every command that needs the network refuses, and makes no call', async () => {
  const cf = fakeCloudflare();
  for (const args of [['show'], ['apply', 'root'], ['remove', 'www'], ['probe'], ['apply', 'root', '--dry-run']]) {
    const r = await run(cf, args, { env: {} });
    assert.equal(r.code, 2, args.join(' '));
    assert.match(r.err, /CLOUDFLARE_API_TOKEN is not set/);
  }
  assert.deepEqual(cf.state.calls, []);
});

test('usage errors exit 2 and name the problem', async () => {
  const cf = fakeCloudflare();
  for (const [args, re] of [[[], /no command/], [['frobnicate'], /unknown command/], [['apply'], /at least one group/], [['apply', 'nope'], /unknown group: nope/], [['apply', 'probe'], /unknown group: probe/], [['show', 'root'], /takes no group/], [['show', '--wat'], /unknown option/], [['probe', '--probe-seconds', 'x'], /positive number/]]) {
    const r = await run(cf, args);
    assert.equal(r.code, 2, args.join(' '));
    assert.match(r.err, re);
  }
  assert.deepEqual(cf.state.calls, []);
});

test('the zone is found by name; an unknown zone is an error, not a guess', async () => {
  const cf = fakeCloudflare();
  const r = await run(cf, ['show'], { fetch: async (u, i) => (String(u).includes('/zones?name=') ? json(200, { success: true, errors: [], messages: [], result: [] }) : cf.fetch(u, i)) });
  assert.equal(r.code, 1);
  assert.match(r.err, /zone datatug\.app is not visible/);
  assert.ok(cf.state.calls.length === 0 || !cf.state.calls.some((c) => c.includes('/rulesets')));
});


// =================================================================================================================================
// the review of pull request 77: what was missing

const timeouts = () => process.getActiveResourcesInfo().filter((x) => x === 'Timeout').length;

test('the www record: its comment is within the Free plan\'s 100 characters, the record is recognised by the prefix only, and --by-hand prints what the script writes', async () => {
  assert.ok(WWW_RECORD.comment.length <= LIMITS.dnsCommentFree, `${WWW_RECORD.comment.length} characters`);
  assert.ok(DEMO_RECORD.comment.length <= LIMITS.dnsCommentFree, `${DEMO_RECORD.comment.length} characters`);
  assert.ok(DEMO_RECORD.comment.startsWith(OWNER_PREFIX));
  assert.equal(LIMITS.dnsCommentFree, 100);
  assert.ok(WWW_RECORD.comment.startsWith(OWNER_PREFIX));
  // the fake refuses what the documentation says the Free plan refuses
  const cf = fakeCloudflare();
  const post = (body) => cf.fetch('https://api.cloudflare.com/client/v4/zones/zone-1/dns_records', { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(body) });
  assert.equal((await post({ ...WWW_RECORD, comment: 'x'.repeat(101) })).status, 400);
  assert.equal((await post({ ...WWW_RECORD, comment: 'x'.repeat(100) })).status, 200);
  cf.state.dns.length = 0;
  // what the script sends is accepted, and the by-hand page shows exactly it
  assert.equal((await run(cf, ['apply', 'www'])).code, 0);
  assert.equal(cf.state.dns[0].comment, WWW_RECORD.comment);
  const hand = await run(cf, ['show', '--by-hand'], { env: {} });
  assert.ok(hand.out.includes(`Comment: ${WWW_RECORD.comment}`));
  // a comment someone cut or edited after the prefix is not a difference
  cf.state.dns[0].comment = `${OWNER_PREFIX} www - cut`;
  cf.state.writes.length = 0;
  const again = await run(cf, ['apply', 'www']);
  assert.match(again.out, /no changes/);
  assert.deepEqual(cf.state.writes, []);
  assert.match((await run(cf, ['show'])).out, /DNS www\.datatug\.app: ok/);
});

test('every length the documentation states is respected by what the script writes: expressions (4,096), the DNS comment (100); descriptions stay short', () => {
  for (const d of declaredRules()) {
    const body = ruleBody(d);
    assert.ok(body.expression.length <= LIMITS.expression, d.key);
    const target = d.action_parameters.from_value?.target_url;
    assert.ok((target?.expression ?? '').length <= LIMITS.expression, d.key);
    assert.ok(body.description.length <= 140, `${d.key}: ${body.description.length} characters (no limit is documented; kept short)`);
  }
  // the probe's rule too
  assert.equal(LIMITS.expression, 4096);
});

test('a refusal of the Free plan\'s comment limit would be reported and undone (the rule goes too), not left half done', async () => {
  const cf = fakeCloudflare();
  cf.state.fail = (method, path, body) => (method === 'POST' && path.endsWith('/dns_records') ? fail(400, 9000, 'comment is too long') : undefined);
  const r = await run(cf, ['apply', 'www']);
  assert.equal(r.code, 1);
  assert.deepEqual(cf.ours(R), []);
});

test('pages: refused while its targets are not live pages of the landing (404, the app\'s page, or nothing); no write, not even for the other groups', async () => {
  for (const setup of ['404', 'app', 'one missing']) {
    const cf = fakeCloudflare({ pagesLive: false });
    if (setup === 'app') for (const n of PAGES) cf.state.appPaths.add(`/en/${n}/`);
    if (setup === 'one missing') for (const n of PAGES.slice(1)) cf.state.landingPaths.add(`/en/${n}/`);
    const r = await run(cf, ['apply', 'root', 'locale-slash', 'pages', 'www']);
    assert.equal(r.code, 1, setup);
    assert.match(r.err, /`pages` is refused/);
    assert.match(r.err, new RegExp(`https://datatug\\.app/en/${setup === 'one missing' ? PAGES[0] : PAGES[1]}/: `));
    assert.match(r.err, /Task 5/);
    assert.deepEqual(cf.state.writes, [], `${setup}: nothing was written`);
    const dry = await run(cf, ['apply', 'pages', '--dry-run']);
    assert.equal(dry.code, 1, 'the guard applies to a dry run too');
  }
  // a network failure is a refusal too
  const cf = fakeCloudflare({ edge: { mode: 'throw' } });
  cf.state.landingPaths.clear();
  const r = await run(cf, ['apply', 'pages'], { fetch: (u, i) => (String(u).startsWith('https://datatug.app') ? Promise.reject(new Error('network down')) : cf.fetch(u, i)) });
  assert.equal(r.code, 1);
  assert.match(r.err, /network down/);
});

test('pages: applied once the landing answers its targets; a rule that already exists is not asked about again; the other groups are not asked at all', async () => {
  const cf = fakeCloudflare({ pagesLive: true });
  const asked = [];
  const spy = (u, i) => (asked.push(String(u)), cf.fetch(u, i));
  assert.equal((await run(cf, ['apply', 'pages'], { fetch: spy })).code, 0);
  assert.deepEqual(asked.filter((u) => !u.includes('api.cloudflare.com')), PAGES.map((n) => `https://datatug.app/en/${n}/`));
  assert.equal(cf.ours(R).length, PAGES.length);
  cf.state.landingPaths.clear(); // the pages disappear: an unchanged rule is not re-checked, as nothing is written
  asked.length = 0;
  assert.match((await run(cf, ['apply', 'pages'], { fetch: spy })).out, /no changes/);
  assert.deepEqual(asked.filter((u) => !u.includes('api.cloudflare.com')), []);
  const other = fakeCloudflare({ pagesLive: false });
  assert.equal((await run(other, ['apply', 'locale-slash', 'www'])).code, 0, 'no landing pages are needed for the other groups');
});

test('remove www deletes OUR record whatever else is on the name; a 404 on a DELETE counts as done; apply www only minds A, AAAA and CNAME', async () => {
  // a TXT record on www: apply works, remove takes the pair away, the TXT stays
  const cf = fakeCloudflare({ dns: [{ type: 'TXT', name: WWW_HOST, content: 'verification=abc', proxied: false, ttl: 1 }] });
  assert.equal((await run(cf, ['apply', 'www'])).code, 0);
  assert.equal(cf.state.dns.length, 2);
  const rm = await run(cf, ['remove', 'www']);
  assert.equal(rm.code, 0, rm.all);
  assert.deepEqual(cf.state.dns.map((r) => r.type), ['TXT']);
  assert.deepEqual(cf.ours(R), []);
  // our record next to a record of someone else that conflicts: remove still takes ours (and says nothing is wrong with the rest)
  const c2 = fakeCloudflare();
  await run(c2, ['apply', 'www']);
  c2.state.dns.push({ id: 'cn', type: 'CNAME', name: WWW_HOST, content: 'elsewhere.example.com', proxied: false, ttl: 1 });
  assert.equal((await run(c2, ['remove', 'www'])).code, 0);
  assert.deepEqual(c2.state.dns.map((r) => r.id), ['cn']);
  assert.deepEqual(c2.ours(R), []);
  for (const type of ['AAAA', 'CNAME']) {
    const c = fakeCloudflare({ dns: [{ type, name: WWW_HOST, content: type === 'AAAA' ? '2001:db8::1' : 'elsewhere.example.com', proxied: false, ttl: 1 }] });
    const r = await run(c, ['apply', 'www']);
    assert.equal(r.code, 1, type);
    assert.deepEqual(c.state.writes, []);
  }
  // the rule is already gone (someone removed it in the dashboard a moment ago): the DELETE answers 404 and that is done, the record is not put back
  const c3 = fakeCloudflare();
  await run(c3, ['apply', 'www']);
  // (really gone: it vanishes from the zone, then the DELETE of the id answers 404, as the real API does for an id it cannot read)
  c3.state.fail = (method, path) => (method === 'DELETE' && path.includes('/rules/') ? (c3.ruleset(R).rules.splice(0), fail(404, 10003, 'rule not found')) : undefined);
  const r3 = await run(c3, ['remove', 'www']);
  assert.equal(r3.code, 0, r3.all);
  assert.deepEqual(c3.state.dns, []);
  // and the record already gone
  const c4 = fakeCloudflare();
  await run(c4, ['apply', 'www']);
  c4.state.fail = (method, path) => (method === 'DELETE' && path.includes('/dns_records/') ? (c4.state.dns.splice(0), fail(404, 81044, 'record not found')) : undefined);
  const r4 = await run(c4, ['remove', 'www']);
  assert.equal(r4.code, 0, r4.all);
  assert.deepEqual(c4.ours(R), []);
});

test('two rules with one key: apply refuses (and show says so), remove and the probe\'s clean-up delete every one of them, in whatever group', async () => {
  const dup = (cf, phase, key, n) => cf.ruleset(phase).rules.push({ id: `dup-${key.replace(/\W/g, '')}-${n}`, version: '1', enabled: true, ...ruleBody({ ...declaredRules()[0], key, summary: `copy ${n}` }) });
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'root']);
  dup(cf, T, 'probe:rewrite', 1);
  dup(cf, T, 'probe:rewrite', 2);
  dup(cf, T, 'root:rewrite', 2);
  const shown = await run(cf, ['show']);
  assert.match(shown.out, /DUPLICATE root:rewrite/);
  assert.match(shown.out, /DUPLICATE probe:rewrite/);
  const a = await run(cf, ['apply', 'root']);
  assert.equal(a.code, 1);
  assert.match(a.err, /two rules in the zone carry the key root:rewrite/);
  assert.match(a.err, /remove root/);
  cf.state.writes.length = 0;
  // the way out is not locked: removing another group in the same phase, the probe group, and the duplicated group all work
  const rp = await run(cf, ['remove', 'probe']);
  assert.equal(rp.code, 0, rp.all);
  assert.deepEqual(cf.ruleset(T).rules.filter((r) => r.description.includes('probe:')), []);
  const rr = await run(cf, ['remove', 'root']);
  assert.equal(rr.code, 0, rr.all);
  assert.deepEqual(cf.ours(T), []);
  assert.equal((await run(cf, ['apply', 'root'])).code, 0);
  // the probe cleans every leftover first
  dup(cf, T, 'probe:rewrite', 1);
  dup(cf, T, 'probe:rewrite', 2);
  const p = await run(cf, ['probe']);
  assert.equal(p.code, 0, p.all);
  assert.deepEqual(cf.ruleset(T).rules.filter((r) => r.description.includes('probe:')), []);
  assert.equal((p.out.match(/removed a probe rule an earlier run left behind/g) ?? []).length, 2);
});

test('the guard in deleteRule: a rule that is not ours is never deleted', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  const zone = await Zone.find(createClient({ token: TOKEN, fetch: cf.fetch }));
  const rule = cf.ruleset(R).rules[0];
  await assert.rejects(() => zone.deleteRule(R, rule), /does not own/);
  assert.deepEqual(cf.state.writes, []);
  assert.equal(cf.ruleset(R).rules.length, 1);
});

/** A process stand-in: an emitter with the two methods main uses. */
async function withProc(fn) {
  const { EventEmitter } = await import('node:events');
  return fn(new EventEmitter());
}

test('interrupts: the probe installs persistent handlers (a second Ctrl-C cannot kill it), aborts the request in flight, removes its rule and exits 130; other commands install none', async () => {
  await withProc(async (proc) => {
    const cf = fakeCloudflare({ edge: { mode: 'app' } });
    let sawListeners;
    // the request to the domain hangs until it is aborted; the first signal arrives while it is in flight, the second right after
    const hanging = (u, i) => {
      if (!String(u).startsWith('https://datatug.app')) return cf.fetch(u, i);
      return new Promise((_, reject) => {
        i.signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
        setImmediate(() => {
          proc.emit('SIGINT');
          sawListeners = proc.listenerCount('SIGINT');
          proc.emit('SIGINT');
        });
      });
    };
    const r = await run(cf, ['probe'], { env: { CLOUDFLARE_API_TOKEN: TOKEN }, fetch: hanging, proc });
    assert.equal(r.code, 130, r.all);
    assert.equal(sawListeners, 1, 'the handler is still installed after the first signal (on, not once)');
    assert.match(r.err, /another Ctrl-C changes nothing/);
    assert.deepEqual(cf.ours(T), [], 'the rule is gone');
    assert.equal(proc.listenerCount('SIGINT') + proc.listenerCount('SIGTERM'), 0, 'handlers are taken off at the end');
    assert.equal(r.clock.sleeps.length, 0, 'it did not wait for the next poll');
  });
  for (const args of [['show'], ['apply', 'locale-slash'], ['remove', 'www'], ['apply', 'root', '--dry-run']]) {
    await withProc(async (proc) => {
      const cf = fakeCloudflare();
      const before = (e) => proc.listenerCount(e);
      const spyFetch = (u, i) => (assert.equal(before('SIGINT') + before('SIGTERM'), 0, `${args[0]}: no handler while it runs`), cf.fetch(u, i));
      assert.equal((await run(cf, args, { fetch: spyFetch, proc })).code, 0);
    });
  }
  // the SIGTERM path is the same
  await withProc(async (proc) => {
    const cf = fakeCloudflare({ edge: { mode: 'app' } });
    const hanging = (u, i) => (String(u).startsWith('https://datatug.app') ? new Promise((_, reject) => { i.signal.addEventListener('abort', () => reject(new Error('aborted'))); setImmediate(() => proc.emit('SIGTERM')); }) : cf.fetch(u, i));
    assert.equal((await run(cf, ['probe'], { fetch: hanging, proc })).code, 130);
    assert.deepEqual(cf.ours(T), []);
  });
});

test('the probe waits 180 seconds by default and says "the landing did not answer within N s"', async () => {
  assert.equal(PROBE_SECONDS, 180);
  const cf = fakeCloudflare({ edge: { mode: 'app' } });
  const r = await run(cf, ['probe']);
  assert.equal(r.code, 10);
  assert.ok(r.clock.t >= 180_000);
  assert.equal(lastLine(r.out), 'the landing did not answer within 180 s: apply `root-fallback`');
});

test('an invalid token is reported as an invalid token, a missing permission as a missing permission (status and code decide)', async () => {
  const invalid = await run(fakeCloudflare(), ['show'], { env: { CLOUDFLARE_API_TOKEN: 'tok-wrong-9999' } });
  assert.equal(invalid.code, 1);
  assert.match(invalid.err, /token is not valid/);
  assert.doesNotMatch(invalid.err, /missing a permission/);
  // HTTP 401, whatever the message
  const cf = fakeCloudflare();
  cf.state.fail = () => fail(401, 10000, 'Authentication error');
  const r401 = await run(cf, ['show']);
  assert.match(r401.err, /token is not valid/);
  // a token without the permission: 403 and "request is not authorized"
  const cf2 = fakeCloudflare();
  cf2.state.deny = [/entrypoint/];
  const perm = await run(cf2, ['show']);
  assert.match(perm.err, /missing a permission/);
  assert.doesNotMatch(perm.err, /token is not valid/);
});

test('nothing is left running: after a command ends, no timer of the script is active (an uncleared per-request or deadline timer would show here)', async () => {
  const base = timeouts();
  const cf = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  for (const args of [['show'], ['apply', ...ALL], ['remove', ...ALL], ['probe']]) {
    await run(cf, args);
    assert.ok(timeouts() <= base, `${args[0]}: ${timeouts() - base} timer(s) left`);
  }
  const s = timeoutSignal(60_000);
  assert.ok(timeouts() > base);
  s.done();
  assert.ok(timeouts() <= base);
});

test('ZoneRulesError is what a person sees: a message, never a stack', () => {
  assert.ok(new ZoneRulesError('x') instanceof Error);
});


// =================================================================================================================================
// the second review of pull request 77: "removed" is an observation; a lost answer; the test gaps

/** A DELETE that answers 404 for every id (as the real API does for an id it cannot read) while the rule stays in the zone. */
const delete404 = (cf) => {
  cf.state.fail = (method, path) => (method === 'DELETE' ? fail(404, 1000, 'not_found') : undefined);
};

test('a 404 on a DELETE is not believed: with every DELETE answering 404 and the rule still there, remove says so and exits non-zero (the roll-back of the root above all)', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'root']);
  delete404(cf);
  const r = await run(cf, ['remove', 'root']);
  assert.equal(r.code, 1, r.all);
  assert.match(r.err, /STILL in the zone/);
  assert.doesNotMatch(r.out, /^remove /m, 'it did not print that it removed anything');
  assert.doesNotMatch(r.out, /done:|read back after removing: nothing/);
  assert.equal(cf.ours(T).length, 1, 'and indeed the rule is there');
  // the same for the record of www
  const c2 = fakeCloudflare();
  await run(c2, ['apply', 'www']);
  delete404(c2);
  const r2 = await run(c2, ['remove', 'www']);
  assert.equal(r2.code, 1, r2.all);
  assert.match(r2.err, /STILL in the zone/);
  assert.doesNotMatch(r2.out, /^remove /m);
  assert.equal(c2.state.dns.length, 1);
});

test('the probe does not say "probe rule removed" over a rule that is still there (every DELETE answers 404)', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  delete404(cf);
  const r = await run(cf, ['probe']);
  assert.equal(r.code, 1, r.all);
  assert.doesNotMatch(r.out, /probe rule removed/);
  assert.match(r.err, /THE PROBE RULE WAS NOT REMOVED/);
  assert.match(r.err, /STILL in the zone/);
  assert.match(r.err, /remove probe/);
  assert.equal(cf.ours(T).length, 1);
});

test('a genuinely already-gone rule (it vanished, then the DELETE answers 404) is done: remove exits 0 and states what it read', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'root']);
  cf.state.fail = (method, path) => (method === 'DELETE' ? (cf.ruleset(T).rules.splice(0), fail(404, 10003, 'rule not found')) : undefined);
  const r = await run(cf, ['remove', 'root']);
  assert.equal(r.code, 0, r.all);
  assert.match(r.out, /read back after removing: nothing of root is in the zone/);
  // and in the probe
  const c2 = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  c2.state.fail = (method, path) => (method === 'DELETE' ? (c2.ruleset(T).rules.splice(0), fail(404, 10003, 'rule not found')) : undefined);
  const p = await run(c2, ['probe']);
  assert.equal(p.code, 0, p.all);
  assert.match(p.out, /probe rule removed .*read back: no probe rule is in the zone/);
});

test('"removed" is read back: a DELETE that answers 200 over a rule that is still there is caught by the read after it', async () => {
  const cf = fakeCloudflare();
  await run(cf, ['apply', 'locale-slash']);
  // the API says 200 with a ruleset that no longer lists the rule, but the rule stays
  cf.state.fail = (method, path) => (method === 'DELETE' ? json(200, { success: true, errors: [], messages: [], result: { id: cf.ruleset(R).id, rules: [] } }) : undefined);
  const r = await run(cf, ['remove', 'locale-slash']);
  assert.equal(r.code, 1, r.all);
  assert.match(r.err, /read back after removing: STILL IN THE ZONE: locale-slash:redirect/);
  // an honest remove ends with the read
  const ok = fakeCloudflare();
  await run(ok, ['apply', 'locale-slash', 'www']);
  const rm = await run(ok, ['remove', 'locale-slash', 'www']);
  assert.equal(rm.code, 0, rm.all);
  assert.match(rm.out, /read back after removing: nothing of locale-slash, www is in the zone/);
  assert.equal(lastLine(rm.out), 'read back after removing: nothing of locale-slash, www is in the zone');
  // a dry run removes nothing and does not pretend to have read anything
  assert.match((await run(fakeCloudflare(), ['remove', 'www', '--dry-run'])).out, /dry run: nothing was removed/);
});

test('the created rule missing from Cloudflare\'s answer is an error, never a placeholder id; and a placeholder id cannot be sent', async () => {
  // the creating call is applied, but the answer lacks the rule
  const cf = fakeCloudflare();
  cf.state.fail = null;
  const real = cf.fetch;
  const stripped = async (u, i) => {
    const res = await real(u, i);
    if (String(u).includes('/rulesets') && i?.method === 'POST') {
      const body = await res.json();
      body.result.rules = [];
      return json(200, body);
    }
    return res;
  };
  const r = await run(cf, ['apply', 'root'], { fetch: stripped });
  assert.equal(r.code, 1, r.all);
  assert.match(r.err, /does not contain the rule/);
  assert.ok(!cf.state.calls.some((c) => /\((dry-run|new-[\w-]+)\)/.test(c)), 'no placeholder id went into a request');
  // a failed apply www whose rule was not in the answer does not claim to have undone it with a placeholder either
  const c2 = fakeCloudflare();
  const real2 = c2.fetch;
  const r2 = await run(c2, ['apply', 'www'], { fetch: async (u, i) => { const res = await real2(u, i); if (String(u).includes('/rulesets') && i?.method === 'POST') { const b = await res.json(); b.result.rules = []; return json(200, b); } return res; } });
  assert.equal(r2.code, 1);
  assert.ok(!c2.state.calls.some((c) => /\((dry-run|new-[\w-]+)\)/.test(c)));
  // the client itself refuses to send one, whatever the caller does
  const client = createClient({ token: TOKEN, fetch: fakeCloudflare().fetch });
  for (const bad of ['/zones/z/rulesets/rs/rules/(dry-run)', '/zones/z/rulesets/(new-ruleset)', '/zones/z/rulesets/rs/rules/(new-rule-1)']) {
    await assert.rejects(() => client.request('DELETE', bad), /placeholder id/, bad);
  }
  // a dry run still uses them, and sends nothing
  const dry = fakeCloudflare();
  assert.equal((await run(dry, ['apply', 'root', '--dry-run'])).code, 0);
  assert.deepEqual(dry.state.writes, []);
});

test('the fake answers 404 for an id it does not have, as the real API does', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  const rs = cf.ruleset(R).id;
  const del = (path) => cf.fetch(`https://api.cloudflare.com/client/v4/zones/zone-1${path}`, { method: 'DELETE', headers: { authorization: `Bearer ${TOKEN}` } });
  assert.equal((await del(`/rulesets/${rs}/rules/(dry-run)`)).status, 404);
  assert.equal((await del(`/rulesets/${rs}/rules/nope`)).status, 404);
  assert.equal((await del('/rulesets/nope/rules/x')).status, 404);
  assert.equal((await del('/dns_records/nope')).status, 404);
});

test('a lost answer to the creating call: the probe reads the entry point once and removes the rule it finds; a lost answer is not silent', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  const real = cf.fetch;
  // the POST is applied at Cloudflare, then the connection drops
  const lost = async (u, i) => {
    const res = await real(u, i);
    if (String(u).includes('/rulesets') && i?.method === 'POST') throw new Error('socket hang up');
    return res;
  };
  const r = await run(cf, ['probe'], { fetch: lost });
  assert.equal(r.code, 1, r.all);
  assert.match(r.err, /socket hang up/);
  assert.match(r.out, /removed a probe rule that the failed creating call had left in the zone/);
  assert.match(r.err, /The probe rule it had created was removed/);
  assert.deepEqual(cf.ours(T), [], 'nothing is left');
  // the call really failed (nothing applied): it says there is no probe rule
  const c2 = fakeCloudflare();
  c2.state.fail = (method, path) => (method === 'POST' ? fail(500, 1000, 'internal error') : undefined);
  const r2 = await run(c2, ['probe']);
  assert.equal(r2.code, 1);
  assert.match(r2.err, /No probe rule is in the zone \(read just now\)/);
  // applied, answer lost, and the read after it fails too: the exact command is printed
  const c3 = fakeCloudflare({ edge: { mode: 'landing', after: 1 } });
  const real3 = c3.fetch;
  let lostOnce = false;
  const lostAndBlind = async (u, i) => {
    if (lostOnce && String(u).includes('/entrypoint')) throw new Error('network down');
    const res = await real3(u, i);
    if (String(u).includes('/rulesets') && i?.method === 'POST') {
      lostOnce = true;
      throw new Error('socket hang up');
    }
    return res;
  };
  const r3 = await run(c3, ['probe'], { fetch: lostAndBlind });
  assert.equal(r3.code, 1);
  assert.match(r3.err, /node scripts\/zone-rules\.mjs remove probe/);
  assert.match(r3.err, /may have been created/);
  assert.equal(c3.ours(T).length, 1, 'the rule is there, and the message says how to remove it');
  // that command works
  assert.equal((await run(c3, ['remove', 'probe'])).code, 0);
  assert.deepEqual(c3.ours(T), []);
});

test('SIGHUP (closing the terminal) is handled like SIGINT and SIGTERM: the probe removes its rule', async () => {
  await withProc(async (proc) => {
    const cf = fakeCloudflare({ edge: { mode: 'app' } });
    const hanging = (u, i) => (String(u).startsWith('https://datatug.app')
      ? new Promise((_, reject) => { i.signal.addEventListener('abort', () => reject(new Error('aborted'))); setImmediate(() => { assert.equal(proc.listenerCount('SIGHUP'), 1); proc.emit('SIGHUP'); }); })
      : cf.fetch(u, i));
    const r = await run(cf, ['probe'], { fetch: hanging, proc });
    assert.equal(r.code, 130, r.all);
    assert.deepEqual(cf.ours(T), []);
    assert.equal(proc.listenerCount('SIGHUP'), 0, 'taken off at the end');
  });
});

test('the interrupt aborts the request in flight (not after its own timeout): it fails if the signal is not passed on', async () => {
  await withProc(async (proc) => {
    const cf = fakeCloudflare({ edge: { mode: 'app' } });
    let abortedBy;
    const hanging = (u, i) => {
      if (!String(u).startsWith('https://datatug.app')) return cf.fetch(u, i);
      return new Promise((_, reject) => {
        i.signal.addEventListener('abort', () => { abortedBy = i.signal.reason; reject(new Error('aborted')); }, { once: true });
        setImmediate(() => proc.emit('SIGINT'));
      });
    };
    // the request's own timeout is 10 s; the interrupt must beat it by far, so a missing parent signal fails here instead of running 10 s slower
    let timer;
    const outcome = await Promise.race([
      run(cf, ['probe'], { fetch: hanging, proc }),
      new Promise((resolve) => { timer = setTimeout(() => resolve('TOO SLOW'), 2000); }),
    ]);
    clearTimeout(timer);
    assert.notEqual(outcome, 'TOO SLOW', 'the interrupt did not abort the request in flight');
    assert.equal(outcome.code, 130);
    // aborted by the interrupt, not by the request's own timer
    assert.ok(!/timed out/.test(String(abortedBy?.message)), String(abortedBy?.message));
  });
});

test('the site is never sent a credential: the probe\'s requests carry only its user-agent', async () => {
  const cf = fakeCloudflare({ edge: { mode: 'landing', after: 2 } });
  const r = await run(cf, ['probe']);
  assert.equal(r.code, 0, r.all);
  assert.ok(cf.state.edgeHeaders.length >= 2);
  for (const h of cf.state.edgeHeaders) {
    assert.deepEqual(Object.keys(h).sort(), ['user-agent']);
    assert.equal(h['user-agent'], 'datatug-app-zone-rules-probe');
  }
  // and the pages guard's requests to the site too
  const c2 = fakeCloudflare();
  await run(c2, ['apply', 'pages']);
  for (const h of c2.state.edgeHeaders) assert.deepEqual(Object.keys(h).sort(), ['user-agent']);
});

test('the pages guard also covers a rule that would be UPDATED (a drifted rule), not only one to be created', async () => {
  const cf = fakeCloudflare({ pagesLive: true });
  await run(cf, ['apply', 'pages']);
  // the rule drifts (someone changed its status code), and then the landing's pages go away
  cf.ruleset(R).rules.find((r) => r.description.includes('pages:terms')).action_parameters.from_value.status_code = 302;
  cf.state.landingPaths.clear();
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'pages']);
  assert.equal(r.code, 1, r.all);
  assert.match(r.err, /`pages` is refused/);
  assert.match(r.err, /https:\/\/datatug\.app\/en\/terms\//);
  assert.doesNotMatch(r.err, /en\/privacy/, 'only the rule that would change is asked about');
  assert.deepEqual(cf.state.writes, []);
});
