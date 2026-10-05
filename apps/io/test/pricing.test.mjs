/**
 * The pricing page (spec/features/website/pricing): the plan data, the arithmetic of the Founding price and of the pay
 * buttons, and the page a production build publishes. The data tests need no build; the page tests read dist/ (built
 * by `pnpm build` first; in CI the build always runs before the tests, so a missing dist/ fails there and skips here).
 * The states the real data does not have before launch (links set, Founding closed) are in pricing-states.test.mjs.
 *
 * The page tests FOLLOW THE DATA: a button is checked against what payUrl() says for it, so pasting a payment link into
 * src/data/pricing.mjs needs no test change. Only the one tripwire test below fails on launch day, on purpose, and is deleted then.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PRICING } from '../src/data/pricing.mjs';
import { contactUrl, foundingCents, formatEuro, joinNames, listCents, monthsFree, payUrl, planById, pricingDescription, supportUrl } from '../src/lib/pricing.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const pagePath = join(root, 'dist', 'pricing', 'index.html');
const built = existsSync(join(root, 'dist', 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = () => readFileSync(pagePath, 'utf8');
/** One plan's card (cards do not nest). */
const card = (html, id) => html.match(new RegExp(`<article class="plan[^"]*" data-plan="${id}"[\\s\\S]*?</article>`))?.[0] ?? assert.fail(`no card for ${id}`);
const decode = (s) => s.replace(/&amp;|&#38;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
/** The visible text of the page's main content: markup and scripts removed, entities decoded. */
const text = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ');
/** The text of one price element of a card, exactly: kind is "list" or "founding". */
const priceText = (c, kind, period) => {
  const m = c.match(new RegExp(`<strong data-price="${kind}" data-period="${period}" data-cents="(\\d+)">([^<]*)</strong>`));
  return m ? { cents: Number(m[1]), shown: m[2] } : null;
};
/** Every pay button or link of a card: [tag, tagName]. */
const payTags = (c) => [...c.matchAll(/<(a|button)\b[^>]*data-pay="[a-z]+"[^>]*>/g)].map((m) => ({ tag: m[0], name: m[1] }));
const href = (tag) => {
  const m = tag.match(/\shref="([^"]*)"/);
  return m ? decode(m[1]) : null;
};

const IDS = ['free', 'pro', 'team', 'business', 'company', 'enterprise'];
const PAID = ['pro', 'team', 'business', 'company'];
const PERIODS = ['monthly', 'yearly'];

test('the plans are Free, Pro, Team, Business, Company and Enterprise, in that order, with the policy\'s prices', () => {
  assert.deepEqual(PRICING.plans.map((p) => p.id), IDS);
  assert.deepEqual(PRICING.plans.map((p) => p.monthly), [0, 19, 99, 199, 399, null]);
  // yearly is ten monthly payments, "2 months free": derived, so a price is changed in one place
  assert.equal(PRICING.yearlyMonthsBilled, 10);
  assert.equal(monthsFree(), 2);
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

test('a pay link is used only when it is an https address on the payment provider\'s host: the Founding code travels in it while the offer is open', () => {
  assert.deepEqual(PRICING.payHosts, ['buy.stripe.com']);
  const links = {
    pro: { monthly: 'https://buy.stripe.com/test_abc', yearly: 'http://buy.stripe.com/x' },
    team: { monthly: 'https://example.com/pay', yearly: 'https://buy.stripe.com.evil.example/x' },
    business: { monthly: 'https://user:pass@buy.stripe.com/x', yearly: 'https://buy.stripe.com:8443/x' },
    company: { monthly: 'not an address', yearly: undefined },
  };
  const withLinks = { ...PRICING, payLinks: links };
  // the Founding promotion code travels in the link while the offer is open, for the plans it covers
  assert.equal(payUrl('pro', 'monthly', withLinks), 'https://buy.stripe.com/test_abc?prefilled_promo_code=FOUNDING50');
  assert.equal(payUrl('pro', 'monthly', { ...withLinks, founding: { ...PRICING.founding, open: false } }), 'https://buy.stripe.com/test_abc');
  assert.equal(payUrl('pro', 'yearly', withLinks), null, 'http is refused');
  assert.equal(payUrl('team', 'monthly', withLinks), null, 'another host is refused');
  assert.equal(payUrl('team', 'yearly', withLinks), null, 'a look-alike host is refused');
  assert.equal(payUrl('business', 'monthly', withLinks), null, 'an address with a login is refused');
  assert.equal(payUrl('business', 'yearly', withLinks), null, 'an address with a port is refused');
  assert.equal(payUrl('company', 'monthly', withLinks), null, 'not an address is refused');
  assert.equal(payUrl('company', 'yearly', withLinks), null);
  // a named custom checkout domain is allowed once it is in the list
  assert.equal(payUrl('team', 'monthly', { ...withLinks, payHosts: ['example.com'] }), 'https://example.com/pay?prefilled_promo_code=FOUNDING50');
  // an existing query is kept
  assert.equal(payUrl('pro', 'monthly', { ...withLinks, payLinks: { pro: { monthly: 'https://buy.stripe.com/x?locked_prefilled_email=a%40b.c' } } }), 'https://buy.stripe.com/x?locked_prefilled_email=a%40b.c&prefilled_promo_code=FOUNDING50');
});

test('a contact address is an https or mailto: address, or none', () => {
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'mailto:a@example.test' }), 'mailto:a@example.test');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'https://example.test/contact' }), 'https://example.test/contact');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'http://example.test/contact' }), null);
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'javascript:alert(1)' }), null);
  assert.equal(supportUrl({ ...PRICING, supportContact: 'nonsense' }), null);
  assert.equal(supportUrl({ ...PRICING, supportContact: 'mailto:s@example.test' }), 'mailto:s@example.test');
});

