#!/usr/bin/env node
/**
 * The zone rules of datatug.app, declared in one place: show, apply, remove and a probe.
 *
 *   node scripts/zone-rules.mjs show [--by-hand]
 *   node scripts/zone-rules.mjs apply  <group>... [--dry-run]
 *   node scripts/zone-rules.mjs remove <group>... [--dry-run]
 *   node scripts/zone-rules.mjs probe  [--dry-run] [--probe-seconds N]
 *
 * Groups: root, root-fallback, locale-slash, pages, www, demo  (remove also takes `probe`, for the rule an interrupted probe left).
 * Every command except `show --by-hand` needs CLOUDFLARE_API_TOKEN in the environment. The token is never printed.
 * `--dry-run` makes the READ calls it needs (it must know the zone) and prints each WRITING call instead of making it.
 *
 * Why zone rules: a Cloudflare Worker route cannot match a query string, so `datatug.app/?utm_source=x`, `datatug.app/en?x=1`
 * and the old datatug.io addresses cannot be routes, and `www.datatug.app` and `demo.datatug.app` do not resolve. A rule matches a path whatever the query
 * string. The design and the fallbacks: spec/ideas/datatug-domain-roles.md ("Cloudflare's rules shape the routes").
 *
 * Exit codes: 0 success; 1 an error (a refusal names the missing token permission, an invalid token is said to be invalid); 2 wrong usage;
 * 10 the landing did not answer the probe within its time, 180 s by default (apply `root-fallback`, after a second probe); 130 interrupted
 * (the probe's rule is removed first; press Ctrl-C once).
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
 *   OPEN: that page does not say outright that the query string is then kept (it follows from the omission). Nothing here tests it: the probe
 *   does not, and neither does the smoke test (the landing is a static Worker, so a lost query string would look the same to it). It does not matter for
 *   the page, which reads the address bar, and a rewrite does not change the address bar.
 * Order: Single Redirects run BEFORE URL Rewrite Rules (https://developers.cloudflare.com/rules/url-forwarding/ "Execution order"), so
 *   the redirect expressions see the original path, and a redirect and the root rewrite never act on the same request.
 * Expression fields: http.host, http.request.uri.path (no query string), http.request.uri.query (without the `?`):
 *   https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.uri.query/
 * The originless address for a proxied `www` (and `demo`): A 192.0.2.0 (or AAAA 100::), "reserved placeholder addresses for originless setups":
 *   https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#redirect-between-www-and-root-domain
 *   https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/#originless-setups
 *   A redirect rule needs the hostname proxied (https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-api/ note).
 * DNS records: POST/GET/PATCH/DELETE /zones/{id}/dns_records, ttl 1 = automatic, `comment` is free text:
 *   https://developers.cloudflare.com/api/resources/dns/subresources/records/methods/create/
 * Token permissions named in refusals: Single Redirect (Edit) for redirects; Transform Rules (Edit) for rewrites (the rewrite page lists the
 *   wording "Account > Transform Rules > Edit"; the API reference lists "Zone Transform Rules Write" - OPEN which a given token UI offers);
 *   DNS (Edit); Zone (Read) to find the zone.
 * Plan limits: Free allows 10 rewrite and 10 redirect rules; this script declares at most 1 and 8.
 * Length limits the documentation states for what is written (asserted in the tests, and refused by the fake the way the API is documented to):
 *   a DNS record's comment: 100 characters on the Free plan, 500 on the others (https://developers.cloudflare.com/dns/manage-dns-records/reference/record-attributes/);
 *   a rule expression (and so a dynamic target): 4,096 characters (https://developers.cloudflare.com/ruleset-engine/rules-language/expressions/).
 *   OPEN: no page states a limit for a rule's description or for a static target URL in Single Redirects (the 32 KB of the Bulk Redirects page is another
 *   product's); `ref` is not used. The descriptions here are under 140 characters.
 * Token or permission: the pages do not tabulate the generic API error codes. An invalid token was observed live (read-only call, 2026-10-09) to answer
 *   HTTP 403 {"code":9109,"message":"Invalid access token"}; a token without the permission is "request is not authorized". The script tells them apart
 *   by HTTP 401 or that code or message (see `invalidToken`), and otherwise reports a missing permission.
 */
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../locales.mjs';
import { APP_ROOT, HEADLINE, landingPageError } from './post-deploy-smoke.mjs';
import { APP_HOST, DEMO_HOST, DEMO_TARGET, PAGES, WWW_HOST } from './zone-config.mjs';

