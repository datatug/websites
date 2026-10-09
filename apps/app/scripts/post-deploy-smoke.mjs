#!/usr/bin/env node
/**
 * Post-deploy smoke test for datatug.app's landing. Run by the deploy workflow after the worker is deployed; any mismatch
 * fails the job.
 *
 *   node scripts/post-deploy-smoke.mjs https://datatug.app [--root-is-landing] [--indexable]
 *
 * datatug.app is shared: this Worker answers a few paths (/en/*, /ru/*, /static/*, robots.txt and the favicons) and the app's
 * own Worker answers every other path, with a page and status 200 for any address it does not know. So the checks come in
 * two halves, and both must hold:
 *
 *   the landing   /en/ is the English home page (HTML, the headline, `noindex`), /ru/ the Russian one, /en redirects to /en/,
 *                 a file of this build under /static/ is served with a type that is not HTML, robots.txt is text, the favicon is an
 *                 image, and a missing page under /en/ is a real 404;
 *   the app       is still the app: /my is the app's page (its root element, <sneat-datatug-root>, which no page of the landing has)
 *                 and /__/firebase/init.json, the sign-in helper that another Worker owns, is JSON.
 *
 * --root-is-landing   additionally requires `/` and `/?utm_source=smoke` to be the English home page. The root is not a route of
 *                     this Worker (an exact `datatug.app/` would miss a query string): it is served by a zone rule that rewrites
 *                     `/` to `/en/`, which the owner adds in a later step. The deploy workflow does not pass this flag yet.
 * --indexable         the build had PUBLIC_SITE_INDEXABLE=true: expect no `noindex` (the default build says it everywhere).
 *
 * No dependencies: Node's fetch only.
 */
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The element the app's page is built around (read from the live page, 2026-10-09). Nothing on the landing has it. */
export const APP_ROOT = '<sneat-datatug-root';
const HEADLINE = /Any data\.[\s\S]{0,40}Your questions\.[\s\S]{0,40}Real answers\./;
const CYRILLIC = /[А-Яа-яЁё]{4,}/;

const isHtml = (type) => /text\/html/i.test(type);

/** A file of this build under /static/, for the check that static files are served and are not HTML: a hashed stylesheet when dist/ exists. */
export function staticFileOfBuild(dist = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const dir = `${dist}static/_astro/`;
  const css = existsSync(dir) ? readdirSync(dir).find((f) => f.endsWith('.css')) : undefined;
  return css ? `/static/_astro/${css}` : undefined;
}

/**
 * Run every check against a base URL; returns the failures (an empty list is a pass).
 * `staticFile` is the path of a file of this build under /static/.
 */
export async function smoke(base, { rootIsLanding = false, indexable = false, staticFile = staticFileOfBuild() } = {}, fetchImpl = fetch) {
  const failures = [];
  const get = async (path, redirect = 'manual') => {
    const res = await fetchImpl(new URL(path, base), { redirect, headers: { 'user-agent': 'datatug-app-landing-deploy-smoke' } });
    const type = res.headers.get('content-type') ?? '';
    return { status: res.status, type, headers: res.headers, body: /^(text\/|application\/json)/i.test(type) ? await res.text() : (await res.arrayBuffer(), '') };
  };
  /** One check: `test` returns an error message, or '' when the response is right. */
  const check = async (path, expect, test, redirect) => {
    try {
      const r = await get(path, redirect);
      const err = test(r);
      if (err) failures.push(`${path}: expected ${expect}; got ${err}`);
      else console.log(`ok   ${path}`);
    } catch (e) {
      failures.push(`${path}: ${e instanceof Error ? e.message : e}`);
    }
  };
  const got = (r) => `status ${r.status}, type ${r.type}`;
  const noindex = (r) => /noindex/i.test(r.headers.get('x-robots-tag') ?? '');
  const robotsError = (r) => (indexable ? (noindex(r) ? 'an X-Robots-Tag noindex on an indexable build' : '') : noindex(r) ? '' : 'no X-Robots-Tag: noindex header');
  const english = (r) => (r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="en"/.test(r.body) && HEADLINE.test(r.body) ? robotsError(r) : got(r) + ', or not the English home page');
  const landingNotApp = (r) => (r.body.includes(APP_ROOT) ? 'the app, not the landing' : '');

  await check('/en/', 'the English home page (HTML, the headline, noindex)', english);
  await check('/ru/', 'the Russian home page (HTML, lang="ru", Cyrillic text)', (r) =>
    r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="ru"/.test(r.body) && CYRILLIC.test(r.body) ? robotsError(r) : got(r) + ', or not the Russian home page');
  await check('/en', 'a redirect to /en/', (r) => (r.status >= 300 && r.status < 400 && new URL(r.headers.get('location') ?? '', base).pathname === '/en/' ? '' : `status ${r.status}, location ${r.headers.get('location')}`));
  if (staticFile) await check(staticFile, 'a file of this build, not HTML', (r) => (r.status === 200 && !isHtml(r.type) && r.type !== '' ? '' : got(r)));
  else failures.push('no file of this build under /static/ to ask for (is dist/ built?)');
  await check('/robots.txt', 'text/plain with a User-agent line (not the app\'s page)', (r) => (r.status === 200 && /text\/plain/i.test(r.type) && /^User-agent:/m.test(r.body) ? '' : got(r)));
  await check('/favicon.svg', 'an image', (r) => (r.status === 200 && /^image\//i.test(r.type) ? '' : got(r)));
  await check('/en/no-such-page/', 'a 404', (r) => (r.status === 404 ? '' : `status ${r.status} (a missing page must be a 404)`));

  // the app is still the app: it answers every other path
  await check('/my', `the app's page (${APP_ROOT}>)`, (r) => (r.status === 200 && isHtml(r.type) && r.body.includes(APP_ROOT) ? '' : got(r) + ', or not the app'));
  await check('/__/firebase/init.json', 'JSON from the sign-in helper', (r) => {
    if (r.status !== 200 || !/json/i.test(r.type)) return got(r);
    try {
      return typeof JSON.parse(r.body).projectId === 'string' ? '' : 'JSON without a projectId';
    } catch {
      return 'a body that is not JSON';
    }
  });

  if (rootIsLanding) {
    for (const path of ['/', '/?utm_source=smoke']) await check(path, 'the English home page, not the app', (r) => english(r) || landingNotApp(r));
  }
  return failures;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const base = args.find((a) => !a.startsWith('--')) ?? 'https://datatug.app';
  const failures = await smoke(base, { rootIsLanding: args.includes('--root-is-landing'), indexable: args.includes('--indexable') });
  for (const f of failures) console.error(`FAIL ${f}`);
  if (failures.length) process.exit(1);
  console.log(`datatug.app landing smoke passed against ${base}`);
}
