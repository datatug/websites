import assert from 'node:assert/strict';
import test from 'node:test';
import { OPEN, landingPricing } from './landing-fixture.mjs';
import { PRICING_URL, checkoutControls, expectedState, pricingPageProblem } from '@datatug/site-kit/pricing/landing-page.mjs';

const ok = (body) => ({ status: 200, type: 'text/html; charset=utf-8', body });

test('the expected state is the repository variable read exactly: 1 is open, 0 is closed, anything else is no answer', () => {
  assert.equal(expectedState('1'), 'open');
  assert.equal(expectedState('0'), 'closed');
  for (const bad of [undefined, '', 'true', 'false', ' 1', '1 ', '01', 'yes', '2']) assert.throws(() => expectedState(bad), /exactly 0 or 1/, String(bad));
});

test('the gate\'s page is the landing\'s address', () => {
  assert.equal(PRICING_URL, 'https://datatug.app/en/pricing/');
});

test('the landing\'s pricing page passes in the state it was built with, and only in that one', () => {
  assert.equal(pricingPageProblem(ok(landingPricing({ pro: 'open' })), 'open'), '');
  assert.equal(pricingPageProblem(ok(landingPricing({ pro: 'closed' })), 'closed'), '');
  assert.match(pricingPageProblem(ok(landingPricing({ pro: 'closed' })), 'open'), /Pro monthly is unavailable, expected a link to https:\/\/datatug\.app\/subscribe\?plan=pro&period=monthly/);
  assert.match(pricingPageProblem(ok(landingPricing({ pro: 'open' })), 'closed'), /Pro monthly is open .* expected closed/);
  // without a state, only the page is checked
  assert.equal(pricingPageProblem(ok(landingPricing({ pro: 'open' }))), '');
  assert.equal(pricingPageProblem(ok(landingPricing({ pro: 'closed' }))), '');
});

test('scripts and comments are not controls', () => {
  assert.deepEqual(checkoutControls(landingPricing({ pro: 'closed' })).filter((c) => c.availability === 'available'), []);
  assert.equal(checkoutControls(landingPricing({ pro: 'open' })).filter((c) => c.availability === 'available').length, 2);
});

test('the address Pro opens must be the exact one: a different path, parameter, host or period is not accepted', () => {
  const wrong = {
    'another host': 'https://evil.invalid/subscribe?plan=pro&period=monthly',
    'the old datatug.io hand-off': 'https://datatug.io/subscribe/?plan=pro&period=monthly',
    'an extra parameter': 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test',
    'the other period': OPEN.yearly,
    'another plan': 'https://datatug.app/subscribe?plan=business&period=monthly',
    'a different path': 'https://datatug.app/checkout?plan=pro&period=monthly',
  };
  for (const [what, href] of Object.entries(wrong)) {
    assert.match(pricingPageProblem(ok(landingPricing({ pro: 'open', hrefs: { monthly: href, yearly: OPEN.yearly } })), 'open'), /Pro monthly is a a to/, what);
  }
});

test('a page that is not the landing\'s pricing page is rejected, with the reason', () => {
  const page = landingPricing({ pro: 'open' });
  const cases = {
    'a 404': [{ status: 404, type: 'text/html', body: page }, /status 404/],
    'a redirect': [{ status: 302, type: 'text/html', body: '' }, /status 302/],
    'a server error': [{ status: 522, type: 'text/html', body: '' }, /status 522/],
    'not HTML': [{ status: 200, type: 'application/json', body: page }, /not HTML/],
    'no content type': [{ status: 200, body: page }, /\(none\), not HTML/],
    'the app\'s page (200 on every path the app does not know)': [ok('<!doctype html><html lang="en"><head><title>DataTug</title></head><body><sneat-datatug-root></sneat-datatug-root></body></html>'), /the app's page.*not deployed/],
    'the app\'s page even with the title': [ok(page.replace('<body>', '<body><sneat-datatug-root>')), /the app's page/],
    'another page of the landing': [ok(landingPricing({ title: 'Terms — DataTug' })), /without the title/],
    'a page with no controls': [ok('<html lang="en"><head><title>Pricing — DataTug</title></head><body></body></html>'), /0 pro monthly checkout controls/],
    'an empty body': [ok(''), /without the title/],
  };
  for (const [what, [response, reason]] of Object.entries(cases)) assert.match(pricingPageProblem(response, 'open'), reason, what);
});

test('a page with a missing or doubled control is rejected: exactly one Pro and one Business control per period', () => {
  const page = landingPricing({ pro: 'open' });
  const first = page.match(/<a class="btn btn-primary"[^>]*>[^<]*<\/a>/)[0];
  assert.match(pricingPageProblem(ok(page.replace(first, '')), 'open'), /0 pro monthly/);
  assert.match(pricingPageProblem(ok(page.replace(first, first + first)), 'open'), /2 pro monthly/);
  assert.match(pricingPageProblem(ok(page.replace(/<button[^>]*data-plan="business" data-period="yearly"[^>]*>[^<]*<\/button>/, '')), 'open'), /0 business yearly/);
});

test('closed means no link at all: an address on a disabled-looking control, or an enabled button, is open', () => {
  const page = landingPricing({ pro: 'closed' });
  assert.match(pricingPageProblem(ok(page.replace(/disabled aria-label="Pro, monthly/, 'aria-label="Pro, monthly')), 'closed'), /Pro monthly is open/);
  assert.match(pricingPageProblem(ok(page.replace('data-subscribe="unavailable" data-plan="pro" data-period="yearly"', 'data-subscribe="available" data-plan="pro" data-period="yearly"')), 'closed'), /Pro yearly is open/);
});
