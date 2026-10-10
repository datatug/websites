/**
 * The Subscribe button of the pricing page: the address it opens, character for character, is what datatug.io's page opened before the page moved here (live Pro
 * checkout is switched on: real people pay through this page). The expected values below are NOT computed by the code under test. They were taken from origin/main
 * (7a07eb58) as it was before the move: its modules (`apps/io/src/lib/checkout-handoff.mjs`) and its built pages (`apps/io/dist/pricing/index.html`, built with and without
 * PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED=1) were read, and the page script's TEST rail was run in a browser against that build. A change of any of these strings is a change of
 * what a buyer is sent to, and is made on purpose or not at all.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { checkoutChoice, selection } from '@datatug/site-kit/pricing/checkout-config.mjs';
import { checkoutHandoff, deployedProCheckoutUrl, proCheckoutUrl } from '@datatug/site-kit/pricing/checkout-handoff.mjs';

/** What today's flow ends on (origin/main 7a07eb58). */
const TODAY = {
  armed: {
    monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly',
    yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly',
  },
  test: {
    monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test',
    yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly&checkout=test',
  },
  // the hand-off pages of datatug.io, which stay as they are (their tests are apps/io/test/checkout.test.mjs)
  returning: 'https://datatug.app/pricing/return?mode=test&session_id=cs_test_paid',
};

const root = fileURLToPath(new URL('../..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'en', 'pricing', 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const decode = (s) => s.replace(/&amp;/g, '&');

test('the Subscribe address per period, armed (the exact value 1), is today\'s, character for character; every other value of the variable gives no address', () => {
  const armed = { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '1' };
  for (const period of ['monthly', 'yearly']) assert.equal(deployedProCheckoutUrl(armed, period), TODAY.armed[period], period);
  for (const env of [undefined, {}, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '0' }, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: 'true' }, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '' }, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: ' 1' }, { PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: 1 }]) {
    for (const period of ['monthly', 'yearly']) assert.equal(deployedProCheckoutUrl(env, period), null, `${JSON.stringify(env)} ${period}`);
  }
  // only Pro's two periods have an address
  for (const period of ['business', 'weekly', '', undefined, 'monthly&checkout=test', 'monthly#x']) assert.equal(deployedProCheckoutUrl(armed, period), null, String(period));
});

test('the TEST rail (checkout=test) adds exactly &checkout=test and nothing else, per period', () => {
  for (const period of ['monthly', 'yearly']) assert.equal(proCheckoutUrl(period, true), TODAY.test[period], period);
  assert.equal(proCheckoutUrl('monthly'), TODAY.armed.monthly);
  assert.equal(proCheckoutUrl('business', true), null);
  // the page script reads the address bar through checkoutChoice: only the exact selector `test`, once
  assert.equal(checkoutChoice('?checkout=test')?.test, true);
  assert.equal(checkoutChoice('')?.test, false);
  assert.equal(checkoutChoice('?period=yearly')?.test, false);
  for (const bad of ['?checkout=live', '?checkout=TEST', '?checkout=', '?checkout=test&checkout=test', '?checkout=test&mode=live']) assert.equal(checkoutChoice(bad), null, bad);
});

test('the closed list of parameters and hosts: the address never carries anything but plan, period and (TEST) checkout, and always the app\'s own origin; the hand-off keeps its allowlist', () => {
  // parameters that are dropped; `account` and `coupon` are not dropped, they make the whole selection invalid (below)
  const noise = '&token=private&client_secret=private&origin=https://evil.invalid&promo_code=p&redirect=https://evil.invalid';
  assert.equal(checkoutHandoff(`?plan=pro&period=monthly&checkout=test${noise}`), TODAY.test.monthly);
  assert.equal(checkoutHandoff(`?plan=pro&period=yearly${noise}`), TODAY.armed.yearly);
  for (const bad of ['?plan=business&period=monthly', '?plan=pro&period=weekly', '?plan=pro', '?period=monthly', '?plan=pro&plan=pro&period=monthly', '?plan=pro&period=monthly&period=yearly', '?plan=pro&period=monthly&checkout=live', '?plan=pro&period=monthly&account=x', '?plan=pro&period=monthly&coupon=c']) assert.equal(checkoutHandoff(bad), null, bad);
  assert.deepEqual(selection('?plan=pro&period=yearly'), { period: 'yearly', plan: 'datatug-pro-annual' });
  assert.deepEqual(selection('?plan=pro&period=monthly'), { period: 'monthly', plan: 'datatug-pro-monthly' });
  // the paid return (datatug.io\'s hand-off page): unchanged
  assert.equal(checkoutHandoff('?mode=test&session_id=cs_test_paid&token=x&origin=https://evil.invalid', true), TODAY.returning);
  assert.equal(checkoutHandoff('?mode=test&session_id=cs_live_paid', true), null);
});

