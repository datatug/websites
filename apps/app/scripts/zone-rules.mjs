#!/usr/bin/env node
/**
 * The zone rules of datatug.app, declared in one place: show, apply, remove and a probe.
 *
 *   node scripts/zone-rules.mjs show [--by-hand]
 *   node scripts/zone-rules.mjs apply  <group>... [--dry-run]
 *   node scripts/zone-rules.mjs remove <group>... [--dry-run]
 *   node scripts/zone-rules.mjs probe  [--dry-run] [--probe-seconds N]
 *
 * Groups: root, root-fallback, locale-slash, pages, www  (remove also takes `probe`, for the rule an interrupted probe left).
 * Every command except `show --by-hand` needs CLOUDFLARE_API_TOKEN in the environment. The token is never printed.
 * `--dry-run` makes the READ calls it needs (it must know the zone) and prints each WRITING call instead of making it.
 *
 * Why zone rules: a Cloudflare Worker route cannot match a query string, so `datatug.app/?utm_source=x`, `datatug.app/en?x=1`
 * and the old datatug.io addresses cannot be routes, and `www.datatug.app` does not resolve. A rule matches a path whatever the query
 * string. The design and the fallbacks: spec/ideas/datatug-domain-roles.md ("Cloudflare's rules shape the routes").
 *
 * Exit codes: 0 success; 1 an error (a refusal names the missing token permission); 2 wrong usage; 10 the probe found that the
 * app answered (apply `root-fallback`); 130 interrupted (the probe's rule is removed first).
 *
 * ---- What the Cloudflare documentation settles, and what it leaves open (page addresses next to the code they justify) ----
 *
 * Phases, one entry-point ruleset per zone and phase:
 *   https://developers.cloudflare.com/rules/transform/url-rewrite/create-api/       rewrite rules live in `http_request_transform`, kind `zone`
 *   https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-api/   redirects: `http_request_dynamic_redirect`
 *   https://developers.cloudflare.com/ruleset-engine/rulesets-api/view/             GET /zones/{id}/rulesets/phases/{phase}/entrypoint
 *       OPEN: the page does not say what the endpoint answers when the phase has no ruleset. This script treats HTTP 404 as "none"
 *       (what the Rulesets API pages for managed rulesets describe: "if you received a 404 Not Found ... create it").
 * Adding, changing and removing ONE rule without sending the others:
 *   https://developers.cloudflare.com/ruleset-engine/rulesets-api/add-rule/      POST   /zones/{id}/rulesets/{rs}/rules   (appended at the end by default)
 *   https://developers.cloudflare.com/ruleset-engine/rulesets-api/update-rule/   PATCH  .../rules/{rule}  ("You must include all the rule fields that you want to be part of the new definition")
 *   https://developers.cloudflare.com/ruleset-engine/rulesets-api/delete-rule/   DELETE .../rules/{rule}
 *   The PUT of a whole ruleset (the page's examples) REPLACES every rule in it, so it is never used on a ruleset that exists.
 * Marking our rules: by a DESCRIPTION PREFIX (`datatug-app-zone-rules:`), not by `ref`. Why: the API reference says only "The reference of the
 *   rule (the rule's ID by default)" (https://developers.cloudflare.com/api/resources/rulesets/subresources/rules/methods/create/): it does not
 *   say whether `ref` is kept on update or must be unique, and the dashboard cannot set it. The description is "an informative description of
 *   the rule", stored as given, and it is the "Rule name" field of the dashboard, so a person who creates a rule by hand from `show --by-hand`
 *   gives it the same marker and this script then recognises and manages it.
 * Redirect fields: `action_parameters.from_value.{target_url.{value|expression}, status_code, preserve_query_string}`;
 *   status codes 301, 302, 307, 308; preserve_query_string is OFF by default, so it is always set:
 *   https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/
 * Rewrite fields: `action_parameters.uri.path.value` (static); "If you are only rewriting the URI path ... omit the `query` parameter":
 *   https://developers.cloudflare.com/rules/transform/url-rewrite/reference/parameters/
 *   OPEN: that page does not say outright that the query string is then kept (it follows from the omission). The probe does not test it;
 *   the smoke test's `/?utm_source=smoke` check, once `--root-is-landing` is on, does.
 * Order: Single Redirects run BEFORE URL Rewrite Rules (https://developers.cloudflare.com/rules/url-forwarding/ "Execution order"), so
 *   the redirect expressions see the original path, and a redirect and the root rewrite never act on the same request.
 * Expression fields: http.host, http.request.uri.path (no query string), http.request.uri.query (without the `?`):
 *   https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.uri.query/
 * The originless address for a proxied `www`: A 192.0.2.0 (or AAAA 100::), "reserved placeholder addresses for originless setups":
 *   https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#redirect-between-www-and-root-domain
 *   https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/#originless-setups
 *   A redirect rule needs the hostname proxied (https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-api/ note).
 * DNS records: POST/GET/PATCH/DELETE /zones/{id}/dns_records, ttl 1 = automatic, `comment` is free text:
 *   https://developers.cloudflare.com/api/resources/dns/subresources/records/methods/create/
 * Token permissions named in refusals: Single Redirect (Edit) for redirects; Transform Rules (Edit) for rewrites (the rewrite page lists the
 *   wording "Account > Transform Rules > Edit"; the API reference lists "Zone Transform Rules Write" - OPEN which a given token UI offers);
 *   DNS (Edit); Zone (Read) to find the zone.
 * Plan limits: Free allows 10 rewrite and 10 redirect rules; this script declares at most 1 and 7.
 */
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../locales.mjs';
import { APP_ROOT, HEADLINE } from './post-deploy-smoke.mjs';
import { APP_HOST, PAGES, WWW_HOST } from './zone-config.mjs';

