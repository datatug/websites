/**
 * The pricing page (spec/features/website/pricing): the plan data, the arithmetic of the Founding price and of the pay
 * buttons, and the page a production build publishes. The data tests need no build; the page tests read dist/ (built
 * by `pnpm build` first; in CI the build always runs before the tests, so a missing dist/ fails there and skips here).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PRICING } from '../src/data/pricing.mjs';
import { foundingCents, formatEuro, listCents, payUrl, planById } from '../src/lib/pricing.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const pagePath = join(root, 'dist', 'pricing', 'index.html');
const built = existsSync(join(root, 'dist', 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = () => readFileSync(pagePath, 'utf8');
/** One plan's card (cards do not nest). */
const card = (html, id) => html.match(new RegExp(`<article class="plan[^"]*" data-plan="${id}"[\\s\\S]*?</article>`))?.[0] ?? assert.fail(`no card for ${id}`);
/** The visible text of the page's main content: markup and scripts removed, entities decoded for the ones the page uses. */
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');

const IDS = ['free', 'pro', 'team', 'business', 'company', 'enterprise'];
const PAID = ['pro', 'team', 'business', 'company'];

test('the plans are Free, Pro, Team, Business, Company and Enterprise, in that order, with the policy\'s prices', () => {
  assert.deepEqual(PRICING.plans.map((p) => p.id), IDS);
  assert.deepEqual(PRICING.plans.map((p) => p.monthly), [0, 19, 99, 199, 399, null]);
  // yearly is ten monthly payments, "2 months free": derived, so a price is changed in one place
  assert.equal(PRICING.yearlyMonthsBilled, 10);
  assert.deepEqual(PRICING.plans.map((p) => listCents(p, 'yearly')), [0, 19000, 99000, 199000, 399000, null]);
  for (const p of PRICING.plans) for (const field of ['name', 'forWho', 'people', 'ai']) assert.ok(p[field], `${p.id} has ${field}`);
  for (const p of PRICING.plans) assert.ok(p.works.length > 0 && p.coming.length > 0, `${p.id} says what works today and what is coming`);
});

test('the Founding price is the list price less the percentage, computed from the data, for the covered plans only', () => {
  assert.equal(PRICING.founding.percentOff, 50);
  assert.equal(PRICING.founding.places, 50);
  assert.deepEqual(PRICING.founding.planIds, PAID);
  const expected = { pro: [950, 9500], team: [4950, 49500], business: [9950, 99500], company: [19950, 199500] };
  for (const id of PAID) {
    const p = planById(id);
    assert.equal(foundingCents(p, 'monthly'), expected[id][0], `${id} monthly`);
    assert.equal(foundingCents(p, 'yearly'), expected[id][1], `${id} yearly`);
  }
  for (const id of ['free', 'enterprise']) assert.equal(foundingCents(planById(id), 'monthly'), null, `${id} has no Founding price`);
  // it follows the setting: another percentage, and the single switch that turns the offer off
  const pro = planById('pro');
  assert.equal(foundingCents(pro, 'monthly', { ...PRICING.founding, percentOff: 30 }), 1330);
  assert.equal(foundingCents(pro, 'monthly', { ...PRICING.founding, open: false }), null);
});

test('prices are written for people: whole euros without cents, the rest with two decimals, thousands separated', () => {
  assert.equal(formatEuro(1900), '€19');
  assert.equal(formatEuro(950), '€9.50');
  assert.equal(formatEuro(199000), '€1,990');
  assert.equal(formatEuro(199500), '€1,995');
  assert.equal(formatEuro(0), '€0');
});

test('no payment link is set in the repository, so no pay button has an address; a link is used only when it is an https address', () => {
  for (const id of PAID) for (const period of ['monthly', 'yearly']) assert.equal(payUrl(id, period), null, `${id} ${period}`);
  assert.equal(PRICING.enterpriseContact, '');
  const links = { pro: { monthly: 'https://buy.stripe.com/test_abc', yearly: 'http://insecure.example/x', team: undefined } };
  const withLinks = { ...PRICING, payLinks: links };
  // the Founding promotion code travels in the link while the offer is open, for the plans it covers
  assert.equal(payUrl('pro', 'monthly', withLinks), 'https://buy.stripe.com/test_abc?prefilled_promo_code=FOUNDING50');
  assert.equal(payUrl('pro', 'monthly', { ...withLinks, founding: { ...PRICING.founding, open: false } }), 'https://buy.stripe.com/test_abc');
  assert.equal(payUrl('pro', 'yearly', withLinks), null, 'http is refused');
  assert.equal(payUrl('team', 'monthly', withLinks), null);
  // an existing query is kept
  assert.equal(payUrl('pro', 'monthly', { ...withLinks, payLinks: { pro: { monthly: 'https://buy.stripe.com/x?locked_prefilled_email=a%40b.c' } } }), 'https://buy.stripe.com/x?locked_prefilled_email=a%40b.c&prefilled_promo_code=FOUNDING50');
});