export const ZONE_NAME = 'datatug.app';
export { APP_HOST, DEMO_HOST, DEMO_TARGET, WWW_HOST, PAGES };
export const API_BASE = 'https://api.cloudflare.com/client/v4';

/** Every redirect is permanent (301) as of Task 15, except DEMO_REDIRECT_STATUS. */
export const REDIRECT_STATUS = 301;
/**
 * demo.datatug.app is temporary (302): its target is the live demo's entry address, which may still move, and a browser keeps a 301 for good, so a
 * changed rule would not reach anyone who has visited once. The Worker it replaces answered 302 for the same reason.
 */
export const DEMO_REDIRECT_STATUS = 302;

/** PAGES (the names redirected to `/en/<name>/`) lives in zone-config.mjs, shared with the smoke test: adding `'pricing'` there is the whole change. */

/** Written into every rule's description (the dashboard's "Rule name") and into the DNS record's comment: how we recognise our own. */
export const OWNER_PREFIX = 'datatug-app-zone-rules:';

export const PHASES = { rewrite: 'http_request_transform', redirect: 'http_request_dynamic_redirect' };
export const GROUPS = ['root', 'root-fallback', 'locale-slash', 'pages', 'www', 'demo'];
const REMOVABLE = [...GROUPS, 'probe'];
const PHASE_LABEL = { [PHASES.rewrite]: 'Rewrite rules (phase http_request_transform)', [PHASES.redirect]: 'Redirect rules (phase http_request_dynamic_redirect)' };
const PERMISSION = {
  zone: 'Zone > Zone > Read',
  [PHASES.rewrite]: 'Zone > Transform Rules > Edit',
  [PHASES.redirect]: 'Zone > Single Redirect > Edit',
  dns: 'Zone > DNS > Edit',
};

/** An originless proxied record: it points nowhere real, so that Cloudflare answers the name and applies the group's redirect rule. */
const originless = (name, comment) => ({ type: 'A', name, content: '192.0.2.0', proxied: true, ttl: 1, comment: `${OWNER_PREFIX} ${comment}` });
/** The DNS records this script owns, one per group that needs a name of its own: `www` and `demo`. */
export const WWW_RECORD = originless(WWW_HOST, `www - originless; the rule www:redirect sends it to ${APP_HOST}`);
export const DEMO_RECORD = originless(DEMO_HOST, `demo - originless; the rule demo:redirect sends it to ${APP_HOST}/demo`);
/** group -> its record; a group not named here has none. */
export const RECORDS = { www: WWW_RECORD, demo: DEMO_RECORD };
/** What the documentation states (see the header). The tests assert what the script writes against these, and the fake refuses past them. */
export const LIMITS = { dnsCommentFree: 100, expression: 4096 };

