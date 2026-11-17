#!/usr/bin/env node
/**
 * Post-deploy smoke test for datatug.app's landing. Run by the deploy workflow after the worker is deployed; any mismatch
 * fails the job.
 *
 *   node scripts/post-deploy-smoke.mjs https://datatug.app [--bare-root-is-landing] [--root-is-landing | --root-fallback] [--locale-slash] [--pages-redirects] [--www] [--demo]
 *                                      [--pro-checkout open|closed] [--indexable] [--attempts N] [--delay SECONDS] [--timeout SECONDS] [--deadline SECONDS]
 *
 * datatug.app is shared: this Worker answers a few paths (/en/*, /ru/*, /static/*, robots.txt and the favicons) and the app's
 * own Worker answers every other path, with a page and status 200 for any address it does not know. So the checks come in
 * two halves, and both must hold:
 *
 *   the landing   /en/ is the English home page (HTML, the headline, `noindex`), /ru/ the Russian one, each of the six English-only inner pages
 *                 (/en/ways-to-use/, /en/knowledge-graph/, /en/pricing/, /en/compare/, /en/terms/, /en/privacy/) is the landing's own page (HTML, its title, its own
 *                 canonical address, one h1, `noindex`) and not the app's, the pricing page's checkout controls (every Subscribe and Early access button: its tag, plan,
 *                 period, availability, address, disabled or not) are those of THIS build, so the deploy's activation state (PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED) is what was built, /en and /ru redirect to /en/ and
 *                 /ru/, a file of this build under /static/ is served with a type that is not HTML, robots.txt is text, both favicons
 *                 are images, and a missing page under /en/, under /ru/ (in Russian) and a missing file under /static/ are real 404s; the demo's landing page:
 *                 bare /demo is ONE redirect to /en/demo/ (the exact route datatug.app/demo and dist/_redirects), /en/demo/ and /ru/demo/ are the landing's pages
 *                 in their language, and their button opens the app's short opening address /demo/start;
 *   the app       is still the app: /my, /home and /login are the app's page (its root element, <sneat-datatug-root>, which no page of the
 *                 landing has), /, with neither root flag, is the app's too, /demo with a query string (the sites' hand-off: the exact route misses it) and
 *                 /demo/start are the app's page, and /__/firebase/init.json, the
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
 * The zone rules (scripts/zone-rules.mjs) are zone settings, not part of a deploy, so each of their checks is behind its own flag; the deploy
 * workflow turns a flag on in the change that applies the rule, never before (a check for a rule that does not exist fails the deploy):
 *
 * --root-fallback     (rule group `root-fallback`) `/?utm_source=smoke` answers ONE redirect to `/en/?utm_source=smoke`, query string kept, and that
 *                     address is the English home page. Use with --bare-root-is-landing (the bare root is the exact route's). Not with --root-is-landing.
 * --locale-slash      (rule group `locale-slash`) `/en?x=1` and `/ru?x=1` redirect to `/en/?x=1` and `/ru/?x=1` (the exact routes cannot see a query string).
 * --pages-redirects   (rule group `pages`) each of PAGES (zone-config.mjs: terms, privacy, compare, later pricing), with and without the slash, and with a query
 *                     string, redirects to `/en/<page>/`, query string kept, AND `/en/<page>/` is a page of the landing with status 200 (not the app's page).
 * --www               (rule group `www`) `www.datatug.app/home?utm_source=smoke` redirects to `https://datatug.app/home?utm_source=smoke`.
 * --demo              (rule group `demo`) `demo.datatug.app/smoke?utm_source=smoke` redirects to `https://datatug.app/demo/start?utm_source=smoke` (query string kept,
 *                     path not): DEMO_TARGET in zone-config.mjs, the demo's short opening address.
 *
 * --pro-checkout     the state this deploy expects Pro's Subscribe to be in on /en/pricing/: `open` (a link to the checkout, with exactly the address datatug.io's page
 *                     opened before the page moved) or `closed` (no link). The deploy workflow passes it from the same repository variable the build is made from
 *                     (DATATUG_PRO_CHECKOUT_ENABLED), so the deployed page is checked against what the deploy meant, not only against the build it came from. Without
 *                     it only the build's own controls are compared.
 * --indexable         the build had PUBLIC_SITE_INDEXABLE=true: expect no `noindex` (the default build says it everywhere).
 *
 * Limits. --timeout is for ONE request (default 15 s; it covers reading the body). --deadline is for the WHOLE run (default 600 s, well inside the deploy job's
 * 20 minutes): without it a domain that hangs makes every pass slow and the retries outlast the job, which then dies without saying which checks failed.
 * When the deadline hits, the run stops at once, prints the checks that have not passed (failed, or not reached) and exits non-zero.
 *
 * No dependencies: Node's fetch, and the site kit's source for the reading of the pricing page (it is a file of this repository; nothing is installed).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pricingPageProblem } from '../../../packages/site-kit/src/pricing/landing-page.mjs';
import { DEMO_HOST, DEMO_TARGET, PAGES, WWW_HOST } from './zone-config.mjs';
import { LOCALES } from '../locales.mjs';

/** The element the app's page is built around (read from the live page, 2026-10-09). Nothing on the landing has it. */
export const APP_ROOT = '<sneat-datatug-root';
export const HEADLINE = /Query multiple[\s\S]{0,40}databases[\s\S]{0,40}at once\./;
const CYRILLIC = /[А-Яа-яЁё]{4,}/;
/** The inner pages, built at `/en/<page>/` (src/pages/en), and the title of each: the page's name, then " — DataTug" (datatug.io's, apps/io/src/pages/<page>.astro). */
export const INNER_PAGES = {
  'ways-to-use': 'Database MCP server and SQL CLI — DataTug',
  'knowledge-graph': 'Data knowledge graph — DataTug',
  pricing: 'Pricing — DataTug',
  compare: 'Compare DataTug with database and SQL tools — DataTug',
  terms: 'Terms of service — DataTug',
  privacy: 'Privacy notice — DataTug',
};
const CANONICAL_ROOT = /<link\b(?=[^>]*\brel="canonical")[^>]*\bhref="https:\/\/datatug\.app\/"/;
/** The demo's landing page (src/components/demo/DemoPage.astro): its button, which opens the app's short opening address. */
export const DEMO_PAGE_CTA = /<a\b(?=[^>]*\bdata-demo-cta\b)[^>]*\bhref="https:\/\/datatug\.app\/demo\/start"/;

