#!/usr/bin/env node
/**
 * Post-deploy smoke test for datatug.app's landing. Run by the deploy workflow after the worker is deployed; any mismatch
 * fails the job.
 *
 *   node scripts/post-deploy-smoke.mjs https://datatug.app [--root-is-landing] [--bare-root-is-landing] [--indexable] [--attempts N] [--delay SECONDS]
 *
 * datatug.app is shared: this Worker answers a few paths (/en/*, /ru/*, /static/*, robots.txt and the favicons) and the app's
 * own Worker answers every other path, with a page and status 200 for any address it does not know. So the checks come in
 * two halves, and both must hold:
 *
 *   the landing   /en/ is the English home page (HTML, the headline, `noindex`), /ru/ the Russian one, each of the five English-only inner pages
 *                 (/en/ways-to-use/, /en/knowledge-graph/, /en/compare/, /en/terms/, /en/privacy/) is the landing's own page (HTML, its title, its own
 *                 canonical address, one h1, `noindex`) and not the app's, /en and /ru redirect to /en/ and
 *                 /ru/, a file of this build under /static/ is served with a type that is not HTML, robots.txt is text, both favicons
 *                 are images, and a missing page under /en/, under /ru/ (in Russian) and a missing file under /static/ are real 404s;
 *   the app       is still the app: /my, /home and /login are the app's page (its root element, <sneat-datatug-root>, which no page of the
 *                 landing has), /, with neither root flag, is the app's too, and /__/firebase/init.json, the
 *                 sign-in helper that another Worker owns, is JSON. These checks tie this deploy to ANOTHER repository's output
 *                 (datatug/datatug-apps), and a failure says so: it means the app changed, or is down, not this site.
 *
 * Wait and retry. The first deploy creates the Worker and its nine routes, and the smoke test starts a second later, while the routes
 * have not reached Cloudflare's edge: every landing path is still answered by the app (a re-run minutes later passes). So the whole
 * set of checks is repeated, 10 seconds apart, up to 13 times (about two minutes), and the run fails only if the LAST attempt fails;
 * it says which attempt passed. --attempts 1 is the old single pass.
 *
 * --bare-root-is-landing  requires the bare `/` (no query string) to be the English home page, with the canonical address `https://datatug.app/`, instead of
 *                     the app's. The bare root is an exact route of this Worker (`datatug.app/`), which matches the bare root only. The deploy
 *                     workflow passes it. Without it (and without --root-is-landing) `/` is expected to be the app's.
 * --root-is-landing   requires `/` and `/?utm_source=smoke` to be the English home page (instead of the app's). An exact route misses a query
 *                     string, so the root with one still reaches the app until a zone rule covers it (a later step). The deploy workflow does
 *                     not pass this flag; the change that adds the zone rule must add it to `smoke-command`, or the next deploy goes red.
 *                     (With the bare-root flag alone, `/?utm_source=smoke` is not looked at: it is still the app's.)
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
/** The inner pages, built at `/en/<page>/` (src/pages/en), and the title of each: the page's name, then " — DataTug" (datatug.io's, apps/io/src/pages/<page>.astro). */
export const INNER_PAGES = {
  'ways-to-use': 'Ways to use DataTug — DataTug',
  'knowledge-graph': 'Knowledge graph — DataTug',
  compare: 'Compare — DataTug',
  terms: 'Terms — DataTug',
  privacy: 'Privacy — DataTug',
};
const CANONICAL_ROOT = /<link\b(?=[^>]*\brel="canonical")[^>]*\bhref="https:\/\/datatug\.app\/"/;

const isHtml = (type) => /text\/html/i.test(type);

/** A file of this build under /static/, for the check that static files are served and are not HTML: a hashed stylesheet when dist/ exists. */
export function staticFileOfBuild(dist = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const dir = `${dist}static/_astro/`;
  const css = existsSync(dir) ? readdirSync(dir).find((f) => f.endsWith('.css')) : undefined;
  return css ? `/static/_astro/${css}` : undefined;
}

/** What every failure of an app-side check adds: the app is another repository's. */
const APP_SIDE = ' (the app is datatug/datatug-apps: its page or its sign-in helper changed, or it is down; this site did not cause that)';