const q = (s) => JSON.stringify(s);
const onHost = `http.host eq ${q(APP_HOST)}`;
const redirect = (target, { dynamic = false, status = REDIRECT_STATUS } = {}) => ({
  action: 'redirect',
  action_parameters: { from_value: { target_url: dynamic ? { expression: target } : { value: target }, status_code: status, preserve_query_string: true } },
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
    {
      key: 'demo:redirect', group: 'demo', phase: PHASES.redirect, kind: 'redirect',
      summary: `redirect ${DEMO_HOST} to ${DEMO_TARGET} (${DEMO_REDIRECT_STATUS}), query string kept`,
      expression: `(http.host eq ${q(DEMO_HOST)})`,
      ...redirect(DEMO_TARGET, { status: DEMO_REDIRECT_STATUS }),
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

const PLACEHOLDER = /\((?:dry-run|new-[\w-]+)\)/;

/** A client for the API. `fetch` is a parameter so that tests run this code against a fake Cloudflare. */
export function createClient({ token, fetch: fetchImpl = globalThis.fetch, dryRun = false, out = () => {}, timeoutMs = 30_000 }) {
  // (the same classification, with the token redacted from whatever Cloudflare echoes)
  const redact = (text) => (token ? String(text).split(token).join('[token]') : String(text));
  async function request(method, path, { body, need, doing, allow404 = false } = {}) {
    // The placeholders of a dry run ('(dry-run)', '(new-ruleset)', '(new-rule-1)') stand for ids that do not exist; none may ever reach Cloudflare.
    if (!dryRun && PLACEHOLDER.test(path)) throw new Error(`refusing to send a placeholder id to Cloudflare: ${method} ${path}`);
    if (dryRun && method !== 'GET') {
      out(`DRY RUN  ${method} ${path}${body === undefined ? '' : `\n${JSON.stringify(body, null, 2).replace(/^/gm, '           ')}`}`);
      const rules = body?.rules?.map((r, i) => ({ ...r, id: `(new-rule-${i + 1})` })) ?? [];
      return { success: true, result: { id: '(new-ruleset)', rules } };
    }
    let res;
    let text;
    const { signal, done } = timeoutSignal(timeoutMs);
    try {
      res = await fetchImpl(`${API_BASE}${path}`, {
        method,
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
      });
      text = await res.text();
    } catch (e) {
      throw new ZoneRulesError(redact(`${doing ?? `${method} ${path}`}: the request to Cloudflare failed (${e instanceof Error ? e.message : e})`));
    } finally {
      done();
    }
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
    if (invalidToken(res.status, errors)) {
      throw new ZoneRulesError(
        redact(
          `Cloudflare refused: "${detail}" (HTTP ${res.status}) while ${doing ?? `${method} ${path}`}.\n` +
            'The API token is not valid (wrong, revoked or expired), which is not the same as a missing permission. Check CLOUDFLARE_API_TOKEN (Cloudflare dashboard > My Profile > API Tokens).',
        ),
      );
    }
    if (res.status === 403 || /not authori[sz]ed|authentication error|permission/i.test(detail)) {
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
  return { request, redact, dryRun, fetch: fetchImpl };
}

/** HTTP 401, or the code or message observed live for a token Cloudflare does not accept (see the header); anything else with 403 is a missing permission. */
const invalidToken = (status, errors) => status === 401 || errors.some((e) => e.code === 9109 || /invalid (access |api )?token|token.*(expired|revoked)|unable to authenticate/i.test(String(e.message)));

/**
 * A signal that aborts after `ms` (and when `parent` does); `done()` clears the timer. Not AbortSignal.timeout: Node keeps the process alive
 * for a timeout signal that has a listener. The timer is deliberately NOT unref'd: a forgotten `done()` shows in `process.getActiveResourcesInfo()`,
 * which a test asserts (an unref'd timer would be invisible to it).
 */
export function timeoutSignal(ms, parent) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error(`no complete answer within ${Math.round(ms / 1000)}s (timed out)`)), ms);
  const onParent = () => controller.abort(parent.reason);
  if (parent?.aborted) onParent();
  else parent?.addEventListener('abort', onParent, { once: true });
  return {
    signal: controller.signal,
    done: () => {
      clearTimeout(timer);
      parent?.removeEventListener('abort', onParent);
    },
  };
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

/** A DNS record is ours when its comment starts with the prefix (the rest of the comment is for people). */
const isOurRecord = (r) => typeof r.comment === 'string' && r.comment.startsWith(OWNER_PREFIX);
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
// the comment only marks the record as ours (by its prefix); a tail someone cut or edited is not a difference
const sameRecord = (existing, want) => existing.type === want.type && existing.content === want.content && existing.proxied === want.proxied;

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
  /** Reads the phase's entry point again, whatever was read before: "gone" and "there" are observations, not what an earlier answer said. */
  async reread(phase) {
    this.entries.delete(phase);
    return this.entry(phase);
  }
  /**
   * Adds rules to the end of the phase's ruleset (creating the entry-point ruleset, with these rules in it, when the phase has none). In a real run it
   * returns the rule of Cloudflare's answer that is new and carries the description sent, and THROWS when the answer has none: a placeholder id would be
   * deleted later as a 404 and read as "gone" (the review of pull request 77). Only a dry run, which sends nothing, returns placeholder ids.
   */
  async createRules(phase, bodies) {
    const entry = await this.entry(phase);
    const need = PERMISSION[phase];
    const before = new Set(entry.rules.map((r) => r.id));
    if (!entry.id) {
      const json = await this.client.request('POST', `/zones/${this.id}/rulesets`, { body: { name: 'default', description: '', kind: 'zone', phase, rules: bodies }, need, doing: `creating the ${phase} ruleset` });
      this.adopt(entry, json);
    } else {
      for (const body of bodies) {
        const json = await this.client.request('POST', `/zones/${this.id}/rulesets/${entry.id}/rules`, { body, need, doing: `adding a rule to the ${phase} ruleset` });
        this.adopt(entry, json);
      }
    }
    return bodies.map((b) => {
      const made = entry.rules.findLast((r) => r.description === b.description && !before.has(r.id));
      if (made) return made;
      if (this.client.dryRun) return { id: '(dry-run)', ...b };
      throw new ZoneRulesError(`Cloudflare's answer to the call that creates a rule of the ${phase} phase does not contain the rule (description "${b.description}"). It may or may not exist: run \`node scripts/zone-rules.mjs show\` and read it.`);
    });
  }
  async updateRule(phase, existing, body) {
    const entry = await this.entry(phase);
    const json = await this.client.request('PATCH', `/zones/${this.id}/rulesets/${entry.id}/rules/${existing.id}`, { body, need: PERMISSION[phase], doing: `updating a rule of the ${phase} ruleset` });
    this.adopt(entry, json);
  }
  /**
   * Deletes one rule of ours. A 404 may mean "someone removed it a moment ago" or anything else the API means by it, so it is checked: the entry point is read
   * again, and the rule counts as gone only when its id is absent from that read; otherwise this fails, loudly, saying the rule is still there.
   */
  async deleteRule(phase, rule) {
    const entry = await this.entry(phase);
    if (!isOwned(rule)) throw new Error('refusing to delete a rule this script does not own'); // a guard against a bug, not an expected path
    const json = await this.client.request('DELETE', `/zones/${this.id}/rulesets/${entry.id}/rules/${rule.id}`, { need: PERMISSION[phase], doing: `removing a rule of the ${phase} ruleset`, allow404: true });
    if (json) {
      this.adopt(entry, json);
      return;
    }
    const fresh = await this.reread(phase);
    if (fresh.rules.some((r) => r.id === rule.id)) {
      throw new ZoneRulesError(`removing the rule ${rule.id} (${keyOf(rule)}) of the ${phase} phase: Cloudflare answered 404, but the rule is STILL in the zone (read again just now). Nothing was removed.`);
    }
  }
  /** Deletes a DNS record of ours on `host`, with the same care for a 404 as `deleteRule`. */
  async deleteRecord(record, host = WWW_HOST) {
    const need = PERMISSION.dns;
    const json = await this.client.request('DELETE', `/zones/${this.id}/dns_records/${record.id}`, { need, doing: `removing the DNS record ${host}`, allow404: true });
    if (json) return;
    this.forgetRecords(host);
    if ((await this.record(host)).some((r) => r.id === record.id)) {
      throw new ZoneRulesError(`removing the DNS record ${host} (${record.id}): Cloudflare answered 404, but the record is STILL in the zone (read again just now). Nothing was removed.`);
    }
  }
  /** The DNS records of one name (read once, then memoised until `forgetRecords`). */
  async record(host = WWW_HOST) {
    this.dns ??= new Map();
    if (!this.dns.has(host)) {
      const json = await this.client.request('GET', `/zones/${this.id}/dns_records?name=${encodeURIComponent(host)}`, { need: PERMISSION.dns, doing: `reading the DNS records of ${host}` });
      this.dns.set(host, json.result ?? []);
    }
    return this.dns.get(host);
  }
  forgetRecords(host) {
    this.dns?.delete(host);
  }
}

/** The rules of a phase that carry our prefix (more than one may claim a key: a person copied a rule; see `assertUniqueKeys`). */
const ownedRules = (entry) => entry.rules.filter(isOwned);

/** `apply` cannot tell which of two rules with one key to update, so it refuses; `remove` and the probe's clean-up delete every one of them. */
function assertUniqueKeys(owned, groups) {
  const seen = new Set();
  for (const r of owned) {
    const k = keyOf(r);
    if (seen.has(k)) throw new ZoneRulesError(`two rules in the zone carry the key ${k} (description prefix ${OWNER_PREFIX}); run \`remove ${groupOf(k)}\` (it deletes every rule that carries a key of the group), then \`apply ${groups.includes(groupOf(k)) ? groupOf(k) : groups[0]}\``);
    seen.add(k);
  }
}

const phasesOf = (groups) => [...new Set(groups.flatMap((g) => (g === 'root' ? [PHASES.rewrite] : g === 'probe' ? [PHASES.rewrite] : [PHASES.redirect])))];

/** What each rule of the groups needs: create / update / keep, and stale rules we own in those groups that are no longer declared. */
async function planRules(zone, groups, { removing = false } = {}) {
  const ops = [];
  const declared = declaredRules().filter((d) => groups.includes(d.group));
  for (const phase of phasesOf(groups)) {
    const owned = ownedRules(await zone.entry(phase));
    if (removing) {
      // every rule that carries a key of the groups, declared or not, duplicates included
      for (const r of owned) if (groups.includes(groupOf(keyOf(r)))) ops.push({ phase, key: keyOf(r), existing: r, op: 'delete' });
      continue;
    }
    assertUniqueKeys(owned.filter((r) => groups.includes(groupOf(keyOf(r)))), groups); // another group's duplicates (a probe's leftovers) do not stand in the way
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

/** Only these record types on a name of ours stand in the way of a proxied A record (a TXT or MX on the name conflicts with nothing). */
const CONFLICTING_TYPES = ['A', 'AAAA', 'CNAME'];

async function planRecord(zone, mode, group) {
  const want = RECORDS[group];
  const wantPresent = mode === 'apply';
  const records = await zone.record(want.name);
  const owned = records.filter(isOurRecord);
  // remove: our record goes whatever else is on the name (the rule goes too, and a proxied record without its rule is the one state to avoid)
  if (!wantPresent) return { existing: owned[0], all: owned, op: owned.length ? 'delete' : 'keep' };
  const conflicts = records.filter((r) => !owned.includes(r) && CONFLICTING_TYPES.includes(r.type));
  if (conflicts.length) {
    const f = conflicts[0];
    throw new ZoneRulesError(
      `the zone already has a record ${want.name} that this script does not own (${f.type} ${f.content}, ${f.proxied ? 'proxied' : 'DNS only'}); it is left alone and the group ${group} is refused.\n` +
        `Remove it, or give it a comment that starts with "${OWNER_PREFIX}" if it is the originless record you want this script to manage.`,
    );
  }
  const existing = owned[0];
  return { existing, all: owned, op: !existing ? 'create' : sameRecord(existing, want) ? 'keep' : 'update' };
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
// apply / remove: a group is done completely or undone (the www and demo rules and their records above all)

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
    // remove: every rule we own in the group goes, declared or not; apply: create, update or keep the declared ones, drop the stale ones
    const ruleSteps = await planRules(zone, [group], { removing: mode === 'remove' });
    const want = RECORDS[group];
    const dnsPlan = want ? await planRecord(zone, mode, group) : undefined;
    const host = want?.name;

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
        const json = await zone.client.request('POST', dns, { body: want, need, doing: `creating the DNS record ${host}` });
        log(`create   DNS ${host}`);
        counts.created++;
        undo.push({ label: `remove DNS ${host}`, run: () => zone.deleteRecord({ id: json.result.id }, host) });
      } else if (op === 'update') {
        await zone.client.request('PATCH', `${dns}/${existing.id}`, { body: want, need, doing: `updating the DNS record ${host}` });
        log(`update   DNS ${host}`);
        counts.updated++;
        undo.push({ label: `restore DNS ${host}`, run: () => zone.client.request('PATCH', `${dns}/${existing.id}`, { body: recordFields(existing), need, doing: `restoring the DNS record ${host}` }) });
      } else if (op === 'delete') {
        for (const record of dnsPlan.all) {
          await zone.deleteRecord(record, host);
          log(`remove   DNS ${host}`);
          counts.removed++;
          undo.push({ label: `re-create DNS ${host}`, run: () => zone.client.request('POST', dns, { body: recordFields(record), need, doing: `re-creating the DNS record ${host}` }) });
        }
      } else log(`unchanged DNS ${host}`);
    };
    // A proxied record without its rule turns "does not resolve" into an error page; a rule without its record does nothing.
    // So the rule comes first on the way in, and the record goes first on the way out.
    steps.push(...(want && mode === 'remove' ? [doRecord, doRules] : want ? [doRules, doRecord] : [doRules]));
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

/**
 * `pages` sends three addresses that work today (the app answers /terms, /privacy and /compare with status 200) to `/en/<page>/`, which is a 404
 * until the landing has the page (Task 5 of the plan). So before a `pages` rule is created or changed, its target is requested, and the rule is
 * refused unless the LANDING answers it with 200 (the app answers 200 on every path, so the page is told from the app's as the smoke test does).
 */
async function assertPageTargetsAreLive(zone, groups) {
  if (!groups.includes('pages')) return;
  const todo = (await planRules(zone, ['pages'])).filter((o) => o.op === 'create' || o.op === 'update');
  const bad = [];
  for (const o of todo) {
    const url = o.body.action_parameters.from_value.target_url.value;
    const { signal, done } = timeoutSignal(15_000);
    try {
      const res = await zone.client.fetch(url, { redirect: 'manual', signal, headers: { 'user-agent': 'datatug-app-zone-rules' } });
      const error = landingPageError({ status: res.status, type: res.headers.get('content-type') ?? '', body: await res.text() });
      if (error) bad.push(`${url}: ${error}`);
    } catch (e) {
      bad.push(`${url}: ${e instanceof Error ? e.message : e}`);
    } finally {
      done();
    }
  }
  if (bad.length) {
    throw new ZoneRulesError(
      `\`pages\` is refused: its target is not a live page of the landing, and the rule would turn an address that works into a redirect to a missing page.\n  ${bad.join('\n  ')}\n` +
        'Apply `pages` only after the inner pages (Task 5 of spec/plans/datatug-app-landing/README.md) are deployed and the smoke test passes with --pages-redirects ready to be switched on.',
    );
  }
}

export async function apply(zone, groups, log) {
  await assertRootExclusive(zone, groups);
  await assertPageTargetsAreLive(zone, groups);
  await runGroups(zone, groups, 'apply', log);
}
/**
 * `remove` ends by READING the zone and saying what is actually there, so that "removed" is an observation: the entry points (and the `www` and `demo` records) are read
 * again, and if a rule of ours in these groups is still in them this fails (exit 1). Not in a dry run, which removed nothing.
 */
async function verifyRemoved(zone, groups, log) {
  if (zone.client.dryRun) {
    log('(dry run: nothing was removed, so nothing is read back)');
    return;
  }
  const left = [];
  for (const phase of phasesOf(groups)) {
    for (const r of ownedRules(await zone.reread(phase))) if (groups.includes(groupOf(keyOf(r)))) left.push(`${keyOf(r)} (rule ${r.id})`);
  }
  for (const group of groups.filter((g) => RECORDS[g])) {
    const { name } = RECORDS[group];
    zone.forgetRecords(name);
    for (const r of (await zone.record(name)).filter(isOurRecord)) left.push(`DNS ${name} (record ${r.id})`);
  }
  if (left.length) throw new ZoneRulesError(`read back after removing: STILL IN THE ZONE: ${left.join(', ')}. Run \`node scripts/zone-rules.mjs show\` and look.`);
  log(`read back after removing: nothing of ${groups.join(', ')} is in the zone`);
}

export async function remove(zone, groups, log) {
  await runGroups(zone, groups, 'remove', log);
  await verifyRemoved(zone, groups, log);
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
    for (const k of new Set(owned.map(keyOf).filter((k, i, all) => all.indexOf(k) !== i))) log(`  DUPLICATE ${k}: more than one rule carries this key; \`remove ${groupOf(k)}\` deletes them all, then \`apply ${groupOf(k)}\` (apply refuses meanwhile)`);
    for (const r of owned.filter((r) => !declared.some((d) => d.key === keyOf(r)))) {
      stale++;
      log(`  stale     ${keyOf(r)}: ours, but no longer declared (apply/remove of its group deletes it)`);
    }
  }
  log('');
  for (const [group, want] of Object.entries(RECORDS)) {
    const records = await zone.record(want.name);
    const ours = records.find(isOurRecord);
    const conflicts = records.filter((r) => r !== ours && CONFLICTING_TYPES.includes(r.type));
    if (ours) {
      const ok = sameRecord(ours, want);
      if (!ok) update++;
      log(`DNS ${want.name}: ${ok ? 'ok       ' : 'differs  '} ${ours.type} ${ours.content}, ${ours.proxied ? 'proxied' : 'DNS only'} (ours)${conflicts.length ? `; also a record of someone else (${conflicts[0].type} ${conflicts[0].content}), never touched` : ''}`);
    } else if (conflicts.length) log(`DNS ${want.name}: a record of someone else (${conflicts[0].type} ${conflicts[0].content}); never touched, and the group ${group} is refused while it exists`);
    else {
      create++;
      log(`DNS ${want.name}: missing   (would create A ${want.content}, proxied)`);
    }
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
    `Rules of ${ZONE_NAME}, by hand in the Cloudflare dashboard (zone ${ZONE_NAME}: Rules > Overview > Create rule). ${rules.length} rules and ${Object.keys(RECORDS).length} DNS records.`,
    `Give each rule the Rule name below EXACTLY, with its prefix "${OWNER_PREFIX}": the script then recognises the rule as its own and \`show\`, \`apply\` and \`remove\` manage it.`,
    'Group rules: `root` and `root-fallback` are alternatives (create one, never both); the `www` rule and its DNS record, and the `demo` rule and its DNS record, are created together, never one without the other.',
    'Redirect rules run before rewrite rules. Click "Deploy" on each rule.',
    `The \`pages\` rules (${rules.map((r, i) => (r.group === 'pages' ? i + 1 : 0)).filter(Boolean).join(', ')} below) only once their targets are live pages of the landing: https://${APP_HOST}/en/<page>/ must answer 200 with the landing's page, because today /terms, /privacy and /compare are the app's and work.`,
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
  Object.entries(RECORDS).forEach(([group, rec], i) => {
    lines.push(
      `--- ${rules.length + 1 + i}. DNS record for ${group}   (group ${group}; create it with the rule ${group}:redirect)`,
      '  DNS > Records > Add record',
      `  Type: ${rec.type}    Name: ${rec.name.slice(0, -(ZONE_NAME.length + 1))}    IPv4 address: ${rec.content}    Proxy status: Proxied    TTL: Auto`,
      `  Comment: ${rec.comment}`,
      '  (192.0.2.0 is a reserved placeholder for "originless" records: the request never reaches it, Cloudflare answers with the rule.)',
      '',
    );
  });
  return lines.join('\n');
}

// ---------------------------------------------------------------------------------------------------------------------------------
// the probe: "is a rewritten path matched against Worker routes?"

export const PROBE_LANDING = 'the rewrite reaches the landing: apply `root`';
/** How long the probe waits for the landing, in seconds: Cloudflare gives no bound for a rule reaching the edge, so a negative verdict is a timer, not an observation. */
export const PROBE_SECONDS = 180;
export const probeAppLine = (seconds) => `the landing did not answer within ${seconds} s: apply \`root-fallback\``;

/**
 * One temporary rewrite from a path nothing serves to `/en/`; then the path is requested until the landing answers. The app answers the path
 * BEFORE the rule has reached the edge too, so the negative verdict ("the landing did not answer within N s") is only given once `timeoutMs` has
 * passed without the landing ever answering while the app did; the landing answering ends the wait at once. It is a timer, not an observation:
 * repeat a negative probe once before choosing the fallback. The rule is removed whatever happened (finally), and a rule an earlier, killed probe
 * left is removed first.
 */
export async function probe(zone, { fetch: fetchImpl, sleep = sleepFor, now = Date.now, log, signal, host = APP_HOST, timeoutMs = PROBE_SECONDS * 1000, intervalMs = 5_000, requestTimeoutMs = 10_000, random = () => Math.random().toString(36).slice(2, 10) }) {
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
  let rule;
  try {
    [rule] = await zone.createRules(phase, [body]);
  } catch (e) {
    // The call may have been applied although its answer was lost (a dropped connection, a timeout): read the entry point once, remove any probe rule that is
    // there, and if even that read fails say exactly what to run.
    const base = e instanceof Error ? e.message : String(e);
    let found;
    try {
      found = ownedRules(await zone.reread(phase)).filter((r) => keyOf(r) === key);
    } catch (readError) {
      throw new ZoneRulesError(`${base}\nA probe rule may have been created although this call failed, and the zone could not be read to look (${readError instanceof Error ? readError.message : readError}).\nRun \`node scripts/zone-rules.mjs remove probe\`, then \`node scripts/zone-rules.mjs show\`.`);
    }
    try {
      for (const r of found) {
        await zone.deleteRule(phase, r);
        log(`removed a probe rule that the failed creating call had left in the zone (${r.id})`);
      }
    } catch (removeError) {
      throw new ZoneRulesError(`${base}\nA probe rule was left in the zone and could not be removed (${removeError instanceof Error ? removeError.message : removeError}).\nRun \`node scripts/zone-rules.mjs remove probe\`, then \`node scripts/zone-rules.mjs show\`.`);
    }
    throw new ZoneRulesError(`${base}\n${found.length ? 'The probe rule it had created was removed.' : 'No probe rule is in the zone (read just now).'}`);
  }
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
        // the interrupt aborts the request in flight too, so the rule is removed at once (and a second Ctrl-C finds the handler still installed)
        const { signal: requestSignal, done } = timeoutSignal(requestTimeoutMs, signal);
        let res, text;
        try {
          res = await fetchImpl(url, { redirect: 'manual', signal: requestSignal, headers: { 'user-agent': 'datatug-app-zone-rules-probe' } });
          text = await res.text();
        } finally {
          done();
        }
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
        if (e instanceof Interrupted || signal?.aborted) throw new Interrupted('interrupted');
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
    const left = ownedRules(await zone.reread(phase)).filter((r) => keyOf(r) === key);
    if (left.length) throw new ZoneRulesError(`read back after removing: the probe rule is STILL IN THE ZONE (${left.map((r) => r.id).join(', ')})`);
    log(`probe rule removed (${rule.id}); read back: no probe rule is in the zone`);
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
  probe [--dry-run] [--probe-seconds N]   is a rewritten path matched against Worker routes? (exit 0: apply root; 10: no landing within the time, apply root-fallback, after a second probe)
groups: ${GROUPS.join(', ')}   (remove also takes: probe)
needs CLOUDFLARE_API_TOKEN in the environment (except show --by-hand)`;

/** Runs a command line; returns the exit code. Every dependency is a parameter. */
export async function main(argv, { env = process.env, fetch: fetchImpl = globalThis.fetch, sleep = sleepFor, now = Date.now, out = console.log, err = console.error, signal, random, proc = process } = {}) {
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
  // Interrupts matter for the probe only (it has a rule in the zone to take out); the other commands keep the default, so that Ctrl-C stops them.
  // `on`, not `once`: after the first signal the handler stays, so a second Ctrl-C cannot kill the process while the rule is being removed.
  const controller = new AbortController();
  const stop = () => {
    if (!controller.signal.aborted) fail('interrupted: removing the probe rule first (another Ctrl-C changes nothing; wait a few seconds)');
    controller.abort();
  };
  const sigSource = signal ?? controller.signal;
  const handlers = command === 'probe' && !signal;
  if (handlers) {
    proc.on('SIGINT', stop);
    proc.on('SIGTERM', stop);
    proc.on('SIGHUP', stop);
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
        log('(a rule can take longer than that to reach the edge: run the probe once more before choosing the fallback)');
        log(probeAppLine(probeSeconds ?? PROBE_SECONDS));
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
    if (handlers) {
      proc.off('SIGINT', stop);
      proc.off('SIGTERM', stop);
      proc.off('SIGHUP', stop);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