const isHtml = (type) => /text\/html/i.test(type);

/**
 * Is this response a page of the LANDING? Status 200, HTML, and not the app's page: the app answers 200 with its root element on every path it
 * does not know, so a 200 alone proves nothing (zone-rules.mjs uses this too, before it sends visitors to a page). Returns '' or what is wrong.
 */
export function landingPageError({ status, type = '', body = '' }) {
  if (status !== 200) return `status ${status}`;
  if (!isHtml(type)) return `type ${type || '(none)'}, not HTML`;
  if (body.includes(APP_ROOT)) return 'the app\'s page, not a page of the landing';
  return /<html[^>]*\blang="(en|ru)"/.test(body) ? '' : 'HTML that is not a page of the landing (no lang="en" or "ru")';
}

/** A file of this build under /static/, for the check that static files are served and are not HTML: a hashed stylesheet when dist/ exists. */
export function staticFileOfBuild(dist = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const dir = `${dist}static/_astro/`;
  const css = existsSync(dir) ? readdirSync(dir).find((f) => f.endsWith('.css')) : undefined;
  return css ? `/static/_astro/${css}` : undefined;
}

/**
 * The checkout controls of a pricing page: for each element that carries `data-subscribe` and `data-plan` (the Subscribe and Early access buttons, and Pro's links when the
 * deployment arms them), its tag, plan, period, availability, address and whether it is disabled, sorted. Scripts, comments and every other link are ignored. (The same
 * extraction datatug.io's smoke test made of its own page before the page moved; no parser: this script has no dependencies.)
 */
export function pricingCheckoutState(html) {
  const controls = [];
  for (const [, tag, attrText] of html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>/g, ' ').matchAll(/<(a|button)\b([^>]*)>/g)) {
    const attrs = Object.fromEntries([...attrText.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2] ?? '']));
    if (attrs['data-subscribe'] && attrs['data-plan']) {
      controls.push({ plan: attrs['data-plan'], period: attrs['data-period'] ?? '', tag, availability: attrs['data-subscribe'], href: (attrs.href ?? '').replaceAll('&amp;', '&'), disabled: Object.hasOwn(attrs, 'disabled') });
    }
  }
  return controls.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