export const ZONE_NAME = 'datatug.app';
export { APP_HOST, WWW_HOST, PAGES };
export const API_BASE = 'https://api.cloudflare.com/client/v4';

/** Every redirect is temporary for now; a later task makes them permanent by changing this one constant (301 or 308). */
export const REDIRECT_STATUS = 302;

/** PAGES (the names redirected to `/en/<name>/`) lives in zone-config.mjs, shared with the smoke test: adding `'pricing'` there is the whole change. */

/** Written into every rule's description (the dashboard's "Rule name") and into the DNS record's comment: how we recognise our own. */
export const OWNER_PREFIX = 'datatug-app-zone-rules:';

export const PHASES = { rewrite: 'http_request_transform', redirect: 'http_request_dynamic_redirect' };
export const GROUPS = ['root', 'root-fallback', 'locale-slash', 'pages', 'www'];
const REMOVABLE = [...GROUPS, 'probe'];
const PHASE_LABEL = { [PHASES.rewrite]: 'Rewrite rules (phase http_request_transform)', [PHASES.redirect]: 'Redirect rules (phase http_request_dynamic_redirect)' };
const PERMISSION = {
  zone: 'Zone > Zone > Read',
  [PHASES.rewrite]: 'Zone > Transform Rules > Edit',
  [PHASES.redirect]: 'Zone > Single Redirect > Edit',
  dns: 'Zone > DNS > Edit',
};

/** The one DNS record this script owns: a proxied `www` that points nowhere real, so that Cloudflare answers it and applies the `www` rule. */
export const WWW_RECORD = {
  type: 'A',
  name: WWW_HOST,
  content: '192.0.2.0',
  proxied: true,
  ttl: 1,
  comment: `${OWNER_PREFIX} www - originless record; the rule www:redirect sends it to ${APP_HOST}. Created and removed together.`,
};

const q = (s) => JSON.stringify(s);
const onHost = `http.host eq ${q(APP_HOST)}`;
const redirect = (target, { dynamic = false } = {}) => ({
  action: 'redirect',
  action_parameters: { from_value: { target_url: dynamic ? { expression: target } : { value: target }, status_code: REDIRECT_STATUS, preserve_query_string: true } },
});

/** The rules, in the order they are created. `group:name` is the key, written into the description. */
export function declaredRules() {
  const locales = LOCALES.map((l) => `/${l}`);
  return [
    {
      key: 'root:rewrite', group: 'root', phase: PHASES.rewrite, kind: 'rewrite',
      summary: 'serve /en/ for / (address bar and query string unchanged)',
      expression: `(${onHost} and http.request.uri.path eq "/")`,
      action: 'rewrite',
      action_parameters: { uri: { path: { value: '/en/' } } },
    },
    {
      key: 'root-fallback:redirect', group: 'root-fallback', phase: PHASES.redirect, kind: 'redirect',
      summary: 'redirect / with a query string to /en/, query string kept',
      expression: `(${onHost} and http.request.uri.path eq "/" and http.request.uri.query ne "")`,
      ...redirect(`https://${APP_HOST}/en/`),
    },
    {
      key: 'locale-slash:redirect', group: 'locale-slash', phase: PHASES.redirect, kind: 'redirect',
      summary: `redirect ${locales.join(' and ')} to the same path with a slash, query string kept`,
      expression: `(${onHost} and http.request.uri.path in {${locales.map(q).join(' ')}})`,
      ...redirect(`concat("https://${APP_HOST}", http.request.uri.path, "/")`, { dynamic: true }),
    },
    ...PAGES.map((name) => ({
      key: `pages:${name}`, group: 'pages', phase: PHASES.redirect, kind: 'redirect',
      summary: `redirect /${name} and /${name}/ to /en/${name}/, query string kept`,
      expression: `(${onHost} and http.request.uri.path in {${q(`/${name}`)} ${q(`/${name}/`)}})`,
      ...redirect(`https://${APP_HOST}/en/${name}/`),
    })),
    {
      key: 'www:redirect', group: 'www', phase: PHASES.redirect, kind: 'redirect',
      summary: `redirect ${WWW_HOST} to https://${APP_HOST}, path and query string kept`,
      expression: `(http.host eq ${q(WWW_HOST)})`,
      ...redirect(`concat("https://${APP_HOST}", http.request.uri.path)`, { dynamic: true }),
    },
  ];
}

/** The body sent to Cloudflare for a declared rule. */
export const ruleBody = (d) => ({ action: d.action, expression: d.expression, description: `${OWNER_PREFIX} ${d.key} - ${d.summary}`, enabled: true, action_parameters: d.action_parameters });