test('the words on the page that come from the data are derived: months free, plan names, the description', () => {
  assert.equal(monthsFree({ ...PRICING, yearlyMonthsBilled: 9 }), 3);
  assert.equal(joinNames(['Pro', 'Team', 'Business', 'Company']), 'Pro, Team, Business and Company');
  assert.equal(joinNames(['Pro']), 'Pro');
  assert.equal(joinNames([]), '');
  assert.match(pricingDescription(), /Pro, Team, Business and Company plans, 2 months free on yearly billing, and 50% off for Founding Customers\./);
  assert.doesNotMatch(pricingDescription({ ...PRICING, founding: { ...PRICING.founding, open: false } }), /Founding/);
  assert.match(pricingDescription({ ...PRICING, yearlyMonthsBilled: 9 }), /3 months free/);
});

// TRIPWIRE: delete this test on launch day, in the same change that pastes the first payment link (see the checklist above
// `payLinks` in src/data/pricing.mjs). It is the only test that pins the empty state; every other test follows the data.
test('TRIPWIRE (delete on launch day): no payment link, Enterprise contact or support address is set in the repository yet', () => {
  for (const id of PAID) for (const period of PERIODS) assert.equal(payUrl(id, period), null, `${id} ${period}`);
  assert.equal(PRICING.enterpriseContact, '');
  assert.equal(PRICING.supportContact, '');
});

/** Every file that makes up the page's text and data, as [relative path, contents]. */
const pricingSources = () => {
  const dirs = [join(root, 'src', 'data'), join(root, 'src', 'lib')];
  const files = dirs.flatMap((d) => readdirSync(d).map((n) => join(d, n)).filter((f) => statSync(f).isFile()));
  files.push(join(root, 'src', 'pages', 'pricing.astro'), join(root, 'src', 'components', 'PricingView.astro'));
  return files.filter((f) => /pricing/i.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);
};

test('the pricing data, arithmetic and page hold no key, secret or account id', () => {
  const sources = pricingSources();
  assert.ok(sources.length >= 4, 'the data, the fixtures, the arithmetic and the page are scanned');
  for (const [file, raw] of sources) assert.doesNotMatch(raw, /\b(?:sk|pk|rk)_(?:live|test)_|whsec_|\bacct_[A-Za-z0-9]/, file);
});

test('the data uses no word that promises unlimited AI', () => {
  assert.doesNotMatch(JSON.stringify(PRICING), /unlimited/i);
});

test('no plan lists an AI allowance as working today: it is built nowhere, so it is only ever coming; your own key is what works', () => {
  for (const p of PRICING.plans) {
    assert.doesNotMatch(p.works.join(' | '), /allowance/i, `${p.id} works-today list claims an allowance`);
    assert.match(p.ai, /^Your own key today\. Coming: /, `${p.id} AI line says own key today, allowance coming`);
    assert.doesNotMatch(p.coming.join(' | '), /allowance in the web app/i, `${p.id}: nothing says the allowance exists elsewhere`);
    assert.ok(p.works.some((w) => /own key/.test(w)), `${p.id} says AI with your own key works`);
  }
});