/** The controls of THIS build's pricing page (dist/en/pricing/index.html), or undefined without a build. */
export function pricingControlsOfBuild(dist = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const file = `${dist}en/pricing/index.html`;
  return existsSync(file) ? pricingCheckoutState(readFileSync(file, 'utf8')) : undefined;
}

/** A built pricing page has exactly one Pro and one Business control for each billing period (what the page is built with); anything else is no page to compare with. */
const wellFormedControls = (c) => Array.isArray(c) && c.length === 4 && ['pro', 'business'].every((plan) => ['monthly', 'yearly'].every((period) => c.filter((x) => x.plan === plan && x.period === period).length === 1));

/** What every failure of an app-side check adds: the app is another repository's. */
const APP_SIDE = ' (the app is datatug/datatug-apps: its page or its sign-in helper changed, or it is down; this site did not cause that)';

/**
 * A signal that aborts after `ms` or when `deadlineSignal` does; `done()` clears the timer. (Not AbortSignal.timeout: Node keeps the process alive for
 * a timeout signal that has a listener, so a successful run would sit there until its deadline had passed.)
 */
function requestSignal(ms, deadlineSignal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error(`no complete answer within ${Math.round(ms / 1000)}s (timed out)`)), ms);
  const onDeadline = () => controller.abort(new Error('stopped by the overall deadline'));
  if (deadlineSignal?.aborted) onDeadline();
  else deadlineSignal?.addEventListener('abort', onDeadline, { once: true });
  return {
    signal: controller.signal,
    done: () => {
      clearTimeout(timer);
      deadlineSignal?.removeEventListener('abort', onDeadline);
    },
  };
}

/**
 * One pass of every check against a base URL; returns the failures (an empty list is a pass).
 * `staticFile` is the path of a file of this build under /static/. `deadlineSignal` aborts every request in flight when the run's overall deadline
 * passes; checks not reached by then are reported as failures ("not checked before the deadline").
 */
