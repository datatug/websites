import assert from 'node:assert/strict';
import test from 'node:test';
import { checkoutChoice } from '@datatug/site-kit/pricing/checkout-config.mjs';
import { checkoutHandoff, deployedProCheckoutUrl, proCheckoutUrl } from '@datatug/site-kit/pricing/checkout-handoff.mjs';

test('Pro periods and explicit TEST selection hand off to the app', () => {
  assert.equal(proCheckoutUrl('monthly'), 'https://datatug.app/subscribe?plan=pro&period=monthly');
  assert.equal(proCheckoutUrl('yearly', true), 'https://datatug.app/subscribe?plan=pro&period=yearly&checkout=test');
  for (const bad of ['?plan=business&period=monthly', '?plan=pro&period=monthly&checkout=live', '?plan=pro&period=monthly&period=yearly', '?plan=pro&period=monthly&account=x']) assert.equal(checkoutHandoff(bad), null);
});

test('the production Pro link is closed by default and opens only for the exact deployment arm', () => {
  for (const env of [undefined, {}, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '0' }, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: 'true' }]) {
    assert.equal(deployedProCheckoutUrl(env, 'monthly'), null);
    assert.equal(deployedProCheckoutUrl(env, 'yearly'), null);
  }

  const armed = { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '1' };
  assert.equal(deployedProCheckoutUrl(armed, 'monthly'), 'https://datatug.app/subscribe?plan=pro&period=monthly');
  assert.equal(deployedProCheckoutUrl(armed, 'yearly'), 'https://datatug.app/subscribe?plan=pro&period=yearly');
  assert.equal(deployedProCheckoutUrl(armed, 'business'), null);
});

test('the explicit TEST selector stays separate from the closed production arm', () => {
  assert.equal(deployedProCheckoutUrl({}, 'monthly'), null);
  assert.equal(proCheckoutUrl('monthly', true), 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test');
  assert.equal(checkoutChoice('?checkout=test')?.test, true);
  assert.equal(checkoutChoice('?checkout=live'), null);
});

test('old paid returns preserve only validated session and mode', () => {
  const query = '?mode=test&session_id=cs_test_paid&token=private&client_secret=private&origin=https://evil.invalid';
  assert.equal(checkoutHandoff(query, true), 'https://datatug.app/pricing/return?mode=test&session_id=cs_test_paid');
  assert.equal(checkoutHandoff('?mode=live&session_id=cs_live_paid', true), 'https://datatug.app/pricing/return?mode=live&session_id=cs_live_paid');
  for (const bad of ['?mode=test&session_id=cs_live_paid', '?mode=test&mode=live&session_id=cs_test_paid', '?mode=test&session_id=cs_test_paid&session_id=cs_test_other']) assert.equal(checkoutHandoff(bad, true), null);
});

test('selection never forwards bearer, client secret, origin or fragment', () => {
  assert.equal(checkoutHandoff('?plan=pro&period=monthly&checkout=test&token=private&client_secret=private&origin=https://evil.invalid'), 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test');
});
