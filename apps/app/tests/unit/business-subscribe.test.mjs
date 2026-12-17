import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { businessCheckoutUrl, deployedBusinessCheckoutUrl } from '@datatug/site-kit/pricing/checkout-handoff.mjs';

const URLS = {
  monthly: 'https://datatug.app/business/checkout?planID=datatug-business-usage-monthly',
  yearly: 'https://datatug.app/business/checkout?planID=datatug-business-usage-annual',
};
test('Business links use exact app catalogue IDs, with no identity, price or discount parameters', () => {
  for (const [period, url] of Object.entries(URLS)) {
    assert.equal(businessCheckoutUrl(period), url);
    assert.equal(businessCheckoutUrl(period, true), `${url}&checkout=test`);
    assert.equal(businessCheckoutUrl(period, false, 'http://localhost:4200/'), url.replace('https://datatug.app', 'http://localhost:4200'));
  }
  for (const period of ['annual', 'weekly', '', undefined, 'monthly&checkout=test', 'yearly?token=private', '__proto__', ['monthly'], { toString: () => 'monthly' }]) assert.equal(businessCheckoutUrl(period), null);
});
test('Business requires its own exact deployment arm; Pro arm cannot enable it', () => {
  for (const value of [undefined, '', '0', 'true', ' 1', 1, true]) {
    for (const period of Object.keys(URLS)) assert.equal(deployedBusinessCheckoutUrl({ PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED: value, PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '1' }, period), null);
  }
  for (const [period, url] of Object.entries(URLS)) assert.equal(deployedBusinessCheckoutUrl({ PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED: '1' }, period), url);
});
const page = fileURLToPath(new URL('../../dist/en/pricing/index.html', import.meta.url));
test('built Business controls and availability copy agree with its arm; TEST destination is pinned for each armed link', { skip: existsSync(page) ? false : 'build first' }, () => {
  const html = readFileSync(page, 'utf8');
  // Business is forced Coming soon at launch in PricingView.astro (BUSINESS_COMING_SOON = true): https://github.com/datatug/websites/issues/289
  const armed = false;
  const controls = [...html.matchAll(/<(a|button)\b([^>]*data-subscribe="[a-z]+"[^>]*)>/g)].filter((m) => m[2].includes('data-plan="business"'));
  assert.equal(controls.length, 2);
  for (const [tag, kind, attrs] of controls) {
    const period = attrs.match(/data-period="([^"]+)"/)[1];
    if (armed) {
      assert.equal(kind, 'a');
      assert.ok(attrs.includes(`href="${URLS[period]}"`));
      assert.ok(attrs.includes(`data-test-checkout-url="${URLS[period]}&amp;checkout=test"`));
    } else {
      assert.equal(kind, 'button');
      assert.match(tag, /\bdisabled\b/);
      assert.doesNotMatch(attrs, /\bhref=/);
    }
  }
  assert.equal(html.includes('The Business purchase and usage-billing journey is not available yet.'), !armed);
  assert.equal(html.includes('Business billing is not yet available.'), !armed);
});