test('a build that overrides the app\'s origin (local development) leads to its own app, with the same path and the same parameters; the default is the production origin', () => {
  assert.equal(proCheckoutUrl('yearly', true, 'http://localhost:4200'), 'http://localhost:4200/subscribe?plan=pro&period=yearly&checkout=test');
  assert.equal(proCheckoutUrl('monthly', false, 'http://localhost:4200/'), 'http://localhost:4200/subscribe?plan=pro&period=monthly');
  assert.equal(deployedProCheckoutUrl({ PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: '1' }, 'monthly', 'http://localhost:4200'), 'http://localhost:4200/subscribe?plan=pro&period=monthly');
  assert.equal(deployedProCheckoutUrl({}, 'monthly', 'http://localhost:4200'), null, 'the arm is still required');
  assert.equal(proCheckoutUrl('monthly', false, undefined), TODAY.armed.monthly);
});

/** The Pro controls of the built page, by period. */
function proControls() {
  const html = readFileSync(join(dist, 'en', 'pricing', 'index.html'), 'utf8');
  const controls = {};
  for (const m of html.matchAll(/<(a|button)\b([^>]*data-subscribe="[a-z]+"[^>]*)>/g)) {
    if (m[2].match(/data-plan="([^"]+)"/)?.[1] !== 'pro') continue;
    controls[m[2].match(/data-period="([^"]+)"/)[1]] = { tag: m[1], kind: m[2].match(/data-subscribe="([^"]+)"/)[1], href: m[2].match(/\shref="([^"]*)"/)?.[1], disabled: /\sdisabled\b/.test(m[2]) };
  }
  return controls;
}

test('the built page: Pro\'s Subscribe is today\'s address when the build is armed and a disabled button when it is not; never anything else', opts, () => {
  const controls = proControls();
  assert.deepEqual(Object.keys(controls).sort(), ['monthly', 'yearly']);
  const armed = controls.monthly.tag === 'a';
  for (const period of ['monthly', 'yearly']) {
    const c = controls[period];
    if (armed) {
      assert.equal(c.kind, 'available');
      assert.equal(decode(c.href), TODAY.armed[period], `${period}: the address of the armed build`);
    } else {
      assert.deepEqual({ tag: c.tag, kind: c.kind, disabled: c.disabled, href: c.href }, { tag: 'button', kind: 'unavailable', disabled: true, href: undefined }, `${period}: closed`);
    }
  }
  // the build says which it is, and the CI environment agrees when it names the variable
  if ('PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED' in process.env && process.env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED !== '') assert.equal(armed, process.env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED === '1');
});

test('the page script keeps the TEST rail working at the new address: it runs on /en/pricing/ (the old /pricing/ test would silently skip it), builds today\'s TEST address from the kit, and rewrites the pricing links of this page', opts, () => {
  const dir = join(dist, 'static', '_astro');
  const script = readdirSync(dir).filter((f) => /^PricingView.*\.js$/.test(f)).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  assert.ok(script.length > 1000, 'the page script was not found');
  assert.ok(script.includes('/en/pricing/'), 'the path the script runs on');
  assert.ok(script.includes('checkout=test'));
  assert.ok(script.includes('/subscribe'), 'the address rule is the kit\'s, bundled');
  assert.doesNotMatch(script, /["'`]\/pricing\/?["'`]/, 'no reference to the old path of the page');
  assert.ok(script.includes('data-checkout-mode-badge'));
});