test('the data file holds no key, secret or account id', () => {
  const raw = readFileSync(join(root, 'src', 'data', 'pricing.mjs'), 'utf8');
  assert.doesNotMatch(raw, /\b(?:sk|pk|rk)_(?:live|test)_|whsec_|\bacct_[A-Za-z0-9]/);
});

test('the data uses no word that promises unlimited AI', () => {
  assert.doesNotMatch(JSON.stringify(PRICING), /unlimited/i);
});

test('/pricing: every plan is on the page with its monthly and yearly list price', opts, () => {
  const html = page();
  for (const p of PRICING.plans) {
    const c = card(html, p.id);
    assert.match(c, new RegExp(`<h3 id="plan-${p.id}">${p.name}</h3>`), `${p.id} name`);
    if (p.monthly === null) continue;
    for (const period of ['monthly', 'yearly']) {
      const cents = listCents(p, period);
      assert.match(c, new RegExp(`data-price="list" data-period="${period}" data-cents="${cents}"`), `${p.id} ${period} list price`);
      assert.ok(text(html).includes(formatEuro(cents)), `${formatEuro(cents)} is shown`);
    }
  }
  assert.match(html, /2 months free/);
});

test('/pricing: the Founding price of each covered plan and period is computed from the data and shown beside the list price', opts, () => {
  const html = page();
  for (const id of PAID) {
    for (const period of ['monthly', 'yearly']) {
      const cents = foundingCents(planById(id), period);
      assert.match(card(html, id), new RegExp(`data-price="founding" data-period="${period}" data-cents="${cents}"`), `${id} ${period} Founding price`);
    }
  }
  for (const id of ['free', 'enterprise']) assert.doesNotMatch(card(html, id), /data-price="founding"/, `${id} has no Founding price`);
  assert.equal((html.match(/data-price="founding"/g) ?? []).length, PAID.length * 2, 'only the four paid plans have a Founding price, in two periods each');
  const t = text(html);
  assert.match(t, /Founding Customer/);
  assert.match(t, /50% off, for as long as you stay/);
  assert.match(t, /first 50 paying accounts/i);
  assert.match(t, /Founding Customers get the first invitations to give/);
});

test('/pricing: while a plan has no payment link its button is the "Available at launch" label and goes nowhere', opts, () => {
  const html = page();
  const buttons = [...html.matchAll(/<(?:a|button)\b[^>]*data-pay="([a-z]+)"[^>]*>/g)];
  assert.equal(buttons.length, PAID.length * 2 + 1, 'four paid plans in two periods, and Enterprise');
  for (const [tag, state] of buttons) {
    assert.equal(state, 'unavailable', tag);
    assert.match(tag, /^<button\b/, 'a button, not a link');
    assert.match(tag, /\bdisabled\b/);
    assert.doesNotMatch(tag, /href=/);
  }
  assert.doesNotMatch(html, /buy\.stripe\.com|checkout\.stripe\.com|prefilled_promo_code/, 'no payment address anywhere on the page');
  assert.match(text(html), /Available at launch/);
});

test('/pricing: the page makes no unlimited promise and no longer carries the old ones', opts, () => {
  const t = text(page());
  assert.doesNotMatch(t, /unlimited/i);
  assert.doesNotMatch(t, /No paid tier|rug-pull|free for personal use/i);
  assert.match(t, /CLI is free and open source/);
  assert.match(t, /bring your own key/i);
  assert.match(t, /10% to 50% off, forever/);
});

test('/pricing: the switch is two radio buttons, the page has a title and a description for search, and it is indexable', opts, () => {
  const html = page();
  assert.match(html, /<input[^>]*type="radio"[^>]*name="billing"[^>]*id="billing-monthly"[^>]*checked/);
  assert.match(html, /<input[^>]*type="radio"[^>]*name="billing"[^>]*id="billing-yearly"/);
  assert.match(html, /<title>Pricing — DataTug<\/title>/);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
  assert.ok(description.length > 60 && description.length < 200, `description is ${description.length} characters`);
  assert.doesNotMatch(html, /<meta name="robots"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, 'one h1');
});
