#!/usr/bin/env node
/**
 * Post-deploy smoke test for datatug.io. Run by the deploy workflow after the
 * worker is deployed; any mismatch fails the job.
 *
 *   node scripts/post-deploy-smoke.mjs https://datatug.io
 *
 * It fetches the pages a visitor and the installer depend on and checks what
 * came back: English and Russian home, docs, and core marketing pages are HTML, the installer script is the
 * script in this repository (byte for byte: the one-line installer people pipe
 * into a shell must never be served stale or replaced by an HTML page), and a
 * missing path is a real 404. The pricing page's old address must redirect (301, query string
 * kept) to datatug.app/en/pricing/, the redirect is FOLLOWED and what it leads to must be the landing's pricing page (not the app's page, which answers 200 on
 * every path it does not know), and the two checkout hand-off pages must still be pages. (Pro's Subscribe state is checked before the deploy, by the gate:
 * await-landing-pricing.mjs; this test has no expectation of it.)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pricingPageProblem } from '../../../packages/site-kit/src/pricing/landing-page.mjs';

const installer = (name) => readFileSync(fileURLToPath(new URL(`../public/install/${name}`, import.meta.url)), 'utf8');

const localizedHtml = (path) => {
  const lang = path.startsWith('/ru/') ? 'ru' : 'en';
  const canonical = `https://datatug.io${path}`;
  return (r) => {
    if (r.status !== 200 || !/text\/html/.test(r.type)) return `status ${r.status}, type ${r.type}`;
    if (!new RegExp(`<html[^>]*lang="${lang}"`, 'i').test(r.body)) return `expected html lang="${lang}"`;
    if (!r.body.includes(`<link rel="canonical" href="${canonical}"`)) return `expected canonical ${canonical}`;
    return '';
  };
};

/** Each check: a path, and a function that returns an error message or '' for a response. */
export const CHECKS = [
  ...['/', '/ru/'].map((path) => ({ path, expect: 'localized HTML home page with matching language and canonical URL', test: localizedHtml(path) })),
  ...['/en/docs/', '/ru/docs/', '/en/docs/quickstart/', '/ru/docs/quickstart/'].map((path) => ({ path, expect: 'localized HTML documentation with matching language and canonical URL', test: localizedHtml(path) })),
  ...['/en/ai/', '/ru/ai/', '/en/ai/skills/', '/ru/ai/skills/', '/en/apps/cli/', '/ru/apps/cli/', '/en/install/', '/ru/install/', '/en/built-with/', '/ru/built-with/', '/en/blog/', '/ru/blog/', '/en/agent-instructions/install/', '/ru/agent-instructions/install/'].map((path) => ({ path, expect: 'localized HTML marketing page with matching language and canonical URL', test: localizedHtml(path) })),
  {
    path: '/install/get-cli',
    expect: 'the installer script from this repository, not HTML',
    test: (r) => (r.status === 200 && !/<html/i.test(r.body) && r.body.startsWith('#!/bin/sh') && r.body === installer('get-cli') ? '' : `status ${r.status}, ${r.body.slice(0, 40).replace(/\s+/g, ' ')}`),
  },
  {
    path: '/install/get-cli.ps1',
    expect: 'the PowerShell installer script from this repository, not HTML',
    test: (r) => (r.status === 200 && !/<html/i.test(r.body) && r.body.startsWith('$ErrorActionPreference') && r.body === installer('get-cli.ps1') ? '' : `status ${r.status}, ${r.body.slice(0, 40).replace(/\s+/g, ' ')}`),
  },
  { path: '/no-such-page-smoke-check/', expect: 'a bilingual noindex 404 page', test: (r) => (r.status === 404 && /<meta[^>]+name="robots"[^>]+content="noindex, nofollow"/i.test(r.body) && /href="\/"/.test(r.body) && /href="\/ru\/"/.test(r.body) ? '' : `status ${r.status}, missing noindex or language home links`) },
];

