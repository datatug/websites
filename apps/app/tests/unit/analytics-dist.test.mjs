/**
 * Analytics on datatug.app's landing, read from the build (dist/): Google Analytics 4 behind the consent banner.
 * The contract (IDs, storage key, loading order, wording) is packages/site-kit/src/analytics/consent.ts and its tests; these
 * tests check what reached the output: no page's HTML loads or mentions Google (the consent logic is ONE external script under
 * /static/_astro/ that adds gtag.js only after "Accept analytics"), every page carries the banner and the footer control, the
 * Content-Security-Policy lets the tag work, and nothing else in the build talks to an analytics service.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { headerBlocks } from '../../scripts/headers-file.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (p) => readFileSync(join(dist, p), 'utf8');
const files = (dir = dist) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]));
/** The install scripts' plain-text 404 is not a page of the site. */
const pages = () => (built ? files().filter((f) => f.endsWith('.html') && f !== 'install/404.html') : []);
const ID = 'G-DESWRP39RY';
const KEY = 'datatug.analytics-consent.v1';
const googleHosts = /googletagmanager|google-analytics|analytics\.google|gtag\s*\(|posthog|session[_-]?recording|firebase-analytics|firebase\/analytics/i;
/** What a page LOADS or RUNS, not what it says: inline script code and resource addresses. (The privacy notice names Google Analytics and PostHog in prose.) */
const loadsAnalytics = (html) => {
  const code = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const addresses = [...html.matchAll(/\s(?:src|href|srcset|poster|data)="([^"]*)"/g)].map((m) => m[1]);
  return [...code, ...addresses].some((x) => googleHosts.test(x));
};

test('the detector tells loading from talking: prose and the privacy notice pass, a tag or a gtag call does not', () => {
  assert.equal(loadsAnalytics('<p>Google Analytics and PostHog session recording remain disabled.</p>'), false);
  assert.equal(loadsAnalytics('<script async src="https://www.googletagmanager.com/gtag/js?id=G-X"></script>'), true);
  assert.equal(loadsAnalytics('<script>gtag("config","G-X")</script>'), true);
  assert.equal(loadsAnalytics('<img src="https://www.google-analytics.com/collect">'), true);
  assert.equal(loadsAnalytics('<link rel="preconnect" href="https://us.i.posthog.com">'), true);
});

test('no page loads or mentions Google in its HTML: the tag is added by the consent script, after consent', opts, () => {
  assert.ok(pages().length >= 8);
  for (const f of pages()) assert.equal(loadsAnalytics(read(f)), false, f);
});

test('the consent logic is one external script under /static/_astro/, referenced by every page, and it is the only JavaScript that knows Google', opts, () => {
  const js = files().filter((f) => f.endsWith('.js'));
  const consent = js.filter((f) => read(f).includes(KEY));
  assert.equal(consent.length, 1, 'one consent bundle');
  assert.match(consent[0], /^static\/_astro\/AnalyticsBanner\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/);
  const code = read(consent[0]);
  assert.ok(code.includes('https://www.googletagmanager.com/gtag/js?id='), 'it is the one place that names the loader');
  assert.doesNotMatch(code, /posthog|firebase/i);
  for (const f of js.filter((x) => x !== consent[0])) assert.doesNotMatch(read(f), googleHosts, `${f} must stay analytics-free`);
  for (const f of pages()) assert.ok(read(f).includes(`src="/${consent[0]}"`), `${f} references the consent script as a file`);
  assert.ok(!files().some((f) => /\.(css|js|json|webp|png|svg)$/.test(f) && f.startsWith('analytics')), 'no stray analytics asset at the root');
});

test('every page carries the banner for the DataTug app stream, hidden until the script shows it, and the footer control', opts, () => {
  for (const f of pages()) {
    const html = read(f);
    assert.equal((html.match(/data-analytics-consent/g) ?? []).length, 1, `${f}: one banner`);
    assert.match(html, new RegExp(`<section class="dt-consent" role="region" aria-label="[^"]+" data-analytics-consent data-measurement-id="${ID}" tabindex="-1" hidden>`), f);
    assert.match(html, /data-consent-accept/);
    assert.match(html, /data-consent-reject/);
    assert.match(html, /<button type="button" class="dt-analytics-choices" data-analytics-reopen hidden>/, `${f}: footer control, rendered hidden so that without JavaScript there is no control that does nothing`);
    assert.match(html, /href="\/en\/privacy\/#analytics"/, `${f}: the banner links to section 6 of the site's own privacy page`);
  }
});

test('the banner comes first in the document, before the header and the page, so a keyboard visitor reaches it early', opts, () => {
  for (const f of pages()) {
    const html = read(f);
    const body = html.slice(html.indexOf('<body'));
    const banner = body.indexOf('data-analytics-consent');
    assert.ok(banner > 0, f);
    for (const later of ['<header', '<main', '<footer']) assert.ok(body.indexOf(later) === -1 || banner < body.indexOf(later), `${f}: the banner precedes ${later}`);
  }
});

test('the banner steps aside for an open mobile menu (one that is on screen, and the docs menu popover) and the page is padded by its measured height', opts, () => {
  const html = read('en/index.html');
  assert.match(html, /html\[data-dt-menu-shown\] \.dt-consent \{ visibility: hidden; \}/);
  assert.match(html, /html:has\(#starlight__sidebar:popover-open\) \.dt-consent \{ visibility: hidden; \}/);
  assert.match(html, /padding-bottom: calc\(var\(--dt-consent-h, 11rem\) \+ 16px \+ 8px\)/);
});

test('the banner speaks English on /en/ and Russian on /ru/', opts, () => {
  const en = read('en/index.html');
  assert.match(en, /We&#39;d like to use Google Analytics to count visits and see which pages help\. It sets cookies only if you accept\./);
  assert.match(en, /Accept analytics/);
  assert.match(en, />Reject</);
  assert.match(en, />Analytics choices</);
  assert.match(en, /aria-label="Analytics choice"/);
  const ru = read('ru/index.html');
  assert.match(ru, /Мы хотели бы использовать Google Analytics, чтобы считать посещения и понимать, какие страницы полезны\. Cookie устанавливаются, только если вы согласитесь\./);
  assert.match(ru, /Разрешить аналитику/);
  assert.match(ru, /Отклонить/);
  assert.match(ru, /Уведомление о конфиденциальности/);
  assert.match(ru, />Настройки аналитики</);
});

test('on /ru/ the link to the English-only privacy notice says so, like every other link from the Russian pages to an English one', opts, () => {
  const link = read('ru/index.html').match(/<a class="dt-consent__link"[^>]*>[\s\S]*?<\/a>/)[0];
  assert.match(link, /href="\/en\/privacy\/#analytics" hreflang="en"/);
  assert.match(link, /\(англ\.\)/);
  assert.doesNotMatch(read('en/index.html').match(/<a class="dt-consent__link"[^>]*>[\s\S]*?<\/a>/)[0], /hreflang|en-only/);
});

test('the privacy notice: section 6 has the anchor, the wording and its own "Analytics choices" button; effective 23 October 2026', opts, () => {
  const html = read('en/privacy/index.html');
  assert.match(html, /<h2 id="analytics">6\. Browser storage, analytics and diagnostics<\/h2>/);
  assert.match(html, /Effective 23 October 2026\./);
  assert.match(html, /Google Analytics, provided by Google Ireland Limited, runs on datatug\.app, datatug\.io and datatug\.ai only if you choose &quot;Accept analytics&quot; in the analytics banner\.|Google Analytics, provided by Google Ireland Limited, runs on datatug\.app, datatug\.io and datatug\.ai only if you choose "Accept analytics" in the analytics banner\./);
  assert.match(html, /<p><button type="button" class="dt-analytics-choices" data-analytics-reopen hidden>Analytics choices<\/button><\/p>/);
  assert.doesNotMatch(html, /are disabled in the DataTug app for launch/);
  assert.equal((html.match(/data-analytics-reopen/g) ?? []).length, 2, 'the footer and section 6');
});

test('the Content-Security-Policy keeps Google analytics sources exact beside the feedback embed', opts, () => {
  const csp = headerBlocks(read('_headers')).get('/*').find((l) => l.startsWith('Content-Security-Policy: '));
  const dir = Object.fromEntries(csp.slice('Content-Security-Policy: '.length).split('; ').map((d) => [d.split(' ')[0], d.split(' ').slice(1)]));
  assert.deepEqual(dir['script-src'], ["'self'", "'unsafe-inline'", 'https://www.googletagmanager.com', 'https://improveit.now']);
  assert.deepEqual(dir['frame-src'], ['https://www.youtube-nocookie.com', 'https://improveit.now']);
  assert.deepEqual(dir['connect-src'], ["'self'", 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com']);
  assert.deepEqual(dir['img-src'], ["'self'", 'data:', 'https://*.google-analytics.com', 'https://www.googletagmanager.com']);
  assert.deepEqual(dir['default-src'], ["'self'"]);
  assert.deepEqual(dir['style-src'], ["'self'", "'unsafe-inline'"]);
  assert.deepEqual(dir['font-src'], ["'self'"]);
  assert.deepEqual(dir['object-src'], ["'none'"]);
});

test('privacy section 6 lists the referrer that section 2 promises, and says its button withdraws for datatug.app only', opts, () => {
  const html = read('en/privacy/index.html');
  const six = html.slice(html.indexOf('<h2 id="analytics">'), html.indexOf('<h2>7.'));
  assert.match(six, /receives the page address without its query or fragment, the address of the page you came from \(origin and path only\), browser and device information/);
  assert.match(six, /The button below withdraws your choice for datatug\.app only; on datatug\.io and datatug\.ai use (&quot;|")Analytics choices(&quot;|") in that site(&#39;|')s footer\./);
});