export async function smokeOnce(base, { rootIsLanding = false, bareRootIsLanding = false, rootFallback = false, localeSlash = false, pagesRedirects = false, www = false, wwwBase = `https://${WWW_HOST}`, demo = false, demoBase = `https://${DEMO_HOST}`, indexable = false, proCheckout, staticFile = staticFileOfBuild(), pricingControls = pricingControlsOfBuild(), timeoutMs = 15_000, deadlineSignal, log = console.log } = {}, fetchImpl = fetch) {
  if (rootIsLanding && rootFallback) throw new Error('--root-is-landing and --root-fallback are alternatives (the rewrite, or the redirect that is the first fallback): pass one');
  const failures = [];
  /** Every check is declared first and run in order, so that a deadline can name the ones it never reached. */
  const specs = [];
  const get = async (path, redirect = 'manual', origin = base) => {
    const { signal, done } = requestSignal(timeoutMs, deadlineSignal);
    try {
      const res = await fetchImpl(new URL(path, origin), { redirect, signal, headers: { 'user-agent': 'datatug-app-landing-deploy-smoke' } });
      const type = res.headers.get('content-type') ?? '';
      return { status: res.status, type, headers: res.headers, body: /^(text\/|application\/json)/i.test(type) ? await res.text() : (await res.arrayBuffer(), '') };
    } finally {
      done();
    }
  };
  /** One check: `test` returns an error message, or '' when the response is right. `note` is added to a failure. */
  const check = (path, expect, test, { redirect, note = '', origin } = {}) => specs.push({ path, expect, test, redirect, note, origin });
  const got = (r) => `status ${r.status}, type ${r.type}`;
  const noindex = (r) => /noindex/i.test(r.headers.get('x-robots-tag') ?? '');
  const robotsError = (r) => (indexable ? (noindex(r) ? 'an X-Robots-Tag noindex on an indexable build' : '') : noindex(r) ? '' : 'no X-Robots-Tag: noindex header');
  const english = (r) => (r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="en"/.test(r.body) && HEADLINE.test(r.body) ? robotsError(r) : got(r) + ', or not the English home page');
  const landingNotApp = (r) => (r.body.includes(APP_ROOT) ? 'the app, not the landing' : '');
  const redirectsTo = (target) => (r) => (r.status >= 300 && r.status < 400 && new URL(r.headers.get('location') ?? '', base).pathname === target ? '' : `status ${r.status}, location ${r.headers.get('location')}`);
  /** A redirect (any 3xx) whose Location, resolved against the request's address, is exactly `target` (path AND query string). */
  const redirectsToExactly = (target, origin = base) => (r) => (r.status >= 300 && r.status < 400 && new URL(r.headers.get('location') ?? '', origin).href === new URL(target, base).href ? '' : `status ${r.status}, location ${r.headers.get('location')}`);
  const appPage = (r) => (r.status === 200 && isHtml(r.type) && r.body.includes(APP_ROOT) ? '' : got(r) + ', or not the app');

  check('/en/', 'the English home page (HTML, the headline, noindex)', english);
  check('/ru/', 'the Russian home page (HTML, lang="ru", Cyrillic text)', (r) =>
    r.status === 200 && isHtml(r.type) && /<html[^>]*\blang="ru"/.test(r.body) && CYRILLIC.test(r.body) ? robotsError(r) : got(r) + ', or not the Russian home page');
  // the inner pages: the landing's own, English, with their own title and canonical address; the app answers every path this Worker does not, with a page and status 200
  for (const [slug, title] of Object.entries(INNER_PAGES)) {
    check(`/en/${slug}/`, `the landing's ${slug} page (HTML, lang="en", <title>${title}</title>, canonical https://datatug.app/en/${slug}/, one h1, noindex), not the app's`, (r) => {
      const notLanding = landingPageError(r);
      if (notLanding) return notLanding;
      if (!/<html[^>]*\blang="en"/.test(r.body) || !r.body.includes(`<title>${title}</title>`)) return `not the page "${title}"`;
      if (!new RegExp(`<link\\b(?=[^>]*\\brel="canonical")[^>]*\\bhref="https://datatug\\.app/en/${slug}/"`).test(r.body)) return `no <link rel="canonical" href="https://datatug.app/en/${slug}/">`;
      if (r.body.match(/<h1[\s>]/g)?.length !== 1) return 'not exactly one h1';
      return robotsError(r);
    });
  }
  // the pricing page's checkout controls are the ones this build made: the activation state of Pro (the deployment variable) cannot differ between the build and the edge
  // and, when the deploy says which state it meant (--pro-checkout, from the repository variable), in that state: a build and an edge that agree with each other but not with the variable fail
  if (wellFormedControls(pricingControls)) {
    check('/en/pricing/', `the checkout controls of the local build (Subscribe addresses, Early access, disabled or not)${proCheckout ? `, Pro's Subscribe ${proCheckout}` : ''}`, (r) => landingPageError(r) || (JSON.stringify(pricingCheckoutState(r.body)) === JSON.stringify(pricingControls) ? '' : 'checkout controls differ from the deployed build') || (proCheckout ? pricingPageProblem(r, proCheckout) : ''));
  } else failures.push('/en/pricing/: no valid local build to compare the checkout controls with (is dist/ built, with exactly one Pro and one Business control for each billing period?)');
  check('/en', 'a redirect to /en/', redirectsTo('/en/'));
  check('/ru', 'a redirect to /ru/', redirectsTo('/ru/'));
  if (staticFile) check(staticFile, 'a file of this build, not HTML', (r) => (r.status === 200 && !isHtml(r.type) && r.type !== '' ? '' : got(r)));
  else failures.push('no file of this build under /static/ to ask for (is dist/ built?)');
  check('/robots.txt', 'text/plain with a User-agent line (not the app\'s page)', (r) => (r.status === 200 && /text\/plain/i.test(r.type) && /^User-agent:/m.test(r.body) && /Sitemap: https:\/\/datatug\.app\/sitemap-index\.xml/.test(r.body) ? '' : got(r)));
  check('/llms.txt', 'text/plain: this site\'s llms.txt, not the app HTML shell', (r) => (r.status === 200 && /^text\/plain/i.test(r.type) && r.body.startsWith('# DataTug') && r.body.includes('https://datatug.app/') && !/<html/i.test(r.body) ? '' : got(r) + ( /<html/i.test(r.body) ? ', HTML shell' : '')));
  // the install scripts: plain text that is the script itself (not the app's page, never HTML), and never indexed, even in the indexable build
  const installScript = (start) => (r) => (r.status === 200 && /^text\/plain/i.test(r.type) && start.test(r.body) && !/<html/i.test(r.body) ? (noindex(r) ? '' : 'no X-Robots-Tag: noindex header') : got(r) + ', or not the script');
  // the CLI scripts at the root (founder 2026-11-04), each an exact route
  check('/get-cli', 'text/plain: the install shell script (not the app\'s page), noindex', installScript(/^#!\/bin\/sh[\s\S]*\nmain "\$@"\s*$/));
  check('/get-cli.ps1', 'text/plain: the install PowerShell script (not the app\'s page), noindex', installScript(/^# Install an official DataTug CLI[\s\S]*\nInstall-DataTugCli\s*$/));
  check('/run-cli', 'text/plain: the run shell script (not the app\'s page), noindex', installScript(/^#!\/bin\/sh[\s\S]*\nmain "\$@"\s*$/));
  check('/run-cli.ps1', 'text/plain: the run PowerShell script (not the app\'s page), noindex', installScript(/^# Run the DataTug CLI[\s\S]*\nInvoke-DataTugCli @args\s*$/));
  // the installers' previous addresses: ONE permanent redirect each to the root address (curl -L and irm follow it)
  for (const name of ['get-cli', 'get-cli.ps1']) {
    check(`/install/${name}`, `ONE 301 to /${name}`, (r) => (r.status === 301 ? redirectsToExactly(`/${name}`)(r) : `status ${r.status} (a permanent redirect is a 301)`));
  }
  check('/install/no-such-script', 'a plain-text 404 (not the app\'s page, not HTML)', (r) => (r.status === 404 && /^text\/plain/i.test(r.type) && !/<html/i.test(r.body) ? '' : got(r) + ', or HTML'));
  check('/favicon.svg', 'an image', (r) => (r.status === 200 && /^image\//i.test(r.type) ? '' : got(r)));
  check('/favicon.ico', 'an image', (r) => (r.status === 200 && /^image\//i.test(r.type) ? '' : got(r)));
  check('/en/no-such-page/', 'a 404', (r) => (r.status === 404 ? '' : `status ${r.status} (a missing page must be a 404)`));
  check('/ru/no-such-page/', 'a 404 in Russian', (r) => (r.status === 404 && /<html[^>]*\blang="ru"/.test(r.body) ? '' : `status ${r.status} (a missing page under /ru/ must be a 404, in Russian)`));
  check('/static/no-such-file.png', 'a 404', (r) => (r.status === 404 ? '' : `status ${r.status} (a missing file under /static/ must be a 404, not the app's page)`));
  // the demo's landing page: bare /demo (the exact route datatug.app/demo) is ONE redirect to it; its button opens the app's /demo/start
  check('/demo', 'ONE redirect to /en/demo/ (the exact route datatug.app/demo and dist/_redirects)', redirectsToExactly('/en/demo/'));
  for (const [path, lang] of [['/en/demo/', 'en'], ['/ru/demo/', 'ru']]) {
    check(path, `the landing's demo page (HTML, lang="${lang}", a button to https://datatug.app/demo/start), not the app's`, (r) =>
      landingPageError(r) || (new RegExp(`<html[^>]*\\blang="${lang}"`).test(r.body) ? '' : `not lang="${lang}"`) || (lang === 'ru' && !CYRILLIC.test(r.body) ? 'no Cyrillic text' : '') || (DEMO_PAGE_CTA.test(r.body) ? '' : 'no button to https://datatug.app/demo/start') || robotsError(r));
  }

  // the app is still the app: it answers every other path
  check('/my', `the app's page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  check('/home', `the app's start page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  check('/login', `the app's sign-in page (${APP_ROOT}>)`, appPage, { note: APP_SIDE });
  // /demo with a query string is the sites' hand-off: the exact route datatug.app/demo misses it, so the app answers; /demo/start is the app's too
  check('/demo?utm_source=smoke', `the app's page (${APP_ROOT}>): the exact route /demo misses a query string, so the hand-off still reaches the app`, appPage, { note: APP_SIDE });
  check('/demo/start', `the app's page (${APP_ROOT}>): the demo's short opening address`, appPage, { note: APP_SIDE });
  check(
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
    for (const path of ['/', '/?utm_source=smoke']) check(path, 'the English home page, not the app', (r) => english(r) || landingNotApp(r));
  } else if (bareRootIsLanding) {
    // the exact route `datatug.app/` matches the bare root only: with a query string the app still answers (unless --root-fallback)
    check('/', 'the English home page with the canonical address https://datatug.app/, not the app', (r) => english(r) || landingNotApp(r) || (CANONICAL_ROOT.test(r.body) ? '' : 'no <link rel="canonical" href="https://datatug.app/">'));
  } else {
    check('/', `the app's page (${APP_ROOT}>): without a root flag the root is the app's; if this Worker serves it (the exact route datatug.app/), pass --bare-root-is-landing`, appPage, { note: APP_SIDE });
  }

  // ---- the zone rules, each behind its own flag ----
  if (rootFallback) {
    // the redirect rule of the group `root-fallback`: the root with a query string goes to /en/ with it, in ONE hop, and /en/ answers the page
    check('/?utm_source=smoke', 'ONE redirect to /en/?utm_source=smoke (the root-fallback rule)', redirectsToExactly('/en/?utm_source=smoke'));
    check('/en/?utm_source=smoke', 'the English home page, with the query string', english);
  }
  if (localeSlash) {
    for (const l of LOCALES) check(`/${l}?x=1`, `a redirect to /${l}/?x=1 (the locale-slash rule)`, redirectsToExactly(`/${l}/?x=1`));
  }
  if (pagesRedirects) {
    for (const name of PAGES) {
      for (const from of [`/${name}`, `/${name}/`, `/${name}?x=1`, `/${name}/?x=1`]) {
        const query = from.includes('?') ? '?x=1' : '';
        check(from, `a redirect to /en/${name}/${query} (the pages rule)`, redirectsToExactly(`/en/${name}/${query}`));
      }
      // and the target is a page that exists: the app answers 200 on every path, so only the landing's own page counts
      check(`/en/${name}/`, 'a page of the landing (200, not the app\'s page): the target of the pages rule', (r) => landingPageError(r));
    }
  }
  if (www) {
    // the rule of the group `www` and its proxied DNS record; the request goes to www.<domain>, the redirect must land on <base>
    check('/home?utm_source=smoke', `a redirect to ${new URL('/home?utm_source=smoke', base).href} (the www rule and record)`, redirectsToExactly('/home?utm_source=smoke', wwwBase), { origin: wwwBase });
  }
  if (demo) {
    // the rule of the group `demo` and its proxied DNS record; the request goes to demo.<domain>, the redirect must land on <base>/demo/start (DEMO_TARGET's path)
    // with the query string
    const target = `${new URL(DEMO_TARGET).pathname}?utm_source=smoke`;
    check('/smoke?utm_source=smoke', `a redirect to ${new URL(target, base).href} (the demo rule and record)`, redirectsToExactly(target, demoBase), { origin: demoBase });
  }

  const expired = () => deadlineSignal?.aborted === true;
  for (const spec of specs) {
    const { path, expect, test, redirect, note, origin } = spec;
    const shown = origin && origin !== base ? `${new URL(path, origin).host}${path}` : path;
    if (expired()) {
      failures.push(`${shown}: not checked before the overall deadline`);
      continue;
    }
    try {
      const r = await get(path, redirect, origin);
      const err = test(r);
      if (err) failures.push(`${shown}: expected ${expect}; got ${err}${note}`);
      else log(`ok   ${shown}`);
    } catch (e) {
      failures.push(`${shown}: ${expired() ? 'stopped by the overall deadline' : e instanceof Error ? e.message : e}${note}`);
    }
  }
  return failures;
}

/** A wait that ends early (and leaves no timer behind) when `signal` aborts. */
const wait = (ms, signal) =>
  new Promise((resolve) => {
    const timer = setTimeout(done, ms);
    function done() {
      clearTimeout(timer);
      signal?.removeEventListener('abort', done);
      resolve();
    }
    signal?.addEventListener('abort', done, { once: true });
  });

/**
 * Every check, repeated until a whole pass is clean: up to `attempts` passes, `delayMs` apart (13 and 10 s: about two minutes), because the routes of a
 * first deploy take a while to reach the edge. Fails only if the last attempt fails, with that attempt's failures; says which attempt passed.
 *
 * `deadlineMs` (default 600 s) bounds the WHOLE run: when it passes, requests in flight are aborted, no further check or wait starts, and the result is the
 * checks that have not passed (those that failed in the last pass, and those it never reached), headed by one line that says the deadline was hit.
 */
export async function smoke(base, { attempts = 13, delayMs = 10_000, deadlineMs = 600_000, sleep = wait, log = console.log, ...options } = {}, fetchImpl = fetch) {
  // (a controller and a timer we clear, not AbortSignal.timeout: see requestSignal)
  const deadline = new AbortController();
  const deadlineTimer = setTimeout(() => deadline.abort(), deadlineMs);
  const deadlineSignal = deadline.signal;
  let failures = [];
  let attempt = 0;
  try {
    while (attempt < attempts && !deadlineSignal.aborted) {
      attempt++;
      // only the last attempt's lines are worth reading in full; earlier ones say how many checks failed and what the first one was
      failures = await smokeOnce(base, { ...options, deadlineSignal, log: attempt === attempts ? log : () => {} }, fetchImpl);
      if (deadlineSignal.aborted) break;
      if (!failures.length) {
        log(`passed on attempt ${attempt} of ${attempts}`);
        return [];
      }
      if (attempt < attempts) {
        log(`attempt ${attempt} of ${attempts}: ${failures.length} check(s) failed (first: ${failures[0]}); trying again in ${Math.round(delayMs / 1000)}s`);
        await sleep(delayMs, deadlineSignal);
      }
    }
  } finally {
    clearTimeout(deadlineTimer);
  }
  if (deadlineSignal.aborted) {
    const header = `the overall deadline of ${deadlineMs / 1000}s was reached during attempt ${attempt} of ${attempts}; the checks that have not passed are listed below`;
    log(header);
    return [header, ...(failures.length ? failures : ['(no check had completed a pass)'])];
  }
  log(`failed on the last attempt (${attempts} of ${attempts})`);
  return failures;
}

/**
 * The command line: `{ base, options }`, or `{ error }` (a usage error, exit 2). Every flag that takes a number takes a POSITIVE one: `--attempts 0` would
 * otherwise "pass" without one request, and `--attempts abc` the same. --attempts and --delay are whole numbers; --timeout and --deadline are seconds.
 */
export function parseArgs(args) {
  const states = ['open', 'closed'];
  const valueFlags = { '--attempts': 'integer', '--delay': 'integer', '--timeout': 'number', '--deadline': 'number' };
  const bool = ['--root-is-landing', '--bare-root-is-landing', '--root-fallback', '--locale-slash', '--pages-redirects', '--www', '--demo', '--indexable'];
  const nums = {};
  const positional = [];
  let proCheckout;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--pro-checkout') {
      proCheckout = args[++i];
      if (!states.includes(proCheckout)) return { error: `--pro-checkout needs open or closed (got ${proCheckout === undefined ? 'nothing' : JSON.stringify(proCheckout)})` };
    } else if (a in valueFlags) {
      const raw = args[++i];
      const n = Number(raw);
      if (raw === undefined || raw.trim() === '' || !Number.isFinite(n) || n <= 0 || (valueFlags[a] === 'integer' && !Number.isInteger(n))) {
        return { error: `${a} needs a positive ${valueFlags[a] === 'integer' ? 'whole number' : 'number of seconds'} (got ${raw === undefined ? 'nothing' : JSON.stringify(raw)})` };
      }
      nums[a] = n;
    } else if (a.startsWith('--')) {
      if (!bool.includes(a)) return { error: `unknown flag ${a}` };
    } else positional.push(a);
  }
  if (args.includes('--root-is-landing') && args.includes('--root-fallback')) return { error: '--root-is-landing and --root-fallback are alternatives: pass one' };
  return {
    base: positional[0] ?? 'https://datatug.app',
    options: {
      rootIsLanding: args.includes('--root-is-landing'),
      bareRootIsLanding: args.includes('--bare-root-is-landing'),
      rootFallback: args.includes('--root-fallback'),
      localeSlash: args.includes('--locale-slash'),
      pagesRedirects: args.includes('--pages-redirects'),
      www: args.includes('--www'),
      demo: args.includes('--demo'),
      indexable: args.includes('--indexable'),
      ...(proCheckout ? { proCheckout } : {}),
      ...('--attempts' in nums ? { attempts: nums['--attempts'] } : {}),
      ...('--delay' in nums ? { delayMs: nums['--delay'] * 1000 } : {}),
      ...('--timeout' in nums ? { timeoutMs: nums['--timeout'] * 1000 } : {}),
      ...('--deadline' in nums ? { deadlineMs: nums['--deadline'] * 1000 } : {}),
    },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const parsed = parseArgs(process.argv.slice(2));
  if (parsed.error) {
    console.error(parsed.error);
    process.exit(2);
  }
  const { base, options } = parsed;
  const failures = await smoke(base, options);
  for (const f of failures) console.error(`FAIL ${f}`);
  if (failures.length) process.exit(1);
  console.log(`datatug.app landing smoke passed against ${base}`);
}