// ---------------------------------------------------------------------------------------------------------------------------------
// errors and the API client

/** An error to show to a person: its message is the whole output, no stack. */
export class ZoneRulesError extends Error {}
class Interrupted extends Error {}

/** A client for the API. `fetch` is a parameter so that tests run this code against a fake Cloudflare. */
export function createClient({ token, fetch: fetchImpl = globalThis.fetch, dryRun = false, out = () => {}, timeoutMs = 30_000 }) {
  const redact = (text) => (token ? String(text).split(token).join('[token]') : String(text));
  async function request(method, path, { body, need, doing, allow404 = false } = {}) {
    if (dryRun && method !== 'GET') {
      out(`DRY RUN  ${method} ${path}${body === undefined ? '' : `\n${JSON.stringify(body, null, 2).replace(/^/gm, '           ')}`}`);
      const rules = body?.rules?.map((r, i) => ({ ...r, id: `(new-rule-${i + 1})` })) ?? [];
      return { success: true, result: { id: '(new-ruleset)', rules } };
    }
    let res;
    try {
      res = await fetchImpl(`${API_BASE}${path}`, {
        method,
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (e) {
      throw new ZoneRulesError(redact(`${doing ?? `${method} ${path}`}: the request to Cloudflare failed (${e instanceof Error ? e.message : e})`));
    }
    const text = await res.text();
    let json;
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      json = undefined;
    }
    if (res.status === 404 && allow404) return null;
    const errors = Array.isArray(json?.errors) ? json.errors : [];
    if (res.ok && json && json.success !== false) return json;
    const detail = errors.map((e) => `${e.message ?? e.code}`).join('; ') || `HTTP ${res.status}`;
    if (res.status === 401 || res.status === 403 || /not authori[sz]ed|authentication error|permission/i.test(detail)) {
      throw new ZoneRulesError(
        redact(
          `Cloudflare refused: "${detail}" (HTTP ${res.status}) while ${doing ?? `${method} ${path}`}.\n` +
            `The API token is missing a permission${need ? `: ${need}, on the zone ${ZONE_NAME}` : ''}.\n` +
            `Add it (Cloudflare dashboard > My Profile > API Tokens > edit the token), or create the rules by hand: node scripts/zone-rules.mjs show --by-hand`,
        ),
      );
    }
    throw new ZoneRulesError(redact(`Cloudflare answered ${res.status} (${detail}) while ${doing ?? `${method} ${path}`}`));
  }
  return { request, redact, dryRun };
}

const sleepFor = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new Interrupted('interrupted'));
    const t = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(t);
      reject(new Interrupted('interrupted'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });

// ---------------------------------------------------------------------------------------------------------------------------------
// the zone: reads are memoised per phase; every write goes through here, so a rule that is not ours is never named in a write

const isOwned = (rule) => typeof rule.description === 'string' && rule.description.startsWith(OWNER_PREFIX);
const keyOf = (rule) => rule.description.slice(OWNER_PREFIX.length).trim().split(/\s+/)[0];
const groupOf = (key) => key.split(':')[0];

/** `want` is contained in `have`, recursively (Cloudflare may add defaults of its own to action_parameters). */
function contains(have, want) {
  if (want && typeof want === 'object') return have && typeof have === 'object' && Object.entries(want).every(([k, v]) => contains(have[k], v));
  return have === want;
}
const sameRule = (existing, body) =>
  existing.description === body.description && existing.expression === body.expression && existing.action === body.action && existing.enabled !== false && contains(existing.action_parameters, body.action_parameters);
const sameRecord = (existing, want) => existing.type === want.type && existing.content === want.content && existing.proxied === want.proxied && existing.comment === want.comment;

export class Zone {
  constructor(client, id) {
    this.client = client;
    this.id = id;
    this.entries = new Map();
  }
  static async find(client, name = ZONE_NAME) {
    const json = await client.request('GET', `/zones?name=${encodeURIComponent(name)}`, { need: PERMISSION.zone, doing: `looking up the zone ${name}` });
    const zone = json.result?.find((z) => z.name === name);
    if (!zone) throw new ZoneRulesError(`the zone ${name} is not visible to this token (no zone of that name; the token may be limited to other zones)`);
    return new Zone(client, zone.id);
  }
  /** The entry-point ruleset of a phase: `{ id: null, rules: [] }` when the zone has none yet. */
  async entry(phase) {
    if (!this.entries.has(phase)) {
      const json = await this.client.request('GET', `/zones/${this.id}/rulesets/phases/${phase}/entrypoint`, { need: PERMISSION[phase], doing: `reading the ${phase} rules`, allow404: true });
      this.entries.set(phase, json ? { id: json.result.id, rules: json.result.rules ?? [] } : { id: null, rules: [] });
    }
    return this.entries.get(phase);
  }
  adopt(entry, json) {
    if (this.client.dryRun) entry.id ??= json.result.id;
    else {
      entry.id = json.result.id;
      entry.rules = json.result.rules ?? entry.rules;
    }
  }
  /** Adds rules to the end of the phase's ruleset (creating the entry-point ruleset, with these rules in it, when the phase has none). */
  async createRules(phase, bodies) {
    const entry = await this.entry(phase);
    const need = PERMISSION[phase];
    if (!entry.id) {
      const json = await this.client.request('POST', `/zones/${this.id}/rulesets`, { body: { name: 'default', description: '', kind: 'zone', phase, rules: bodies }, need, doing: `creating the ${phase} ruleset` });
      this.adopt(entry, json);
    } else {
      for (const body of bodies) {
        const json = await this.client.request('POST', `/zones/${this.id}/rulesets/${entry.id}/rules`, { body, need, doing: `adding a rule to the ${phase} ruleset` });
        this.adopt(entry, json);
      }
    }
    return bodies.map((b) => entry.rules.findLast((r) => r.description === b.description) ?? { id: '(dry-run)', ...b });
  }
  async updateRule(phase, existing, body) {
    const entry = await this.entry(phase);
    const json = await this.client.request('PATCH', `/zones/${this.id}/rulesets/${entry.id}/rules/${existing.id}`, { body, need: PERMISSION[phase], doing: `updating a rule of the ${phase} ruleset` });
    this.adopt(entry, json);
  }
  async deleteRule(phase, rule) {
    const entry = await this.entry(phase);
    if (!isOwned(rule)) throw new Error('refusing to delete a rule this script does not own'); // a guard against a bug, not an expected path
    const json = await this.client.request('DELETE', `/zones/${this.id}/rulesets/${entry.id}/rules/${rule.id}`, { need: PERMISSION[phase], doing: `removing a rule of the ${phase} ruleset` });
    this.adopt(entry, json);
  }
  async record() {
    if (this.dns === undefined) {
      const json = await this.client.request('GET', `/zones/${this.id}/dns_records?name=${encodeURIComponent(WWW_HOST)}`, { need: PERMISSION.dns, doing: `reading the DNS records of ${WWW_HOST}` });
      this.dns = json.result ?? [];
    }
    return this.dns;
  }
}

/** The owned rules of a phase, with a refusal when two of them claim one key (a person copied a rule). */
function ownedRules(entry) {
  const owned = entry.rules.filter(isOwned);
  const seen = new Set();
  for (const r of owned) {
    const k = keyOf(r);
    if (seen.has(k)) throw new ZoneRulesError(`two rules in the zone carry the key ${k} (description prefix ${OWNER_PREFIX}); remove the duplicate by hand, then run again`);
    seen.add(k);
  }
  return owned;
}

const phasesOf = (groups) => [...new Set(groups.flatMap((g) => (g === 'root' ? [PHASES.rewrite] : g === 'probe' ? [PHASES.rewrite] : [PHASES.redirect])))];

/** What each rule of the groups needs: create / update / keep, and stale rules we own in those groups that are no longer declared. */
async function planRules(zone, groups) {
  const ops = [];
  const declared = declaredRules().filter((d) => groups.includes(d.group));
  for (const phase of phasesOf(groups)) {
    const owned = ownedRules(await zone.entry(phase));
    for (const d of declared.filter((x) => x.phase === phase)) {
      const existing = owned.find((r) => keyOf(r) === d.key);
      const body = ruleBody(d);
      ops.push({ phase, key: d.key, body, existing, op: !existing ? 'create' : sameRule(existing, body) ? 'keep' : 'update' });
    }
    for (const r of owned) {
      if (groups.includes(groupOf(keyOf(r))) && !declared.some((d) => d.key === keyOf(r))) ops.push({ phase, key: keyOf(r), existing: r, op: 'delete' });
    }
  }
  return ops;
}

async function planRecord(zone, mode, log) {
  const wantPresent = mode === 'apply';
  const records = await zone.record();
  const owned = records.filter((r) => typeof r.comment === 'string' && r.comment.startsWith(OWNER_PREFIX));
  const foreign = records.filter((r) => !owned.includes(r));
  if (foreign.length && !wantPresent) {
    log(`left alone: the record ${WWW_HOST} is not ours (${foreign[0].type} ${foreign[0].content})`);
    return { op: 'keep' };
  }
  if (foreign.length) {
    const f = foreign[0];
    throw new ZoneRulesError(
      `the zone already has a record ${WWW_HOST} that this script does not own (${f.type} ${f.content}, ${f.proxied ? 'proxied' : 'DNS only'}); it is left alone and the group www is refused.\n` +
        `Remove it, or give it the comment "${OWNER_PREFIX} www" if it is the originless record you want this script to manage.`,
    );
  }
  const existing = owned[0];
  if (!wantPresent) return { existing, op: existing ? 'delete' : 'keep' };
  return { existing, op: !existing ? 'create' : sameRecord(existing, WWW_RECORD) ? 'keep' : 'update' };
}

/** `root` and `root-fallback` are never applied together (the fallback is the second best, used only when the probe fails). */
async function assertRootExclusive(zone, groups) {
  const mine = ['root', 'root-fallback'].filter((g) => groups.includes(g));
  if (mine.length === 2) throw new ZoneRulesError('`root` and `root-fallback` are never applied together: run the probe, then apply the one it names');
  if (!mine.length) return;
  const other = mine[0] === 'root' ? 'root-fallback' : 'root';
  const phase = other === 'root' ? PHASES.rewrite : PHASES.redirect;
  const owned = ownedRules(await zone.entry(phase)).filter((r) => groupOf(keyOf(r)) === other);
  if (owned.length) throw new ZoneRulesError(`\`${mine[0]}\` is refused: \`${other}\` is applied in the zone and the two are never applied together. Run \`remove ${other}\` first.`);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// apply / remove: a group is done completely or undone (the www rule and its record above all)

async function rollback(undo, log) {
  const failed = [];
  for (const step of undo.reverse()) {
    try {
      await step.run();
      log(`undone   ${step.label}`);
    } catch (e) {
      failed.push(`${step.label}: ${e instanceof Error ? e.message : e}`);
    }
  }
  return failed;
}

const recordFields = ({ type, name, content, proxied, ttl, comment }) => ({ type, name, content, proxied, ttl, comment });

async function runGroup(zone, group, mode, log) {
  const undo = [];
  const counts = { created: 0, updated: 0, removed: 0 };
  try {
    const steps = [];
    const plan = await planRules(zone, [group]);
    // remove: every rule we own in the group goes, declared or not; apply: create, update or keep the declared ones, drop the stale ones
    const ruleSteps = mode === 'remove' ? plan.filter((o) => o.existing).map((o) => ({ ...o, op: 'delete' })) : plan;
    const dnsPlan = group === 'www' ? await planRecord(zone, mode, log) : undefined;

    const doRules = async () => {
      for (const phase of [...new Set(ruleSteps.map((o) => o.phase))]) {
        const mine = ruleSteps.filter((o) => o.phase === phase);
        const creates = mine.filter((o) => o.op === 'create');
        if (creates.length) {
          const made = await zone.createRules(phase, creates.map((o) => o.body));
          creates.forEach((o, i) => {
            log(`create   ${o.key}`);
            counts.created++;
            undo.push({ label: `remove ${o.key}`, run: () => zone.deleteRule(phase, made[i]) });
          });
        }
        for (const o of mine.filter((x) => x.op === 'update')) {
          await zone.updateRule(phase, o.existing, o.body);
          log(`update   ${o.key}`);
          counts.updated++;
          const before = o.existing;
          undo.push({
            label: `restore ${o.key}`,
            run: () => zone.updateRule(phase, before, { action: before.action, expression: before.expression, description: before.description, enabled: before.enabled !== false, action_parameters: before.action_parameters }),
          });
        }
        for (const o of mine.filter((x) => x.op === 'delete')) {
          await zone.deleteRule(phase, o.existing);
          log(`remove   ${o.key}`);
          counts.removed++;
          const b = o.existing;
          undo.push({ label: `re-create ${o.key}`, run: () => zone.createRules(phase, [{ action: b.action, expression: b.expression, description: b.description, enabled: b.enabled !== false, action_parameters: b.action_parameters }]) });
        }
        for (const o of mine.filter((x) => x.op === 'keep')) log(`unchanged ${o.key}`);
      }
    };
    const doRecord = async () => {
      const dns = `/zones/${zone.id}/dns_records`;
      const need = PERMISSION.dns;
      const { existing, op } = dnsPlan;
      if (op === 'create') {
        const json = await zone.client.request('POST', dns, { body: WWW_RECORD, need, doing: `creating the DNS record ${WWW_HOST}` });
        log(`create   DNS ${WWW_HOST}`);
        counts.created++;
        undo.push({ label: `remove DNS ${WWW_HOST}`, run: () => zone.client.request('DELETE', `${dns}/${json.result.id}`, { need, doing: `removing the DNS record ${WWW_HOST}` }) });
      } else if (op === 'update') {
        await zone.client.request('PATCH', `${dns}/${existing.id}`, { body: WWW_RECORD, need, doing: `updating the DNS record ${WWW_HOST}` });
        log(`update   DNS ${WWW_HOST}`);
        counts.updated++;
        undo.push({ label: `restore DNS ${WWW_HOST}`, run: () => zone.client.request('PATCH', `${dns}/${existing.id}`, { body: recordFields(existing), need, doing: `restoring the DNS record ${WWW_HOST}` }) });
      } else if (op === 'delete') {
        await zone.client.request('DELETE', `${dns}/${existing.id}`, { need, doing: `removing the DNS record ${WWW_HOST}` });
        log(`remove   DNS ${WWW_HOST}`);
        counts.removed++;
        undo.push({ label: `re-create DNS ${WWW_HOST}`, run: () => zone.client.request('POST', dns, { body: recordFields(existing), need, doing: `re-creating the DNS record ${WWW_HOST}` }) });
      } else log(`unchanged DNS ${WWW_HOST}`);
    };
    // A proxied record without its rule turns "does not resolve" into an error page; a rule without its record does nothing.
    // So the rule comes first on the way in, and the record goes first on the way out.
    steps.push(...(group === 'www' && mode === 'remove' ? [doRecord, doRules] : group === 'www' ? [doRules, doRecord] : [doRules]));
    for (const step of steps) await step();
  } catch (e) {
    const failed = await rollback(undo, log);
    const base = e instanceof Error ? e.message : String(e);
    throw new ZoneRulesError(
      `${base}\nGroup ${group}: ${undo.length || failed.length ? 'its earlier steps were rolled back.' : 'nothing had been changed.'}` +
        (failed.length ? `\nTHE ROLLBACK ALSO FAILED, fix by hand: ${failed.join(' | ')}` : ''),
    );
  }
  return counts;
}

async function runGroups(zone, groups, mode, log) {
  const total = { created: 0, updated: 0, removed: 0 };
  for (const g of groups) {
    const c = await runGroup(zone, g, mode, log);
    for (const k of Object.keys(total)) total[k] += c[k];
  }
  const changed = total.created + total.updated + total.removed;
  log(changed ? `done: ${total.created} created, ${total.updated} updated, ${total.removed} removed${zone.client.dryRun ? ' (dry run: nothing was changed)' : ''}` : mode === 'remove' ? 'no changes: none of these is in the zone' : 'no changes: everything is already as declared');
}

export async function apply(zone, groups, log) {
  await assertRootExclusive(zone, groups);
  await runGroups(zone, groups, 'apply', log);
}
export async function remove(zone, groups, log) {
  await runGroups(zone, groups, 'remove', log);
}

// ---------------------------------------------------------------------------------------------------------------------------------
// show

export async function show(zone, log) {
  const declared = declaredRules();
  let create = 0, update = 0, stale = 0, foreignTotal = 0;
  log(`Zone ${ZONE_NAME} (${zone.id})`);
  for (const phase of Object.values(PHASES)) {
    const entry = await zone.entry(phase);
    const owned = ownedRules(entry);
    const foreign = entry.rules.length - owned.length;
    foreignTotal += foreign;
    log('');
    log(`${PHASE_LABEL[phase]}: ${entry.id ? `entry-point ruleset ${entry.id}, ${owned.length} rule(s) of this script, ${foreign} of others (never touched)` : 'the zone has no ruleset for this phase yet (apply creates it)'}`);
    for (const d of declared.filter((x) => x.phase === phase)) {
      const existing = owned.find((r) => keyOf(r) === d.key);
      const body = ruleBody(d);
      // `root` and `root-fallback` are alternatives: absent is not a difference (the probe names the one to apply)
      const alternative = d.group === 'root' || d.group === 'root-fallback';
      const state = !existing ? (alternative ? 'optional ' : 'missing  ') : sameRule(existing, body) ? 'ok       ' : 'differs  ';
      if (!existing && !alternative) create++;
      else if (state.startsWith('differs')) update++;
      log(`  ${state} ${d.key}: ${d.summary}`);
      if (existing && state.startsWith('differs')) log(`             now:  ${existing.expression} -> ${JSON.stringify(existing.action_parameters)}${existing.enabled === false ? ' (switched off)' : ''}`);
    }
    for (const r of owned.filter((r) => !declared.some((d) => d.key === keyOf(r)))) {
      stale++;
      log(`  stale     ${keyOf(r)}: ours, but no longer declared (apply/remove of its group deletes it)`);
    }
  }
  const records = await zone.record();
  const ours = records.find((r) => typeof r.comment === 'string' && r.comment.startsWith(OWNER_PREFIX));
  log('');
  if (ours) {
    const ok = sameRecord(ours, WWW_RECORD);
    if (!ok) update++;
    log(`DNS ${WWW_HOST}: ${ok ? 'ok       ' : 'differs  '} ${ours.type} ${ours.content}, ${ours.proxied ? 'proxied' : 'DNS only'} (ours)`);
  } else if (records.length) log(`DNS ${WWW_HOST}: a record of someone else (${records[0].type} ${records[0].content}); never touched, and the group www is refused while it exists`);
  else {
    create++;
    log(`DNS ${WWW_HOST}: missing   (would create A ${WWW_RECORD.content}, proxied)`);
  }
  const rootBoth = ownedRules(await zone.entry(PHASES.rewrite)).some((r) => groupOf(keyOf(r)) === 'root') && ownedRules(await zone.entry(PHASES.redirect)).some((r) => groupOf(keyOf(r)) === 'root-fallback');
  log('');
  if (rootBoth) log('CONFLICT: `root` and `root-fallback` both exist in the zone; they are never applied together. Remove one.');
  log(`Difference from "everything applied": ${create} to create, ${update} to update, ${stale} stale to remove; ${foreignTotal} rule(s) of others in these rulesets stay as they are.`);
  log('(`root` and `root-fallback` are alternatives, never both: "optional" means the probe has not named it. Neither counts as a difference while absent.)');
}

/** For a person: the exact dashboard fields of every rule. No network, no token. */
export function byHand() {
  const lines = [];
  const rules = declaredRules();
  lines.push(
    `Rules of ${ZONE_NAME}, by hand in the Cloudflare dashboard (zone ${ZONE_NAME}: Rules > Overview > Create rule). ${rules.length} rules and 1 DNS record.`,
    `Give each rule the Rule name below EXACTLY, with its prefix "${OWNER_PREFIX}": the script then recognises the rule as its own and \`show\`, \`apply\` and \`remove\` manage it.`,
    'Group rules: `root` and `root-fallback` are alternatives (create one, never both); the `www` rule and the DNS record are created together, never one without the other.',
    'Redirect rules run before rewrite rules. Click "Deploy" on each rule.',
    '',
  );
  rules.forEach((d, i) => {
    const body = ruleBody(d);
    lines.push(`--- ${i + 1}. ${d.key}   (group ${d.group})`);
    if (d.kind === 'rewrite') {
      lines.push(
        '  Create rule > URL Rewrite Rule',
        `  Rule name:                  ${body.description}`,
        '  If incoming requests match: Custom filter expression, expression editor, paste:',
        `      ${d.expression}`,
        '  Then, Path: Rewrite to > Static >  /en/',
        '  Then, Query: Preserve',
      );
    } else {
      const t = d.action_parameters.from_value.target_url;
      lines.push(
        '  Create rule > Redirect Rule',
        `  Rule name:                  ${body.description}`,
        '  When incoming requests match: Custom filter expression, expression editor, paste:',
        `      ${d.expression}`,
        `  Then, Target URL (${t.value ? 'static' : 'dynamic'}):  ${t.value ?? t.expression}`,
        `  Then, Status code:          ${d.action_parameters.from_value.status_code}`,
        '  Then, Preserve query string: ON',
      );
    }
    lines.push('');
  });
  lines.push(
    `--- ${rules.length + 1}. DNS record for www   (group www; create it with the rule www:redirect)`,
    '  DNS > Records > Add record',
    `  Type: ${WWW_RECORD.type}    Name: www    IPv4 address: ${WWW_RECORD.content}    Proxy status: Proxied    TTL: Auto`,
    `  Comment: ${WWW_RECORD.comment}`,
    '  (192.0.2.0 is a reserved placeholder for "originless" records: the request never reaches it, Cloudflare answers with the rule.)',
  );
  return lines.join('\n');
}

// ---------------------------------------------------------------------------------------------------------------------------------
// the probe: "is a rewritten path matched against Worker routes?"

export const PROBE_LANDING = 'the rewrite reaches the landing: apply `root`';
export const PROBE_APP = 'the app answered: apply `root-fallback`';

/**
 * One temporary rewrite from a path nothing serves to `/en/`; then the path is requested until the landing answers. The app answers the path
 * BEFORE the rule has reached the edge too, so "the app answered" is only a verdict once `timeoutMs` has passed without the landing ever
 * answering; the landing answering ends the wait at once. The rule is removed whatever happened (finally), and a rule an earlier, killed probe
 * left is removed first.
 */
export async function probe(zone, { fetch: fetchImpl, sleep = sleepFor, now = Date.now, log, signal, host = APP_HOST, timeoutMs = 60_000, intervalMs = 5_000, requestTimeoutMs = 10_000, random = () => Math.random().toString(36).slice(2, 10) }) {
  const phase = PHASES.rewrite;
  const path = `/__zone-rule-probe-${random()}`;
  const key = 'probe:rewrite';
  const body = {
    action: 'rewrite',
    expression: `(http.host eq ${q(host)} and http.request.uri.path eq ${q(path)})`,
    description: `${OWNER_PREFIX} ${key} - temporary: rewrite ${path} to /en/ (removed when the probe ends)`,
    enabled: true,
    action_parameters: { uri: { path: { value: '/en/' } } },
  };
  for (const old of ownedRules(await zone.entry(phase)).filter((r) => keyOf(r) === key)) {
    await zone.deleteRule(phase, old);
    log(`removed a probe rule an earlier run left behind (${old.id})`);
  }
  if (zone.client.dryRun) {
    await zone.createRules(phase, [body]);
    log(`DRY RUN  would then request https://${host}${path} every ${intervalMs / 1000}s for up to ${timeoutMs / 1000}s until the landing answers, and remove the rule`);
    return 'dry-run';
  }
  const [rule] = await zone.createRules(phase, [body]);
  log(`probe rule created (${rule.id}): ${path} -> /en/`);
  let verdict;
  let failure;
  try {
    const url = `https://${host}${path}`;
    const start = now();
    let appAnswers = 0;
    let last = 'no answer';
    for (;;) {
      if (signal?.aborted) throw new Interrupted('interrupted');
      try {
        const res = await fetchImpl(url, { redirect: 'manual', signal: AbortSignal.timeout(requestTimeoutMs), headers: { 'user-agent': 'datatug-app-zone-rules-probe' } });
        const text = await res.text();
        const html = /text\/html/i.test(res.headers.get('content-type') ?? '');
        if (res.status === 200 && html && !text.includes(APP_ROOT) && HEADLINE.test(text) && /<html[^>]*\blang="en"/.test(text)) {
          verdict = 'landing';
          break;
        }
        if (res.status === 200 && html && text.includes(APP_ROOT)) {
          appAnswers++;
          last = 'the app answered';
        } else last = `status ${res.status}, neither the landing nor the app`;
      } catch (e) {
        if (e instanceof Interrupted) throw e;
        last = e instanceof Error ? e.message : String(e);
      }
      if (now() - start >= timeoutMs) break;
      await sleep(intervalMs, signal);
    }
    if (!verdict) {
      if (appAnswers) verdict = 'app';
      else throw new ZoneRulesError(`the probe timed out after ${Math.round(timeoutMs / 1000)}s: neither the landing nor the app answered ${url} (last: ${last}). The probe rule is being removed.`);
    }
  } catch (e) {
    failure = e;
  }
  let cleanup;
  try {
    await zone.deleteRule(phase, rule);
    log(`probe rule removed (${rule.id})`);
  } catch (e) {
    cleanup = e;
  }
  if (cleanup) {
    throw new ZoneRulesError(`THE PROBE RULE WAS NOT REMOVED (${rule.id}, description starts "${OWNER_PREFIX} ${key}"): ${cleanup instanceof Error ? cleanup.message : cleanup}\nRun \`node scripts/zone-rules.mjs remove probe\`, or delete it in the dashboard.${failure ? `\n(The probe itself failed first: ${failure.message})` : ''}`);
  }
  if (failure) throw failure;
  return verdict;
}

// ---------------------------------------------------------------------------------------------------------------------------------
// the command line

const USAGE = `usage: node scripts/zone-rules.mjs <command> [options]
  show [--by-hand]                 what this script owns in the zone, what it would create, the difference; --by-hand: the dashboard fields (no token needed)
  apply <group>... [--dry-run]     create or update the groups (idempotent)
  remove <group>... [--dry-run]    the reverse
  probe [--dry-run] [--probe-seconds N]   is a rewritten path matched against Worker routes? (exit 0: apply root; 10: apply root-fallback)
groups: ${GROUPS.join(', ')}   (remove also takes: probe)
needs CLOUDFLARE_API_TOKEN in the environment (except show --by-hand)`;

/** Runs a command line; returns the exit code. Every dependency is a parameter. */
export async function main(argv, { env = process.env, fetch: fetchImpl = globalThis.fetch, sleep = sleepFor, now = Date.now, out = console.log, err = console.error, signal, random } = {}) {
  const token = env.CLOUDFLARE_API_TOKEN;
  const scrub = (s) => (token ? String(s).split(token).join('[token]') : String(s));
  const log = (s) => out(scrub(s));
  const fail = (s) => err(scrub(s));
  const positional = [];
  const flags = new Set();
  let probeSeconds;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--probe-seconds') probeSeconds = Number(argv[++i]);
    else if (a.startsWith('--')) flags.add(a);
    else positional.push(a);
  }
  const [command, ...groups] = positional;
  const known = new Set(['--dry-run', '--by-hand', '--probe-seconds']);
  const unknown = [...flags].filter((f) => !known.has(f));
  const usage = (msg) => {
    fail(`${msg}\n${USAGE}`);
    return 2;
  };
  if (!['show', 'apply', 'remove', 'probe'].includes(command ?? '')) return usage(command ? `unknown command: ${command}` : 'no command');
  if (unknown.length) return usage(`unknown option: ${unknown.join(' ')}`);
  if (probeSeconds !== undefined && !(probeSeconds > 0)) return usage('--probe-seconds needs a positive number');
  if (command === 'show' && flags.has('--by-hand')) {
    log(byHand());
    return 0;
  }
  if (command === 'apply' || command === 'remove') {
    if (!groups.length) return usage(`${command} needs at least one group`);
    const bad = groups.filter((g) => !(command === 'remove' ? REMOVABLE : GROUPS).includes(g));
    if (bad.length) return usage(`unknown group: ${bad.join(', ')}`);
  } else if (groups.length) return usage(`${command} takes no group`);
  if (!token) {
    fail('CLOUDFLARE_API_TOKEN is not set. Export a token that may edit the zone datatug.app (see `show --by-hand` for the permissions), then run again.');
    return 2;
  }
  const dryRun = flags.has('--dry-run');
  const controller = new AbortController();
  const stop = () => controller.abort();
  const sigSource = signal ?? controller.signal;
  if (!signal) {
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  }
  try {
    const client = createClient({ token, fetch: fetchImpl, dryRun, out: log });
    const zone = await Zone.find(client);
    if (command === 'show') await show(zone, log);
    else if (command === 'apply') await apply(zone, groups, log);
    else if (command === 'remove') await remove(zone, groups, log);
    else {
      const verdict = await probe(zone, { fetch: fetchImpl, sleep, now, log, signal: sigSource, random, ...(probeSeconds ? { timeoutMs: probeSeconds * 1000 } : {}) });
      if (verdict === 'landing') log(PROBE_LANDING);
      else if (verdict === 'app') {
        log(PROBE_APP);
        return 10;
      }
    }
    return 0;
  } catch (e) {
    if (e instanceof Interrupted) {
      fail('interrupted (a probe rule, if one was created, has been removed)');
      return 130;
    }
    fail(`error: ${e instanceof Error ? e.message : e}`);
    return 1;
  } finally {
    if (!signal) {
      process.off('SIGINT', stop);
      process.off('SIGTERM', stop);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