test('Free is promised only what the founder said (private projects up to 3 people); Pro lists what it adds to Free; one hosted-app line is shared', () => {
  const free = planById('free');
  const pro = planById('pro');
  assert.ok(free.coming.includes('Private projects shared with up to 3 people'));
  assert.doesNotMatch(free.coming.join(' | '), /cloud/i, 'cloud storage is not promised to Free');
  assert.doesNotMatch(pro.coming.join(' | '), /cloud projects/i, 'cloud projects with saved queries is an open question for the founder, not a Pro line');
  assert.ok(pro.coming.some((c) => /up to 4 other people \(Free: up to 2 others\)/.test(c)));
  assert.ok(pro.coming.some((c) => /The full AI allowance \(Free: a small one\)/.test(c)));
  for (const p of PRICING.plans) assert.ok(p.works.includes('The hosted web app at datatug.app'), `${p.id} lists the hosted app`);
  assert.match(pro.people, /They can be different people in each project\./);
  assert.equal(PRICING.limits.freePeople, 3);
  assert.equal(PRICING.limits.proOthers, 4);
});

test('/pricing: every plan is on the page with its monthly and yearly list price, each shown exactly', opts, () => {
  const html = page();
  for (const p of PRICING.plans) {
    const c = card(html, p.id);
    assert.match(c, new RegExp(`<h3 id="plan-${p.id}">${p.name}</h3>`), `${p.id} name`);
    if (p.monthly === null) continue;
    for (const period of PERIODS) {
      const cents = listCents(p, period);
      assert.deepEqual(priceText(c, 'list', period), { cents, shown: formatEuro(cents) }, `${p.id} ${period} list price, exactly`);
    }
  }
  assert.match(html, /2 months free/);
  assert.equal(text(html).includes('2 months free'), true);
});

