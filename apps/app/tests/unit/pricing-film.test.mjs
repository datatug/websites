/**
 * The pricing film band (spec/features/website/pricing, "Pricing film"): the film record and the annotation the built page shows.
 * The record test needs no build; the page tests read dist/ (see pricing.test.mjs for why a missing build skips here and fails in CI).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { formatMoney } from '@datatug/site-kit/pricing/lib.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const built = existsSync(join(root, 'dist', 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const videos = readFileSync(join(root, 'src', 'data', 'videos.ts'), 'utf8');
const record = (name) => videos.slice(videos.indexOf(`export const ${name}: Video = {`)).split('\n};')[0];

test('both cuts of the pricing film carry a real YouTube id and a poster that exists', () => {
  for (const name of ['PRICING_FILM_EN', 'PRICING_FILM_RU']) {
    const r = record(name);
    const id = r.match(/id: '([^']+)'/)[1];
    assert.match(id, /^[A-Za-z0-9_-]{11}$/, `${name}: the id is "${id}": upload the approved cut and record its YouTube id`);
    const poster = r.match(/poster: '([^']+)'/)[1];
    assert.ok(existsSync(join(root, 'public', poster)), `${name}: ${poster} is missing`);
  }
});

test('the pricing page shows the film beside the active-user annotation, with amounts from the data', opts, () => {
  const page = readFileSync(join(root, 'dist', 'en', 'pricing', 'index.html'), 'utf8');
  const from = page.indexOf('id="active-users-film"');
  const band = page.slice(from, page.indexOf('</section>', from));
  assert.ok(page.includes('id="active-users-film"'), 'the film band is on the page');
  assert.match(band, /Pay for active users, not seats/);
  assert.match(band, /data-youtube-id=/);
  const { includedMau, additionalMonthly } = PRICING.businessUsage;
  const base = PRICING.plans.find((p) => p.id === 'business').monthly;
  const m = (n) => formatMoney(n * 100, PRICING.currency);
  assert.ok(band.includes(`${m(base)} includes ${includedMau} active users`), 'the base and the included users');
  assert.ok(band.includes(`each extra one adds ${m(additionalMonthly)}`), 'the extra rate');
  assert.ok(band.includes(`so the month costs ${m(base + (14 - includedMau) * additionalMonthly)}`), 'the worked month: 14 active');
  // the band sits between the plans and "Limits and licence"
  assert.ok(page.indexOf('data-pricing') < page.indexOf('id="active-users-film"') && page.indexOf('id="active-users-film"') < page.indexOf('Limits and licence'));
});
