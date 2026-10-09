/**
 * zone-rules.mjs against a fake Cloudflare: an in-memory zone that holds rulesets and DNS records and REJECTS malformed requests
 * (unknown fields, a redirect without the query-string switch, an expression with an unknown field, a PATCH without the whole rule...).
 * The network and the clock are parameters of the code under test; nothing here mocks a global or starts a process.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { LOCALES } from '../../locales.mjs';
import {
  APP_HOST, OWNER_PREFIX, PAGES, PHASES, PROBE_APP, PROBE_LANDING, REDIRECT_STATUS, WWW_HOST, WWW_RECORD,
  declaredRules, main, ruleBody,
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
function fakeCloudflare({ foreign = {}, dns = [], edge = { mode: 'landing', after: 1 }, echoToken = false } = {}) {
  let n = 0;
  const id = (p) => `${p}${++n}`;
  const state = { rulesets: new Map(), dns: [...dns].map((r) => ({ id: id('dns'), ...r })), calls: [], writes: [], deny: [], fail: null, edgeRequests: 0, edge: { ...edge }, edgePaths: [] };
  for (const [phase, rules] of Object.entries(foreign)) {
    state.rulesets.set(phase, { id: id('rs'), name: 'default', kind: 'zone', phase, version: '1', rules: rules.map((r) => ({ id: id('foreign'), ref: undefined, version: '1', enabled: true, ...r })) });
  }
  const view = (rs) => ({ ...rs, rules: rs.rules.map((r) => ({ ...r, ref: r.ref ?? r.id, last_updated: '2026-10-09T00:00:00Z' })) });
  const ok = (result) => json(200, { success: true, errors: [], messages: [], result });

  function api(method, url, headers, body) {
    const path = url.pathname + url.search;
    state.calls.push(`${method} ${path}`);
    if (method !== 'GET') state.writes.push({ method, path, body });
    if (headers.authorization !== `Bearer ${TOKEN}`) return fail(401, 9109, 'Invalid access token');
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
    if ((m = path.match(/^\/client\/v4\/zones\/zone-1\/rulesets\/([\w-]+)(?:\/rules(?:\/([\w-]+))?)?$/))) {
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
        if (body.type !== 'A' || !/^\d+\.\d+\.\d+\.\d+$/.test(body.content ?? '') || typeof body.proxied !== 'boolean' || typeof body.ttl !== 'number' || !body.name?.endsWith('datatug.app')) return fail(400, 9005, 'invalid DNS record');
        if (state.dns.some((r) => r.name === body.name)) return fail(400, 81058, 'an identical record already exists');
        const rec = { id: id('dns'), ...body };
        state.dns.push(rec);
        return ok(rec);
      }
      const rec = state.dns.find((r) => path.endsWith(`/${r.id}`));
      if (!rec) return fail(404, 81044, 'record not found');
      if (method === 'PATCH') return ok(Object.assign(rec, body));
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
      state.edgeRequests++;
      state.edgePaths.push(url.pathname);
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
const ALL = ['root', 'locale-slash', 'pages', 'www'];
const foreignRule = (n, phase = R) =>
  phase === R
    ? { action: 'redirect', expression: `(http.host eq "datatug.app" and http.request.uri.path eq "/legacy-${n}")`, description: `someone else's rule ${n}`, action_parameters: { from_value: { target_url: { value: 'https://example.com/' }, status_code: 301, preserve_query_string: false } } }
    : { action: 'rewrite', expression: `(http.request.uri.path eq "/legacy-${n}")`, description: `someone else's rewrite ${n}`, action_parameters: { uri: { path: { value: '/x' } } } };
const writesOf = (cf) => cf.state.writes.map((w) => `${w.method} ${w.path.replace('/client/v4/zones/zone-1', '')}`);

// ---- the declarations -------------------------------------------------------------------------------------------------------------

test('the declared rules: names, the locale list from locales.mjs, the pages constant, one status constant', () => {
  const rules = declaredRules();
  assert.deepEqual(rules.map((r) => r.key), ['root:rewrite', 'root-fallback:redirect', 'locale-slash:redirect', ...PAGES.map((p) => `pages:${p}`), 'www:redirect']);
  assert.deepEqual(PAGES, ['terms', 'privacy', 'compare'], '/pricing is added by a later task');
  const locale = rules.find((r) => r.key === 'locale-slash:redirect');
  for (const l of LOCALES) assert.ok(locale.expression.includes(`"/${l}"`));
  for (const r of rules.filter((x) => x.kind === 'redirect')) {
    assert.equal(r.action_parameters.from_value.status_code, REDIRECT_STATUS);
    assert.equal(r.action_parameters.from_value.preserve_query_string, true, `${r.key} keeps the query string`);
  }
  assert.equal(REDIRECT_STATUS, 302);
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

test('apply on an empty zone creates both entry-point rulesets, the rules and the www record', async () => {
  const cf = fakeCloudflare();
  const r = await run(cf, ['apply', ...ALL]);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf).filter((w) => w === 'POST /rulesets'), ['POST /rulesets', 'POST /rulesets'], 'each phase\'s entry-point ruleset is created once, with the first group\'s rules in it');
  assert.equal(writesOf(cf).filter((w) => /^POST \/rulesets\/.+\/rules$/.test(w)).length, 4, 'the other rules are added to it one by one');
  assert.deepEqual(cf.ours(T).map((x) => x.description.split(' ')[1]), ['root:rewrite']);
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['locale-slash:redirect', 'pages:terms', 'pages:privacy', 'pages:compare', 'www:redirect']);
  assert.deepEqual(cf.state.dns.map(({ type, name, content, proxied, ttl }) => ({ type, name, content, proxied, ttl })), [{ type: 'A', name: WWW_HOST, content: '192.0.2.0', proxied: true, ttl: 1 }]);
  assert.match(r.out, /done: 7 created, 0 updated, 0 removed/);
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
  terms.action_parameters.from_value.status_code = 301;
  rs.rules.splice(rs.rules.findIndex((x) => x.description.includes('pages:privacy')), 1);
  const positions = rs.rules.map((x) => x.id);
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(writesOf(cf).map((w) => w.split(' ')[0]).sort(), ['PATCH', 'POST']);
  assert.equal(cf.state.writes.find((w) => w.method === 'PATCH').body.action_parameters.from_value.status_code, 302);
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
  assert.deepEqual(writesOf(cf).filter((w) => w.includes('rulesets')).map((w) => w.split(' ')[0]), Array(6).fill('POST'), 'each rule is added; no ruleset is created or replaced');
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
  stale.description = stale.description.replace('pages:terms', 'pages:pricing');
  cf.state.writes.length = 0;
  const r = await run(cf, ['apply', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.ok(!cf.ruleset(R).rules.some((x) => x.description.includes('pages:pricing')));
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
  assert.match(hand.out, /Status code:\s+302/);
  assert.match(hand.out, /Path: Rewrite to > Static >  \/en\//);
  assert.match(hand.out, /Type: A\s+Name: www\s+IPv4 address: 192\.0\.2\.0\s+Proxy status: Proxied/);
  assert.ok(!hand.all.includes(TOKEN));
});

// ---- remove -----------------------------------------------------------------------------------------------------------------------

test('remove takes out exactly the named groups; a second remove changes nothing and says so', async () => {
  const cf = fakeCloudflare({ foreign: { [R]: [foreignRule(1)] } });
  await run(cf, ['apply', ...ALL]);
  let r = await run(cf, ['remove', 'pages']);
  assert.equal(r.code, 0, r.all);
  assert.deepEqual(cf.ours(R).map((x) => x.description.split(' ')[1]), ['locale-slash:redirect', 'www:redirect']);
  assert.equal(cf.ours(T).length, 1);
  r = await run(cf, ['remove', 'pages']);
  assert.match(r.out, /no changes/);
  r = await run(cf, ['remove', 'www']);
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
  assert.equal(lastLine(r.out), PROBE_APP);
  assert.ok(r.clock.t >= 30_000, 'it waited the whole settle time before saying the app answers');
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