test('/pricing: the list price is the main figure; the Founding price has its own visible, labelled line beside it, for each covered plan and period', opts, () => {
  const html = page();
  for (const id of PAID) {
    const c = card(html, id);
    for (const period of PERIODS) {
      const cents = foundingCents(planById(id), period);
      assert.deepEqual(priceText(c, 'founding', period), { cents, shown: formatEuro(cents) }, `${id} ${period} Founding price, exactly`);
      assert.match(c, new RegExp(`<p class="price-founding" data-founding-line>Founding Customers \\(first 50 accounts\\): <strong data-price="founding" data-period="${period}"`), `${id} ${period} Founding line is labelled in the visible text`);
      // the list price comes first and is the main figure: it is not struck through and is not in a screen-reader-only span
      assert.ok(c.indexOf('data-price="list"') < c.indexOf('data-price="founding"'), `${id}: list price before the Founding line`);
    }
    assert.doesNotMatch(c, /<s[ >]|sr-only">(?:Founding|List) price/, `${id}: no strike-through, no hidden price label`);
  }
  for (const id of ['free', 'enterprise']) assert.doesNotMatch(card(html, id), /data-price="founding"/, `${id} has no Founding price`);
  assert.equal((html.match(/data-price="founding"/g) ?? []).length, PAID.length * 2, 'only the four paid plans have a Founding price, in two periods each');
  const t = text(html);
  assert.match(t, /Founding Customer: 50% off, for as long as you stay/);
  assert.match(t, /first 50 paying accounts/i);
  assert.match(t, /Founding Customers get the first invitations to give/);
});

test('/pricing: every pay button follows the data: no address means a disabled button that goes nowhere; an address means one link to exactly that address', opts, () => {
  const html = page();
  for (const id of PAID) {
    const c = card(html, id);
    const tags = payTags(c);
    assert.equal(tags.length, PERIODS.length, `${id}: one button per period`);
    for (const period of PERIODS) {
      const tag = tags.filter((t) => t.tag.includes(`data-period="${period}"`));
      assert.equal(tag.length, 1, `${id} ${period}: exactly one button`);
      const url = payUrl(id, period);
      if (url === null) {
        assert.equal(tag[0].name, 'button', `${id} ${period}: a button, not a link`);
        assert.match(tag[0].tag, /\bdisabled\b/);
        assert.match(tag[0].tag, /data-pay="unavailable"/);
        assert.equal(href(tag[0].tag), null);
      } else {
        assert.equal(tag[0].name, 'a', `${id} ${period}: a link`);
        assert.match(tag[0].tag, /data-pay="available"/);
        assert.equal(href(tag[0].tag), url, `${id} ${period}: exactly the address the data gives`);
      }
    }
  }
  const enterprise = card(html, 'enterprise');
  const contact = contactUrl();
  const [tag] = [...enterprise.matchAll(/<(?:a|button)\b[^>]*data-(?:pay|contact)[^>]*>/g)].map((m) => m[0]);
  if (contact === null) assert.match(tag, /^<button\b[^>]*disabled/, 'Enterprise: a disabled button');
  else assert.equal(href(tag), contact, 'Enterprise: the contact address');
  // an address on the page is one the data holds (and its promotion code only while the offer is open)
  const stripe = [...html.matchAll(/href="([^"]*(?:stripe\.com)[^"]*)"/g)].map((m) => decode(m[1]));
  const expected = PAID.flatMap((id) => PERIODS.map((period) => payUrl(id, period))).filter(Boolean);
  assert.deepEqual(stripe.sort(), expected.sort());
  assert.equal(/prefilled_promo_code/.test(html), PRICING.founding.open && expected.length > 0);
  if (expected.length === 0) assert.match(text(html), /Available at launch/);
});

test('/pricing: the AI section says the allowance is not built, and nothing on the page says it exists', opts, () => {
  const t = text(page());
  assert.match(t, /Every paid plan will include a monthly allowance of AI questions\. It is not built yet\. Today AI works with your own key, in the CLI and in the web app; that use is outside every allowance and has no limit from us\./);
  assert.doesNotMatch(t, /includes a monthly allowance|You get the full AI allowance|not in the web app yet|allowance in the web app/i);
  assert.match(card(page(), 'pro'), /Your own key today\. Coming: the full AI allowance for you/);
  assert.doesNotMatch(t, /unlimited/i);
});

test('/pricing: "Who counts" says first that sharing, viewers and administration are not built, and puts them in the future', opts, () => {
  const t = text(page());
  assert.match(t, /Who counts These are the rules of the plans\. Sharing a project, viewers and team administration are not built yet: see Coming in each plan\./);
  assert.match(t, /Invited person Pro Will work in one of the owner’s projects/);
  assert.match(t, /Viewer Team and above Will open shared projects/);
  assert.match(t, /Admin Team and above A contributor who will also manage people and billing/);
  assert.match(t, /will be viewers, and viewers are free/);
});

test('/pricing: the guarantee runs from the day of paying and stays open until 30 days after sharing is available; "forever" follows the policy', opts, () => {
  const t = text(page());
  assert.match(t, /Yes\. Ask within 30 days of paying and we refund you, on every plan and both billing periods\./);
  assert.match(t, /while sharing with other people is not available in your plan the guarantee stays open: it ends 30 days after the day sharing is available\. A refund ends the subscription\./);
  assert.doesNotMatch(t, /the 30 days start on the day it is/);
  assert.match(t, /for as long as your account stays on one of the paid plans on this page\. It follows you when you change plan or billing period\./);
  assert.match(t, /If we rename or replace a plan, your percentage moves to the plan that replaces it\. If we ever withdraw the hosted product, we give notice, and the percentage ends with the product\./);
  assert.doesNotMatch(t, /cannot outlive a plan/);
  assert.match(t, /If a list price changes, we tell you before your next renewal/);
});

test('/pricing: the rule about limits does not hide behind an AI allowance with no size', opts, () => {
  const t = text(page());
  const rule = 'The limits on this page are the limits you subscribe under; the product will start checking them. If we later add a limit that is not on this page, or lower one, it applies to new customers only. The size of the AI allowance is not set yet: we will publish it before it applies to anyone.';
  assert.equal(t.split(rule).length - 1, 2, 'the rule is stated in the limits section and in the price question');
  assert.doesNotMatch(t, /If we ever add a limit, it applies to new customers only/);
});

test('/pricing: "What is free" promises only what is free and the licence sentence is not in it', opts, () => {
  const html = page();
  const section = html.match(/<h2>What is free<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no "What is free" section');
  assert.match(text(section), /The CLI is free and open source, and it stays that way/);
  assert.match(text(section), /private projects of up to 3 people/);
  assert.doesNotMatch(text(section), /source-available/);
  assert.doesNotMatch(text(html), /What stays free/);
  assert.match(text(html), /The web UI is source-available\. Its licence will be announced\./);
});

test('/pricing: the page makes no unlimited promise and no longer carries the old ones', opts, () => {
  const t = text(page());
  assert.doesNotMatch(t, /unlimited/i);
  assert.doesNotMatch(t, /No paid tier|rug-pull|free for personal use/i);
  assert.match(t, /CLI is free and open source/);
  assert.match(t, /bring your own key|your own key/i);
  assert.match(t, /10% to 50% off, forever/);
});

test('/pricing: the switch is two radio buttons in a group named "Billing period", the page has a title and a description for search derived from the data, and it is indexable', opts, () => {
  const html = page();
  assert.match(html, /<fieldset class="switch-group">\s*<legend class="sr-only">Billing period<\/legend>\s*<input[^>]*type="radio"[^>]*name="billing"[^>]*id="billing-monthly"[^>]*checked[^>]*>\s*<input[^>]*type="radio"[^>]*name="billing"[^>]*id="billing-yearly"/);
  assert.match(html, /<title>Pricing — DataTug<\/title>/);
  const description = decode(html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '');
  assert.equal(description, pricingDescription());
  assert.ok(description.length > 60 && description.length < 200, `description is ${description.length} characters`);
  assert.doesNotMatch(html, /<meta name="robots"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, 'one h1');
});
