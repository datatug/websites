#!/usr/bin/env node
/**
 * Post-deploy smoke test for datatug.io. Run by the deploy workflow after the
 * worker is deployed; any mismatch fails the job.
 *
 *   node scripts/post-deploy-smoke.mjs https://datatug.io
 *
 * It fetches the pages a visitor and the installer depend on and checks what
 * came back: the home page and the docs are HTML, the installer script is the
 * script in this repository (byte for byte: the one-line installer people pipe
 * into a shell must never be served stale or replaced by an HTML page), and a
 * missing path is a real 404. Pricing checkout controls must match this build,
 * including the deployment's Pro activation state.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

const installer = (name) => readFileSync(fileURLToPath(new URL(`../public/install/${name}`, import.meta.url)), 'utf8');

/** Each check: a path, and a function that returns an error message or '' for a response. */
export const CHECKS = [
  { path: '/', expect: 'HTML containing "DataTug"', test: (r) => (r.status === 200 && /text\/html/.test(r.type) && r.body.includes('<title>') && r.body.includes('DataTug') ? '' : `status ${r.status}, type ${r.type}`) },
  { path: '/docs/', expect: 'HTML (the documentation)', test: (r) => (r.status === 200 && /text\/html/.test(r.type) && /<html/i.test(r.body) ? '' : `status ${r.status}, type ${r.type}`) },
  {
    path: '/install/get-cli',
    expect: 'the installer script from this repository, not HTML',
    test: (r) => (r.status === 200 && !/<html/i.test(r.body) && r.body.startsWith('#!/bin/sh') && r.body === installer('get-cli') ? '' : `status ${r.status}, ${r.body.slice(0, 40).replace(/\s+/g, ' ')}`),
  },
  { path: '/no-such-page-smoke-check/', expect: 'a 404', test: (r) => (r.status === 404 ? '' : `status ${r.status} (a missing page must be a 404)`) },
];

/** Extract only static checkout controls; ignore scripts, comments and unrelated links. */
export function pricingCheckoutState(html) {
  const controls = [];
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    if (['a', 'button'].includes(node.tagName) && attrs['data-subscribe'] && attrs['data-plan']) {
      controls.push({ plan: attrs['data-plan'], period: attrs['data-period'] ?? '', tag: node.tagName, availability: attrs['data-subscribe'], href: attrs.href ?? '', disabled: Object.hasOwn(attrs, 'disabled') });
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(parse(html));
  return controls.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

/** Run every check against a base URL; returns the failures (an empty list is a pass). */
export async function smoke(base, fetchImpl = fetch, builtPricingHtml) {
  const failures = [];
  let expected;
  try {
    expected = pricingCheckoutState(builtPricingHtml ?? readFileSync(new URL('../dist/pricing/index.html', import.meta.url), 'utf8'));
    if (expected.length !== 4 || ['pro', 'business'].some((plan) => ['monthly', 'yearly'].some((period) => expected.filter((c) => c.plan === plan && c.period === period).length !== 1))) throw new Error('expected exactly one Pro and Business control for each billing period');
  } catch (e) {
    failures.push(`/pricing/: invalid or missing local build: ${e.message}`);
  }
  const pricingCheck = {
    path: '/pricing/',
    expect: 'checkout controls matching the local build',
    test: (r) => r.status !== 200 || !/text\/html/.test(r.type) ? `status ${r.status}, type ${r.type}` : JSON.stringify(pricingCheckoutState(r.body)) !== JSON.stringify(expected) ? 'checkout controls differ from the deployed build' : '',
  };
  for (const c of [...CHECKS, ...(expected ? [pricingCheck] : [])]) {
    const url = new URL(c.path, base);
    try {
      const res = await fetchImpl(url, { redirect: 'manual', headers: { 'user-agent': 'datatug-io-deploy-smoke' } });
      const r = { status: res.status, type: res.headers.get('content-type') ?? '', body: await res.text() };
      const err = c.test(r);
      if (err) failures.push(`${c.path}: expected ${c.expect}; got ${err}`);
      else console.log(`ok   ${c.path}`);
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
