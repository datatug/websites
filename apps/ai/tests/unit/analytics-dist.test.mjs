/**
 * Analytics on datatug.ai, read from the build (dist/): Google Analytics 4 behind the consent banner, on the datatug.ai
 * stream (packages/site-kit/src/analytics/sites.mjs). No page's HTML loads or mentions Google; the consent logic is ONE external
 * script that adds gtag.js only after "Accept analytics"; every page carries the banner and the footer control; the
 * Content-Security-Policy opens exactly the Google sources the tag needs.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { MEASUREMENT_IDS } from '@datatug/site-kit/analytics/sites.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const read = (p) => readFileSync(join(dist, p), 'utf8');
const files = (dir = dist) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]));
const pages = () => files().filter((f) => f.endsWith('.html') && f !== '404.html');
/** The site's own pages: the component-example pages (kit/, built only with PREVIEW_ROUTES=1) are not pages of the site and carry no layout. */
const sitePages = () => pages().filter((f) => !f.startsWith('kit/'));
const ID = 'G-377JBQKCEJ';
const KEY = 'datatug.analytics-consent.v1';
const googleHosts = /googletagmanager|google-analytics|analytics\.google|gtag\s*\(|posthog|session[_-]?recording|firebase-analytics|firebase\/analytics/i;
/** What a page LOADS or RUNS, not what it says: inline script code and resource addresses. */
const loadsAnalytics = (html) => {
  const code = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const addresses = [...html.matchAll(/\s(?:src|href|srcset|poster|data)="([^"]*)"/g)].map((m) => m[1]);
  return [...code, ...addresses].some((x) => googleHosts.test(x));
};

test('datatug.ai has its stream: the measurement ID of the DataTug property', () => {
  assert.equal(MEASUREMENT_IDS.ai, ID);
});

test('no page loads or mentions Google in its HTML: the tag is added by the consent script, after consent', opts, () => {
  assert.ok(pages().length >= 8);
  for (const f of pages()) assert.equal(loadsAnalytics(read(f)), false, f);
});

test('the consent logic is one external script, referenced by every page, and the only JavaScript that knows Google', opts, () => {
  const js = files().filter((f) => f.endsWith('.js'));
  const consent = js.filter((f) => read(f).includes(KEY));
  assert.equal(consent.length, 1, 'one consent bundle');
  assert.match(consent[0], /AnalyticsBanner\.astro_astro_type_script_index_0_lang\.[\w-]+\.js$/);
  assert.ok(read(consent[0]).includes('https://www.googletagmanager.com/gtag/js?id='));
  for (const f of js.filter((x) => x !== consent[0])) assert.doesNotMatch(read(f), googleHosts, `${f} must stay analytics-free`);
  for (const f of sitePages()) assert.ok(read(f).includes(`src="/${consent[0]}"`), `${f} references the consent script as a file`);
});

test('every page carries the banner for the datatug.ai stream, hidden until the script shows it, early in the document, and the footer control', opts, () => {
  assert.ok(sitePages().length >= 8);
  for (const f of sitePages()) {
    const html = read(f);
    assert.equal((html.match(/data-analytics-consent/g) ?? []).length, 1, `${f}: one banner`);
    assert.match(html, new RegExp(`<section class="dt-consent" role="region" aria-label="[^"]+" data-analytics-consent data-measurement-id="${ID}" tabindex="-1" hidden>`), f);
    assert.match(html, /<button type="button" class="dt-analytics-choices" data-analytics-reopen hidden>/, `${f}: footer control, hidden until the script unhides it`);
    assert.match(html, /href="https:\/\/datatug\.app\/en\/privacy\/#analytics"/, `${f}: the link to section 6 of the privacy notice`);
    const body = html.slice(html.indexOf('<body'));
    for (const later of ['<header', '<main', '<footer']) assert.ok(body.indexOf(later) === -1 || body.indexOf('data-analytics-consent') < body.indexOf(later), `${f}: the banner precedes ${later}`);
  }
});

test('the banner steps aside for the open mobile menu and the bottom bar rises above it', opts, () => {
  const html = read('index.html');
  assert.match(html, /html\[data-dt-menu-shown\] \.dt-consent \{ visibility: hidden; \}/);
  assert.match(html, /html:has\(#starlight__sidebar:popover-open\) \.dt-consent \{ visibility: hidden; \}/);
  assert.match(html, /html:has\(\.dt-consent:not\(\[hidden\]\)\) \.dt-bar \{ bottom: calc\(var\(--dt-consent-h, 11rem\) \+ 16px \+ 16px\); \}/);
});

test('the banner speaks English on / and Russian on /ru/, and the link to the English-only notice says so on /ru/', opts, () => {
  const en = read('index.html');
  assert.match(en, /Accept analytics/);
  assert.match(en, />Analytics choices</);
  const ru = read('ru/index.html');
  assert.match(ru, /Мы хотели бы использовать Google Analytics, чтобы считать посещения и понимать, какие страницы полезны\./);
  assert.match(ru, /Разрешить аналитику/);
  assert.match(ru, />Настройки аналитики</);
  assert.match(ru, /<a class="dt-consent__link" href="https:\/\/datatug\.app\/en\/privacy\/#analytics" hreflang="en">Уведомление о конфиденциальности\u00a0\(на английском\)<\/a>/);
});

test('the Content-Security-Policy keeps Google sources exact beside the feedback embed', opts, () => {
  const h = read('_headers');
  const csp = h.split('\n').find((l) => l.trim().startsWith('Content-Security-Policy: ')).trim();
  const dir = Object.fromEntries(csp.slice('Content-Security-Policy: '.length).split('; ').map((d) => [d.split(' ')[0], d.split(' ').slice(1)]));
  assert.deepEqual(dir['script-src'], ["'self'", "'unsafe-inline'", 'https://www.googletagmanager.com', 'https://improveit.now']);
  assert.deepEqual(dir['frame-src'], ['https://www.youtube-nocookie.com', 'https://improveit.now']);
  assert.deepEqual(dir['connect-src'], ["'self'", 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com']);
  assert.deepEqual(dir['img-src'], ["'self'", 'data:', 'https://*.google-analytics.com', 'https://www.googletagmanager.com']);
  assert.deepEqual(dir['default-src'], ["'self'"]);
  assert.deepEqual(dir['style-src'], ["'self'", "'unsafe-inline'"]);
  assert.deepEqual(dir['font-src'], ["'self'", 'data:']);
});