/** The pricing page moved to datatug.app (/en/pricing/): its old address is a permanent (301) redirect that keeps the query string (so ?checkout=test survives). */
const PRICING_NOW = 'https://datatug.app/en/pricing/';
const redirectsTo = (location) => (r) => (r.status === 301 && r.location === location ? '' : `status ${r.status}, location ${r.location ?? '(none)'}`);
export const PRICING_CHECKS = [
  { path: '/pricing/', expect: `a 301 to ${PRICING_NOW}`, follow: true, test: redirectsTo(PRICING_NOW) },
  { path: '/pricing', expect: `a 301 to ${PRICING_NOW}`, follow: true, test: redirectsTo(PRICING_NOW) },
  { path: '/pricing/?checkout=test', expect: `a 301 to ${PRICING_NOW}?checkout=test, query string kept`, follow: true, test: redirectsTo(`${PRICING_NOW}?checkout=test`) },
  { path: '/pricing/?period=yearly&checkout=test', expect: `a 301 to ${PRICING_NOW}?period=yearly&checkout=test`, follow: true, test: redirectsTo(`${PRICING_NOW}?period=yearly&checkout=test`) },
  // the two hand-off pages stay pages of this site (a forward to datatug.app with a closed allowlist of parameters), not redirects
  { path: '/subscribe/', expect: 'the hand-off page (HTML, not a redirect)', test: (r) => (r.status === 200 && /text\/html/.test(r.type) && r.body.includes('data-checkout-handoff') ? '' : `status ${r.status}, type ${r.type}`) },
  { path: '/pricing/return/', expect: 'the hand-off page (HTML, not a redirect)', test: (r) => (r.status === 200 && /text\/html/.test(r.type) && r.body.includes('data-checkout-handoff') ? '' : `status ${r.status}, type ${r.type}`) },
];

export const CUTOVER_REDIRECT_CHECKS = [
  { path: '/compare/', expect: 'a 301 to https://datatug.app/en/compare/', test: redirectsTo('https://datatug.app/en/compare/') },
  { path: '/ways-to-use/', expect: 'a 301 to https://datatug.app/en/ways-to-use/', test: redirectsTo('https://datatug.app/en/ways-to-use/') },
  { path: '/knowledge-graph/', expect: 'a 301 to https://datatug.app/en/knowledge-graph/', test: redirectsTo('https://datatug.app/en/knowledge-graph/') },
  { path: '/terms/', expect: 'a 301 to https://datatug.app/en/terms/', test: redirectsTo('https://datatug.app/en/terms/') },
  { path: '/privacy/', expect: 'a 301 to https://datatug.app/en/privacy/', test: redirectsTo('https://datatug.app/en/privacy/') },
  { path: '/apps/web/', expect: 'a 301 to https://datatug.app/', test: redirectsTo('https://datatug.app/') },
  { path: '/apps/ios/', expect: 'a 301 to https://datatug.app/', test: redirectsTo('https://datatug.app/') },
  { path: '/apps/android/', expect: 'a 301 to https://datatug.app/', test: redirectsTo('https://datatug.app/') },
];

/** Run every check against a base URL; returns the failures (an empty list is a pass). */
export async function smoke(base, fetchImpl = fetch) {
  const failures = [];
  for (const c of [...CHECKS, ...PRICING_CHECKS, ...CUTOVER_REDIRECT_CHECKS]) {
    const url = new URL(c.path, base);
    try {
      const res = await fetchImpl(url, { redirect: 'manual', headers: { 'user-agent': 'datatug-io-deploy-smoke' } });
      const r = { status: res.status, type: res.headers.get('content-type') ?? '', location: res.headers.get('location') ?? undefined, body: await res.text() };
      const err = c.test(r);
      if (err) failures.push(`${c.path}: expected ${c.expect}; got ${err}`);
      else if (c.follow) {
        // follow the redirect (one hop, by hand: the answer must be the page itself) and check that what it leads to is the landing's pricing page
        const target = new URL(r.location);
        const res2 = await fetchImpl(target, { redirect: 'manual', headers: { 'user-agent': 'datatug-io-deploy-smoke' } });
        const problem = pricingPageProblem({ status: res2.status, type: res2.headers.get('content-type') ?? '', body: await res2.text() });
        if (problem) failures.push(`${c.path}: redirects to ${target}, which is not the landing's pricing page: ${problem}`);
        else console.log(`ok   ${c.path} -> ${target}`);
      } else console.log(`ok   ${c.path}`);
    } catch (e) {
      failures.push(`${c.path}: ${e instanceof Error ? e.message : e}`);
    }
  }
  return failures;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2] ?? 'https://datatug.io';
  const failures = await smoke(base);
  for (const f of failures) console.error(`FAIL ${f}`);
  if (failures.length) process.exit(1);
  console.log(`datatug.io smoke passed against ${base}`);
}
