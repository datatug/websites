/**
 * datatug.ai has no Google Analytics stream yet (packages/site-kit/src/analytics/sites.mjs: `ai: null`), so its build carries
 * no banner, no tag, no consent script and no Content-Security-Policy opening for Google. Adding the stream's ID there is the
 * one edit that turns it on; this test then has to change with it. Read from the build (dist/).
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
const files = (dir = dist) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [relative(dist, join(dir, e.name)).split('\\').join('/')]));
const analytics = /googletagmanager|google-analytics|analytics\.google|gtag\s*\(|posthog|session[_-]?recording|firebase-analytics|firebase\/analytics|analytics-consent|data-analytics|dt-consent/i;

test('datatug.ai has no measurement ID yet', () => {
  assert.equal(MEASUREMENT_IDS.ai, null);
});

test('with no stream there is no banner, no tag, no consent script and no analytics control anywhere in the build', opts, () => {
  const all = files().filter((f) => /\.(html|js|css|xml|txt)$/.test(f));
  assert.ok(all.length > 8);
  for (const f of all) assert.doesNotMatch(readFileSync(join(dist, f), 'utf8'), analytics, f);
  assert.ok(!files().some((f) => /AnalyticsBanner/.test(f)));
});

test('the Content-Security-Policy is unchanged: no Google source in it', opts, () => {
  const h = readFileSync(join(dist, '_headers'), 'utf8');
  assert.doesNotMatch(h, /google|googletagmanager/i);
  assert.match(h, /Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; /);
});