/**
 * One pass of every check against a base URL; returns the failures (an empty list is a pass).
 * `staticFile` is the path of a file of this build under /static/.
 */
export async function smokeOnce(base, { rootIsLanding = false, bareRootIsLanding = false, indexable = false, staticFile = staticFileOfBuild(), timeoutMs = 15_000, log = console.log } = {}, fetchImpl = fetch) {
  const failures = [];
  const get = async (path, redirect = 'manual') => {
    const res = await fetchImpl(new URL(path, base), { redirect, signal: AbortSignal.timeout(timeoutMs), headers: { 'user-agent': 'datatug-app-landing-deploy-smoke' } });
    const type = res.headers.get('content-type') ?? '';
    return { status: res.status, type, headers: res.headers, body: /^(text\/|application\/json)/i.test(type) ? await res.text() : (await res.arrayBuffer(), '') };
  };
  /** One check: `test` returns an error message, or '' when the response is right. `note` is added to a failure. */
  const check = async (path, expect, test, { redirect, note = '' } = {}) => {
    try {
      const r = await get(path, redirect);
      const err = test(r);
      if (err) failures.push(`${path}: expected ${expect}; got ${err}${note}`);
      else log(`ok   ${path}`);
    } catch (e) {
      failures.push(`${path}: ${e instanceof Error ? e.message : e}${note}`);
    }
  };
  const got = (r) => `status ${r.status}, type ${r.type}`;
  const noindex = (r) => /noindex/i.test(r.headers.get('x-robots-tag') ?? '');
  const robotsError = (r) => (indexable ? (noindex(r) ? 'an X-Robots-Tag noindex on an indexable build' : '') : noindex(r) ? '' : 'no X-Robots-Tag: noindex header');
  const english = (r) => (r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="en"/.test(r.body) && HEADLINE.test(r.body) ? robotsError(r) : got(r) + ', or not the English home page');
  const landingNotApp = (r) => (r.body.includes(APP_ROOT) ? 'the app, not the landing' : '');
  const redirectsTo = (target) => (r) => (r.status >= 300 && r.status < 400 && new URL(r.headers.get('location') ?? '', base).pathname === target ? '' : `status ${r.status}, location ${r.headers.get('location')}`);
  const appPage = (r) => (r.status === 200 && isHtml(r.type) && r.body.includes(APP_ROOT) ? '' : got(r) + ', or not the app');

  await check('/en/', 'the English home page (HTML, the headline, noindex)', english);
  await check('/ru/', 'the Russian home page (HTML, lang="ru", Cyrillic text)', (r) =>
    r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="ru"/.test(r.body) && CYRILLIC.test(r.body) ? robotsError(r) : got(r) + ', or not the Russian home page');
  // the inner pages: the landing's own, English, with their own title and canonical address; the app answers every path this Worker does not, with a page and status 200
  for (const [slug, title] of Object.entries(INNER_PAGES)) {
    await check(`/en/${slug}/`, `the landing's ${slug} page (HTML, lang="en", <title>${title}</title>, canonical https://datatug.app/en/${slug}/, one h1, noindex), not the app's`, (r) => {
      if (r.status !== 200 || !isHtml(r.type)) return got(r);
      if (r.body.includes(APP_ROOT)) return 'the app, not the landing';
      if (!/<html[^>]*\blang="en"/.test(r.body) || !r.body.includes(`<title>${title}</title>`)) return got(r) + `, or not the page "${title}"`;
      if (!new RegExp(`<link\\b(?=[^>]*\\brel="canonical")[^>]*\\bhref="https://datatug\\.app/en/${slug}/"`).test(r.body)) return `no <link rel="canonical" href="https://datatug.app/en/${slug}/">`;
      if (r.body.match(/<h1[\s>]/g)?.length !== 1) return 'not exactly one h1';
      return robotsError(r);
    });
  }
  await check('/en', 'a redirect to /en/', redirectsTo('/en/'));
  await check('/ru', 'a redirect to /ru/', redirectsTo('/ru/'));
  if (staticFile) await check(staticFile, 'a file of this build, not HTML', (r) => (r.status === 200 && !isHtml(r.type) && r.type !== '' ? '' : got(r)));
  else failures.push('no file of this build under /static/ to ask for (is dist/ built?)');
  await check('/robots.txt', 'text/plain with a User-agent line (not the app\'s page)', (r) => (r.status === 200 && /text\/plain/i.test(r.type) && /^User-agent:/m.test(r.body) ? '' : got(r)));
  await check('/favicon.svg', 'an image', (r) => (r.status === 200 && /^image\//i.test(r.type) ? '' : got(r)));
  await check('/favicon.ico', 'an image', (r) => (r.status === 200 && /^image\//i.test(r.type) ? '' : got(r)));
  await check('/en/no-such-page/', 'a 404', (r) => (r.status === 404 ? '' : `status ${r.status} (a missing page must be a 404)`));
  await check('/ru/no-such-page/', 'a 404 in Russian', (r) => (r.status === 404 && /<html[^>]*\blang="ru"/.test(r.body) ? '' : `status ${r.status} (a missing page under /ru/ must be a 404, in Russian)`));
  await check('/static/no-such-file.png', 'a 404', (r) => (r.status === 404 ? '' : `status ${r.status} (a missing file under /static/ must be a 404, not the app's page)`));

  // the app is still the app: it answers every other path
  await check('/my', `the app's page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  await check('/home', `the app's start page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  await check('/login', `the app's sign-in page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  await check(
    '/__/firebase/init.json',
    'JSON from the sign-in helper',
    (r) => {
      if (r.status !== 200 || !/json/i.test(r.type)) return got(r);
      try {
        return typeof JSON.parse(r.body).projectId === 'string' ? '' : 'JSON without a projectId';
      } catch {
        return 'a body that is not JSON';
      }
    },
    { note: APP_SIDE },
  );

  if (rootIsLanding) {
    for (const path of ['/', '/?utm_source=smoke']) await check(path, 'the English home page, not the app', (r) => english(r) || landingNotApp(r));
  } else if (bareRootIsLanding) {
    // the exact route `datatug.app/` matches the bare root only: with a query string the app still answers
    await check('/', 'the English home page with the canonical address https://datatug.app/, not the app', (r) => english(r) || landingNotApp(r) || (CANONICAL_ROOT.test(r.body) ? '' : 'no <link rel="canonical" href="https://datatug.app/">'));
  } else {
    await check('/', `the app's page (${APP_ROOT}>): without a root flag the root is the app's; if this Worker serves it (the exact route datatug.app/), pass --bare-root-is-landing`, appPage, { note: APP_SIDE });
  }
  return failures;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Every check, repeated until a whole pass is clean: up to `attempts` passes, `delayMs` apart (13 and 10 s: about two minutes), because the routes of a
 * first deploy take a while to reach the edge. Fails only if the last attempt fails, with that attempt's failures; says which attempt passed.
 */
export async function smoke(base, { attempts = 13, delayMs = 10_000, sleep = wait, log = console.log, ...options } = {}, fetchImpl = fetch) {
  let failures = [];
  for (let attempt = 1; attempt <= attempts; attempt++) {
    // only the last attempt's lines are worth reading in full; earlier ones say how many checks failed and what the first one was
    failures = await smokeOnce(base, { ...options, log: attempt === attempts ? log : () => {} }, fetchImpl);
    if (!failures.length) {
      log(`passed on attempt ${attempt} of ${attempts}`);
      return [];
    }
    if (attempt < attempts) {
      log(`attempt ${attempt} of ${attempts}: ${failures.length} check(s) failed (first: ${failures[0]}); trying again in ${Math.round(delayMs / 1000)}s`);
      await sleep(delayMs);
    }
  }
  log(`failed on the last attempt (${attempts} of ${attempts})`);
  return failures;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
  const base = args.find((a, i) => !a.startsWith('--') && !['--attempts', '--delay'].includes(args[i - 1])) ?? 'https://datatug.app';
  const failures = await smoke(base, {
    rootIsLanding: args.includes('--root-is-landing'),
    bareRootIsLanding: args.includes('--bare-root-is-landing'),
    indexable: args.includes('--indexable'),
    ...(value('--attempts') ? { attempts: Number(value('--attempts')) } : {}),
    ...(value('--delay') ? { delayMs: Number(value('--delay')) * 1000 } : {}),
  });
  for (const f of failures) console.error(`FAIL ${f}`);
  if (failures.length) process.exit(1);
  console.log(`datatug.app landing smoke passed against ${base}`);
}
