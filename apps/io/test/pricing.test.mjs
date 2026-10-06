/**
 * The pricing page (spec/features/website/pricing): the plan data, the arithmetic of the launch-offer price and of the Subscribe
 * buttons, and the page a production build publishes. The data tests need no build; the page tests read dist/ (built
 * by `pnpm build` first; in CI the build always runs before the tests, so a missing dist/ fails there and skips here).
 * The states the real data does not have before launch (subscribe addresses set, launch offer closed, VAT on, invitations on) are in pricing-states.test.mjs.
 *
 * The page tests FOLLOW THE DATA: a button is checked against what subscribeUrl() says for it, the launch offer against
 * `PRICING.founding.open`, the invitations against `PRICING.invitations.open` and VAT against `PRICING.vatIncluded`, so setting a
 * subscribe address, changing the draft display flag, turning invitations on or turning VAT on needs no
 * test change (VAT is not in the tripwire: it goes on the day he says "decided", which is before launch day). Only the one
 * tripwire test below fails on launch day, on purpose, and is deleted then.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { basename, join } from 'node:path';
import { PRICING } from '../src/data/pricing.mjs';
import { businessUsageCents, contactUrl, foundingCents, formatMoney, joinNames, listCents, monthsFree, planById, pricingDescription, subscribeUrl, supportUrl } from '../src/lib/pricing.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const pagePath = join(root, 'dist', 'pricing', 'index.html');
const built = existsSync(join(root, 'dist', 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const page = () => readFileSync(pagePath, 'utf8');
/** The page's own content, without the layout's header and footer (which link to the other sites and carry the year). */
const main = (html) => html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? assert.fail('no <main>');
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
/** Every Subscribe button or link of a card: [tag, tagName]. */
const subscribeTags = (c) => [...c.matchAll(/<(a|button)\b[^>]*data-subscribe="[a-z]+"[^>]*>/g)].map((m) => ({ tag: m[0], name: m[1] }));
/** The real data with the launch offer open, whatever `PRICING.founding.open` says: for the arithmetic of the offer, which does not depend on whether it is open today. */
const OPEN = { ...PRICING, founding: { ...PRICING.founding, open: true } };
const href = (tag) => {
  const m = tag.match(/\shref="([^"]*)"/);
  return m ? decode(m[1]) : null;
};

/** The only three providers the page names (the founder's answer 40); no model is named. */
const PROVIDERS = ['anthropic', 'deepseek', 'openai'];
const providersIn = (s) => [...new Set([...s.matchAll(/openai|anthropic|deepseek/gi)].map((m) => m[0].toLowerCase()))].sort();
const MODEL_NAMES = /claude|gpt|gemini|llama|mistral|\bjev\b|sonnet|haiku|opus|deepseek-|\bo[134]\b/i;

const IDS = ['free', 'pro', 'business', 'enterprise'];
const PAID = ['pro', 'business'];
const PERIODS = ['monthly', 'yearly'];

test('the plans are Free, Pro, Business and Enterprise, in that order, with base prices in EUR', () => {
  assert.deepEqual(PRICING.plans.map((p) => p.id), IDS);
  assert.deepEqual(PRICING.plans.map((p) => p.monthly), [0, 19, 99, null]);
  assert.equal(PRICING.currency, '€');
  // yearly is ten monthly payments, "2 months free": derived, so a price is changed in one place
  assert.equal(PRICING.yearlyMonthsBilled, 10);
  assert.equal(monthsFree(), 2);
  assert.deepEqual(PRICING.plans.map((p) => listCents(p, 'yearly')), [0, 19000, 99000, null]);
  for (const p of PRICING.plans) for (const field of ['name', 'forWho', 'people', 'ai']) assert.ok(p[field], `${p.id} has ${field}`);
  for (const p of PRICING.plans) assert.ok(p.works.length > 0 && (p.id === 'enterprise' || p.coming.length > 0), `${p.id} distinguishes working and upcoming capabilities`);
});

test('the Founding Customer price is 30% below the list price, computed from the data for covered plans', () => {
  assert.equal(PRICING.founding.percentOff, 30);
  assert.equal(PRICING.founding.places, 30);
  assert.deepEqual(PRICING.founding.planIds, PAID);
  const expected = { pro: [1330, 13300], business: [6930, 69300] };
  for (const id of PAID) {
    const p = planById(id);
    assert.equal(foundingCents(p, 'monthly', OPEN), expected[id][0], `${id} monthly`);
    assert.equal(foundingCents(p, 'yearly', OPEN), expected[id][1], `${id} yearly`);
    // the real data follows its own switch: a Founding price while the offer is open, none once it is closed
    assert.equal(foundingCents(p, 'monthly'), PRICING.founding.open ? expected[id][0] : null, `${id} monthly follows founding.open`);
  }
  for (const id of ['free', 'enterprise']) assert.equal(foundingCents(planById(id), 'monthly', OPEN), null, `${id} has no Founding price`);
  // it follows the setting: another percentage, and the single switch that turns the offer off
  const pro = planById('pro');
  assert.equal(foundingCents(pro, 'monthly', { ...PRICING, founding: { ...PRICING.founding, open: true, percentOff: 50 } }), 950);
  assert.equal(foundingCents(pro, 'monthly', { ...PRICING, founding: { ...PRICING.founding, open: false } }), null);
  // it follows the data it is given, not the real data: nine months billed makes the yearly list price 171 and the launch line 119.70
  const nine = { ...OPEN, yearlyMonthsBilled: 9 };
  assert.equal(listCents(pro, 'yearly', nine), 17100);
  assert.equal(foundingCents(pro, 'yearly', nine), 11970);
  assert.equal(foundingCents(pro, 'monthly', nine), 1330, 'a monthly price does not depend on the months billed');
});

test('EUR display uses whole euros without cents, two decimals when needed, and thousands separators', () => {
  assert.equal(formatMoney(1900), '€19');
  assert.equal(formatMoney(950), '€9.50');
  assert.equal(formatMoney(1330), '€13.30');
  assert.equal(formatMoney(6930), '€69.30');
  assert.equal(formatMoney(199000), '€1,990');
  assert.equal(formatMoney(199500), '€1,995');
  assert.equal(formatMoney(0), '€0');
});

test('Business overage and annual prepaid capacity use the supplied configuration, never a volume tier', () => {
  assert.deepEqual(PRICING.businessUsage, { includedMau: 7, additionalMonthly: 20, additionalAnnualPrepaid: 192 });
  for (const [users, overage, cents] of [[7, 0, 0], [8, 1, 2000], [10, 3, 6000], [20, 13, 26000]]) {
    assert.deepEqual(businessUsageCents(users), { coveredUsers: 7, overageUsers: overage, monthlyOverageCents: cents, annualPrepaidCents: 0 });
  }
  assert.equal(listCents(planById('business'), 'monthly') + businessUsageCents(10).monthlyOverageCents, 15900);
  assert.equal(foundingCents(planById('business'), 'monthly') + businessUsageCents(10).monthlyOverageCents, 12930, 'launch discounts base only');
  assert.equal(listCents(planById('business'), 'yearly'), 99000);
  assert.equal(foundingCents(planById('business'), 'yearly'), 69300);
  for (const [users, overage] of [[14, 0], [17, 0], [21, 4]]) assert.equal(businessUsageCents(users, 10).overageUsers, overage);
  assert.equal(businessUsageCents(21, 10).monthlyOverageCents, 8000);
  assert.equal(businessUsageCents(21, 10).annualPrepaidCents, 192000, 'ten annual commitments are charged separately');
  const other = { ...PRICING, businessUsage: { includedMau: 2, additionalMonthly: 4, additionalAnnualPrepaid: 36 } };
  assert.deepEqual(businessUsageCents(5, 1, other), { coveredUsers: 3, overageUsers: 2, monthlyOverageCents: 800, annualPrepaidCents: 3600 });
  for (const [users, prepaid, config] of [[-1, 0, PRICING], [8.5, 0, PRICING], [8, -1, PRICING], [8, 0, { ...PRICING, businessUsage: { includedMau: -1, additionalMonthly: 20, additionalAnnualPrepaid: 192 } }], [Number.MAX_SAFE_INTEGER, 0, PRICING], [8, Number.MAX_SAFE_INTEGER, PRICING]]) {
    assert.throws(() => businessUsageCents(users, prepaid, config), RangeError);
  }
});

test('a subscribe address is used only when it is a path on this site or an https address on this site or datatug.app', () => {
  assert.deepEqual(PRICING.subscribeHosts, ['datatug.io', 'datatug.app']);
  assert.equal(PRICING.siteOrigin, 'https://datatug.io');
  const addresses = {
    pro: { monthly: '/subscribe/?plan=pro&period=monthly', yearly: 'https://datatug.app/subscribe/?plan=pro' },
    team: { monthly: 'https://datatug.io/subscribe/#team', yearly: 'http://datatug.io/subscribe/' },
    business: { monthly: 'https://example.com/pay', yearly: 'https://datatug.io.evil.example/x' },
    company: { monthly: 'https://user:pass@datatug.io/x', yearly: 'https://datatug.io:8443/x' },
  };
  const set = { ...PRICING, subscribeAddresses: addresses };
  assert.equal(subscribeUrl('pro', 'monthly', set), '/subscribe/?plan=pro&period=monthly', 'a path on this site is kept as a path');
  assert.equal(subscribeUrl('pro', 'yearly', set), 'https://datatug.app/subscribe/?plan=pro', 'datatug.app is allowed');
  assert.equal(subscribeUrl('team', 'monthly', set), 'https://datatug.io/subscribe/#team', 'this site is allowed');
  assert.equal(subscribeUrl('team', 'yearly', set), null, 'http is refused');
  assert.equal(subscribeUrl('business', 'monthly', set), null, 'another host is refused');
  assert.equal(subscribeUrl('business', 'yearly', set), null, 'a look-alike host is refused');
  assert.equal(subscribeUrl('company', 'monthly', set), null, 'an address with a login is refused');
  assert.equal(subscribeUrl('company', 'yearly', set), null, 'an address with a port is refused');
  // a path that leaves this site is no path on it
  const odd = (address) => subscribeUrl('pro', 'monthly', { ...PRICING, subscribeAddresses: { pro: { monthly: address } } });
  for (const address of ['//evil.example/x', '/\\evil.example/x', '/\t/evil.example/x', 'javascript:alert(1)', 'not an address', 'subscribe/', '', undefined]) assert.equal(odd(address), null, String(address));
  // an unknown plan has no address; the data holds none for a plan it does not list
  assert.equal(subscribeUrl('enterprise', 'monthly', set), null);
  // a named host is allowed once it is in the list
  assert.equal(subscribeUrl('business', 'monthly', { ...set, subscribeHosts: ['example.com'] }), 'https://example.com/pay');
  // the addresses never carry a promotion code: a launch-offer place is taken by the payment form, bound to the buyer's account
  assert.equal(subscribeUrl('pro', 'monthly', { ...set, subscribeAddresses: { pro: { monthly: '/subscribe/?plan=pro' } } }), '/subscribe/?plan=pro');
});

test('a contact address is an https or mailto: address, or none', () => {
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'mailto:a@example.test' }), 'mailto:a@example.test');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'https://example.test/contact' }), 'https://example.test/contact');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'http://example.test/contact' }), null);
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'javascript:alert(1)' }), null);
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'https://user:pass@example.test/contact' }), null, 'an address with a login is refused');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'mailto:' }), null, 'a mailto: with no address is refused');
  assert.equal(contactUrl({ ...PRICING, enterpriseContact: 'mailto:?subject=hello' }), null, 'a mailto: with only a query is refused');
  assert.equal(supportUrl({ ...PRICING, supportContact: 'nonsense' }), null);
  assert.equal(supportUrl({ ...PRICING, supportContact: 'mailto:s@example.test' }), 'mailto:s@example.test');
});

test('the words on the page that come from the data are derived: months free, plan names, the description', () => {
  assert.equal(monthsFree({ ...PRICING, yearlyMonthsBilled: 9 }), 3);
  assert.equal(joinNames(['Pro', 'Business']), 'Pro and Business');
  assert.equal(joinNames(['Pro']), 'Pro');
  assert.equal(joinNames([]), '');
  assert.match(pricingDescription(OPEN), /Pro and Business base plans, 2 months free yearly\. Business usage extra; 30% off eligible base subscriptions at checkout\./);
  assert.doesNotMatch(pricingDescription({ ...PRICING, founding: { ...PRICING.founding, open: false } }), /30%|eligible base subscriptions/);
  assert.equal(joinNames(['Pro', 'Business'], 'or'), 'Pro or Business');
  assert.match(pricingDescription({ ...PRICING, yearlyMonthsBilled: 9 }), /3 months free/);
});

// TRIPWIRE: review this when a currency-compatible purchase rail and real contact destinations are approved.
test('TRIPWIRE: no subscribe address, Enterprise contact or support address is set in the repository yet', () => {
  for (const id of PAID) for (const period of PERIODS) assert.equal(subscribeUrl(id, period), null, `${id} ${period}`);
  assert.equal(PRICING.enterpriseContact, '');
  assert.equal(PRICING.supportContact, '');
});

/** Every file that makes up the page's text and data, as [relative path, contents]. */
const pricingSources = () => {
  const dirs = [join(root, 'src', 'data'), join(root, 'src', 'lib')];
  const files = dirs.flatMap((d) => readdirSync(d).map((n) => join(d, n)).filter((f) => statSync(f).isFile()));
  files.push(join(root, 'src', 'pages', 'pricing.astro'), join(root, 'src', 'components', 'PricingView.astro'));
  return files.filter((f) => /pricing/i.test(basename(f))).map((f) => [f, readFileSync(f, 'utf8')]);
};

test('the pricing data, arithmetic and page hold no key, secret or account id', () => {
  const sources = pricingSources();
  assert.ok(sources.length >= 4, 'the data, the fixtures, the arithmetic and the page are scanned');
  for (const [file, raw] of sources) assert.doesNotMatch(raw, /\b(?:sk|pk|rk)_(?:live|test)_|whsec_|\bacct_[A-Za-z0-9]/, file);
});

test('the launch checklist above the subscribe addresses carries the founder\'s money-message requirement in full, and VAT as his working decision', () => {
  const src = readFileSync(join(root, 'src', 'data', 'pricing.mjs'), 'utf8').replace(/\n\s*\/\/\s*/g, ' ');
  assert.match(src, /a SneatBot message for every subscription, cancellation, refund and failed payment and its recovery, and for any other meaningful money event \(a change of plan or period, a dispute, a yearly renewal\), each naming the customer's number for DataTug and whether they hold a launch grant/);
  assert.match(src, /the founder has confirmed that published prices include VAT, so `vatIncluded` above is true/);
  assert.match(src, /the Subscribe page exists and has been walked end to end/);
  assert.match(src, /Count distinct active paying buyers in the programme's own record, including invited and non-launch buyers/);
  assert.doesNotMatch(src, /fixed for good/);
});

test('the data uses no word that promises unlimited AI', () => {
  assert.doesNotMatch(JSON.stringify({ plans: PRICING.plans.map(({ ai, aiQuestions, aiQuestionsFirstMonth }) => ({ ai, aiQuestions, aiQuestionsFirstMonth })), aiNotes: PRICING.aiNotes }), /unlimited/i);
});

test('no plan lists an AI allowance as working today: it is built nowhere, so it is only ever coming; your own key is what works', () => {
  for (const p of PRICING.plans) {
    assert.doesNotMatch(p.works.join(' | '), /allowance/i, `${p.id} works-today list claims an allowance`);
    assert.match(p.ai, /^Your own key today\./, `${p.id} AI line says own key today`);
    assert.doesNotMatch(p.coming.join(' | '), /allowance in the web app/i, `${p.id}: nothing says the allowance exists elsewhere`);
    assert.ok(p.works.some((w) => /own key/.test(w)), `${p.id} says AI with your own key works`);
  }
});

test('Free and Pro keep their proposed AI numbers; the superseded Business allowance is absent', () => {
  assert.deepEqual(PRICING.plans.map((p) => p.aiQuestions), [35, 500, null, null]);
  assert.deepEqual(PRICING.plans.map((p) => p.aiQuestionsFirstMonth ?? null), [75, null, null, null], 'only Free has a different first month');
  assert.doesNotMatch(JSON.stringify(planById('free')), /\b50\b/, 'Free has no 50');
  assert.doesNotMatch(JSON.stringify(PRICING.plans), /\b50 AI questions/, 'no plan says 50 AI questions');
  for (const p of PRICING.plans) {
    assert.doesNotMatch(`${p.ai} | ${p.people} | ${p.coming.join(' | ')}`, /allowance for each|each contributor[^|]*(?:allowance|AI questions)|(?:allowance|AI questions)[^|]*each contributor|per contributor|per person/i, `${p.id} promises an allowance per contributor`);
  }
  assert.equal(planById('free').ai, 'Your own key today. Planned: 75 AI questions in the calendar month you start, then 35 a month.');
  assert.equal(planById('pro').ai, 'Your own key today. Planned: 500 AI questions a month for you; invited people use their free allowance or own key.');
  assert.equal(planById('business').ai, 'Your own key today. Included Business AI terms to be confirmed.');
  assert.doesNotMatch(JSON.stringify(planById('business')), /6,000|6000/);
});

test('the AI notes (the founder\'s answer 40): three rules (a choice of DeepSeek, OpenAI or Anthropic, Anthropic counts 4, Free includes the fast models), your own key or endpoint never counted, a fair-use cost limit; exactly those three providers are named and no model', () => {
  assert.deepEqual(PRICING.aiNotes, [
    'Choose your AI: DeepSeek, OpenAI or Anthropic.',
    'A question to Anthropic\'s model counts as 4.',
    'Free includes the fast models.',
    'Use your own API key or your own endpoint: it is never counted and never limited.',
    'Included AI is under a fair-use cost limit.',
  ]);
  assert.deepEqual(providersIn(JSON.stringify(PRICING)), PROVIDERS, 'exactly the three providers are named');
  assert.doesNotMatch(JSON.stringify(PRICING), MODEL_NAMES, 'no model is named');
  assert.doesNotMatch(JSON.stringify(PRICING.aiNotes), /one fast model|At launch/, 'the earlier one-model wording and the "At launch" prefixes are gone');
});

test('the invitations (the founder\'s answers 44 to 53): one flag; the sentences say 50% for a year, 40% for two years and 30% for three, the credit, and that discounts do not add up; none says for ever; the launch offer is the only thing for life', () => {
  const inv = PRICING.invitations;
  assert.equal(typeof inv.open, 'boolean', 'one flag; it is OFF in this pull request (the server side is not merged), and no test pins that: turning it on needs no test change');
  assert.equal(inv.coming, 'Invitations are coming: customers will be able to invite people to DataTug and give them a discount for a few years.');
  assert.equal(inv.ask, 'Know a DataTug customer? Ask them for an invitation: 50% off for a year, 40% off for two years or 30% off for three.');
  assert.equal(inv.firstFilledAt, null, 'the first-fill milestone is separate from current offer display');
  assert.equal(inv.give, 'Every paying customer has invitations to give: one at 50% for a year and two at 40% for two years from the first day. Three at 30% for three years open once DataTug reaches 30 active paying customers.');
  assert.equal(inv.giveAfterFirstFill, 'Every paying customer has invitations to give: one at 50% for a year, two at 40% for two years and three at 30% for three years.');
  assert.equal(inv.credit, 'When your friend stays, you get their first two months as credit. For a 40% invitation it is one month, for a 30% one half a month.');
  assert.equal(inv.noAdd, 'Discounts do not add up: you always get the largest one you hold.');
  assert.equal(inv.afterYears, 'When the years of an invitation end, you pay the list price of the day, unless you hold a launch-offer place.');
  assert.doesNotMatch(JSON.stringify(inv), /\bforever\b|\bfor ever\b|for life|lifetime/i, 'no invitation discount is for ever');
  assert.match(inv.give, new RegExp(`reaches ${PRICING.founding.places} active paying customers`));
  assert.match(inv.give, new RegExp(`Three at ${PRICING.founding.percentOff}% for three years`));
});

test('every plan allows owner-only private and public projects; Pro adds five invite-only projects of five users', () => {
  const free = planById('free');
  const pro = planById('pro');
  assert.equal(free.people, 'Unlimited private and public projects.');
  assert.ok(free.coming.includes('Public-project editing with no plan cap; edit rights follow project permissions'));
  assert.doesNotMatch(free.coming.join(' | '), /cloud/i, 'cloud storage is not promised to Free');
  assert.doesNotMatch(pro.coming.join(' | '), /cloud projects/i, 'cloud projects with saved queries is an open question for the founder, not a Pro line');
  assert.ok(pro.coming.includes('Invite up to 4 others into each of 5 protected projects; editing follows project permissions'));
  assert.match(pro.ai, /Planned: 500 AI questions a month for you/);
  assert.match(free.ai, /Planned: 75 AI questions in the calendar month you start, then 35 a month/);
  for (const p of PRICING.plans) assert.ok(p.works.includes('The hosted web app at datatug.app'), `${p.id} lists the hosted app`);
  assert.equal(pro.people, 'Unlimited private and public projects · 5 protected projects · Up to 5 users per protected project.');
  assert.deepEqual(PRICING.limits, { proProtectedProjects: 5, proProtectedUsers: 5 });
  assert.doesNotMatch(`${free.people} ${pro.people} ${free.coming.join(' ')} ${pro.coming.join(' ')}`, /3 users|5 contributors|unlimited protected projects/i);
});

test('/pricing: Free shows one period-neutral zero price; paid fixed plans show exact monthly and yearly list prices', opts, () => {
  const html = page();
  assert.match(text(html), /Prices and billing in EUR\./);
  for (const p of PRICING.plans) {
    const c = card(html, p.id);
    assert.match(c, new RegExp(`<h3 id="plan-${p.id}">${p.name}(?:<small[^>]*>Early access</small>)?</h3>`), `${p.id} name`);
    if (p.monthly === null) continue;
    if (p.id === 'free') {
      assert.deepEqual(priceText(c, 'list', 'monthly'), { cents: 0, shown: '€0' });
      assert.equal(priceText(c, 'list', 'yearly'), null);
      continue;
    }
    for (const period of PERIODS) {
      const cents = listCents(p, period);
      assert.deepEqual(priceText(c, 'list', period), { cents, shown: formatMoney(cents) }, `${p.id} ${period} list price, exactly`);
    }
  }
  assert.match(html, /2 months free/);
  assert.equal(text(html).includes('2 months free'), true);
});

test('/pricing: the list price is the main figure; while the offer is open the launch price has its own visible, labelled line beside it, for each covered plan and period; once it is closed there is none', opts, () => {
  const html = page();
  const open = PRICING.founding.open;
  for (const id of PAID) {
    const c = card(html, id);
    for (const period of PERIODS) {
      const cents = foundingCents(planById(id), period);
      if (open) {
        assert.deepEqual(priceText(c, 'founding', period), { cents, shown: formatMoney(cents) }, `${id} ${period} launch price, exactly`);
        assert.match(c, new RegExp(`class="launch-info-trigger"[^>]*>Launch price</button>[\\s\\S]*?<strong data-price="founding" data-period="${period}"`), `${id} ${period} launch line is labelled in the visible text`);
        assert.match(c, new RegExp(`aria-controls="launch-help-${id}-${period}" aria-expanded="false"`));
        assert.match(c, /<span class="price-badge">30% off for life<\/span>/);
        // the list price comes first and is the main figure: it is not struck through and is not in a screen-reader-only span
        assert.ok(c.indexOf('data-price="list"') < c.indexOf('data-price="founding"'), `${id}: list price before the launch line`);
      } else {
        assert.equal(priceText(c, 'founding', period), null, `${id} ${period}: no launch price once the offer is closed`);
      }
    }
    assert.doesNotMatch(c, /<s[ >]|sr-only">(?:Launch|List) price/, `${id}: no strike-through, no hidden price label`);
  }
  for (const id of ['free', 'enterprise']) assert.doesNotMatch(card(html, id), /data-price="founding"/, `${id} has no launch price`);
  assert.equal((html.match(/data-price="founding"/g) ?? []).length, open ? PAID.length * 2 : 0, 'only Pro and Business bases have a launch price, in two periods each, while the offer is open');
  const t = text(html);
  if (open) {
    assert.doesNotMatch(html, /class="founding"|data-early-access/);
    assert.match(t, /30% off for first 30 customers\./);
    assert.match(t, /The offer is available while fewer than 30 DataTug customers have active paid plans, and reopens if that count falls\./);
    assert.match(t, /An existing launch discount on a Pro or Business base remains while a qualifying paid plan continues\./);
    assert.match(t, /It does not discount Business usage, prepaid capacity or optional Space SSO\./);
    assert.match(t, /We confirm eligibility and the final price at checkout\./);
  } else {
    assert.doesNotMatch(t, /Who gets the launch price\?|fewer than 30 DataTug customers/);
  }
  // The withdrawn 50-account offer is nowhere.
  assert.doesNotMatch(t, /First 50|first 50|50 accounts|paying accounts|one account, not one person/);
  // no number of places left on the page, and no sentence about one: the count needs the server
  assert.doesNotMatch(t, /places? left|\d+ of 30|left of 30/i);
  assert.doesNotMatch(text(main(html)), /\b20(?:2[5-9]|3\d)\b/, 'no closing date, no year: the offer has none');
});

test('/pricing: Pro checkout follows its explicit arm and Business purchase stays unavailable', opts, () => {
  const html = page();
  for (const id of PAID) {
    const c = card(html, id);
    const tags = subscribeTags(c);
    assert.equal(tags.length, PERIODS.length, `${id}: one button per period`);
    for (const period of PERIODS) {
      const tag = tags.filter((t) => t.tag.includes(`data-period="${period}"`));
      assert.equal(tag.length, 1, `${id} ${period}: exactly one button`);
      const url = id === 'pro' && PRICING.currency === '€' ? subscribeUrl(id, period) : null;
      if (url === null) {
        assert.equal(tag[0].name, 'button', `${id} ${period}: a button, not a link`);
        assert.match(tag[0].tag, /\bdisabled\b/);
        assert.match(tag[0].tag, /data-subscribe="unavailable"/);
        assert.equal(href(tag[0].tag), null);
      } else {
        assert.equal(tag[0].name, 'a', `${id} ${period}: a link`);
        assert.match(tag[0].tag, /data-subscribe="available"/);
        assert.equal(href(tag[0].tag), url, `${id} ${period}: exactly the address the data gives`);
      }
    }
  }
  const enterprise = card(html, 'enterprise');
  const contact = contactUrl();
  const [tag] = [...enterprise.matchAll(/<(?:a|button)\b[^>]*data-(?:subscribe|contact)[^>]*>/g)].map((m) => m[0]);
  if (contact === null) assert.match(tag, /^<button\b[^>]*disabled/, 'Enterprise: a disabled button');
  else assert.equal(href(tag), contact, 'Enterprise: the contact address');
  const expected = PRICING.currency === '€' ? PERIODS.map((period) => subscribeUrl('pro', period)).filter(Boolean) : [];
  if (expected.length === 0) assert.match(text(html), /Checkout coming/);
});

test('/pricing: the links in the page\'s content are exactly the set the data gives: the Subscribe addresses, the Free button, and the contact addresses when set; no payment link', opts, () => {
  const html = page();
  const hrefs = [...main(html).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => decode(m[1]));
  const expected = [
    ...(PRICING.currency === '€' ? PERIODS.map((period) => subscribeUrl('pro', period)) : []),
    'https://datatug.app',
    contactUrl(),
    supportUrl(),
  ].filter(Boolean);
  assert.deepEqual([...hrefs].sort(), [...expected].sort(), 'a link on the page is not in the set the data gives, or one the data gives is missing');
  // every Subscribe link carries the data's address, once each, and never leaves the hosts the data names
  const subscribe = [...html.matchAll(/<a\b[^>]*data-subscribe="available"[^>]*>/g)].map((m) => href(m[0]));
  assert.deepEqual([...subscribe].sort(), (PRICING.currency === '€' ? PERIODS.map((period) => subscribeUrl('pro', period)) : []).filter(Boolean).sort());
  for (const h of subscribe) assert.ok(!/^(?:https?:)?\/\//.test(h) || PRICING.subscribeHosts.includes(new URL(h, PRICING.siteOrigin).hostname), `${h} is on a host the data names`);
  // no payment link, promotion code or provider checkout address anywhere in the page's markup
  assert.doesNotMatch(html, /prefilled_promo_code|promo_code|payment[-_ ]?link/i);
});

test('/pricing: the AI section gives the numbers, says the allowance is not built, names the three providers and no model, and nothing on the page says it exists', opts, () => {
  const html = page();
  const t = text(html);
  assert.match(t, /Pro is planned to include 500 AI questions a month for its owner; Free is planned to have 75 in the calendar month you start, then 35 a month\. Business included-AI terms are still being set\. These hosted allowances are not built yet\./);
  const notes = html.match(/<ul class="plain-list" data-ai-notes>[\s\S]*?<\/ul>/)?.[0] ?? assert.fail('no AI notes under the AI section');
  assert.deepEqual([...notes.matchAll(/<li>([^<]*)<\/li>/g)].map((m) => decode(m[1])), PRICING.aiNotes);
  assert.match(text(notes), /Choose your AI: DeepSeek, OpenAI or Anthropic\. A question to Anthropic's model counts as 4\. Free includes the fast models\. Use your own API key or your own endpoint: it is never counted and never limited\. Included AI is under a fair-use cost limit\./);
  assert.doesNotMatch(t, /At launch you choose|one fast model|runs on one/i);
  assert.doesNotMatch(t, /includes a monthly allowance|You get the full AI allowance|not in the web app yet|allowance in the web app/i);
  assert.match(card(html, 'pro'), /Your own key today\. Planned: 500 AI questions a month for you/);
  assert.match(text(card(html, 'free')), /Your own key today\. Planned: 75 AI questions in the calendar month you start, then 35 a month\./);
  assert.match(text(card(html, 'pro')), /invited people use their free allowance or own key/);
  assert.doesNotMatch(t, /first month/, 'Free\'s 75 is for the calendar month a person starts, not "the first month"');
  assert.doesNotMatch(t, /50 AI questions/, 'the withdrawn Free number is nowhere on the page');
  assert.match(text(card(html, 'business')), /Included Business AI terms to be confirmed/);
  assert.doesNotMatch(t, /Business 6,000|Company 12,000|Team 3,000/);
  assert.doesNotMatch(t, /allowance for each contributor|each contributor with their own projects and the full AI allowance|is not set yet|per contributor/i);
  assert.match(html, /<h2>AI<\/h2>/, 'the section is titled AI, not "AI included", above a body that says it is not built');
  assert.doesNotMatch(t, /AI included/);
  assert.doesNotMatch(text(html.match(/<h2>AI<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no AI section')), /unlimited/i);
  assert.deepEqual(providersIn(t), PROVIDERS, 'exactly the three providers are named on the page');
  assert.doesNotMatch(t, MODEL_NAMES, 'no model is named');
});

test('/pricing: owner-only private, public editing and Pro protected access are distinct and marked coming', opts, () => {
  for (const id of IDS) {
    const heading = id === 'free' || id === 'pro' ? 'Projects' : 'People';
    assert.match(card(page(), id), new RegExp(`<div class="plan-people"><dt>${heading}</dt>`), `${id} labels its project or people row correctly`);
  }
  const t = text(page());
  assert.match(t, /Who counts Users describe access; active users describe monthly Business usage/);
  assert.match(t, /Users Project access People with access under the project’s permissions\. Public projects have no plan cap on users\. Pro allows 5 authenticated users per protected project, including the owner, whether active or not/);
  assert.match(t, /Active users Business billing Distinct users with qualifying hosted activity in a month\. Access or an invitation alone does not make someone active/);
  const included = PRICING.businessUsage.includedMau;
  const allActive = businessUsageCents(included + 3);
  const prepaid = businessUsageCents(included + 10 + 4, 10);
  assert.match(t, new RegExp(`${included + 3} users have access\\. If ${included} are active this month, all are included and the extra charge is €0`));
  assert.match(t, new RegExp(`If all ${included + 3} are active, ${allActive.overageUsers} extra × €20 = ${formatMoney(allActive.monthlyOverageCents)} monthly overage`));
  assert.match(t, new RegExp(`${included} included \\+ 10 prepaid = ${prepaid.coveredUsers} covered each month\\. At ${included + 14} active users, ${prepaid.overageUsers} extra × €20 = ${formatMoney(prepaid.monthlyOverageCents)} monthly overage`));
  assert.match(page(), /<figure class="usage-example" data-example="monthly-activity">/);
  assert.match(page(), /<figure class="usage-example" data-example="prepaid-capacity">/);
  assert.doesNotMatch(t, /\bcontributors?\b/i);
  assert.match(t, /How can people work on projects\? Every plan allows unlimited owner-only private projects and unlimited public projects, with no plan cap on public-project editors\. Pro adds 5 invite-only protected projects with up to 5 authenticated users each, including the owner; every user counts regardless of role\. Sneat Space permissions govern access, editing and saving in cloud projects; GitHub permissions govern GitHub-hosted projects\. Sharing is coming\. Pro's included AI is for the owner alone/);
  assert.doesNotMatch(t, /all 5, including you, can edit and save|all can edit and save/i);
  assert.doesNotMatch(t, /viewer/i);
});

test('/pricing: Pro refund copy is bounded and Business component terms remain open; launch price excludes add-ons', opts, () => {
  const t = text(page());
  assert.match(t, /For Pro, ask within 30 days of your first payment for a refund\. While Pro sharing is unavailable, the guarantee stays open until 30 days after it becomes available\. A full Pro refund ends paid access immediately\./);
  assert.match(t, /Business base, usage and prepaid-capacity refund terms will be confirmed before Business checkout opens\./);
  assert.doesNotMatch(t, /on every plan and both billing periods|come back within 90 days/);
  assert.match(t, /What does “for life” mean\? A percentage off, such as the launch offer’s 30%, applies to the base price of Pro or Business on the day of each charge while your qualifying paid plan continues\. Business usage, prepaid active-user capacity and optional Space SSO do not receive this discount\./);
  assert.equal(t.includes(PRICING.invitations.afterYears), PRICING.invitations.open, 'the sentence about the end of an invitation\'s years follows the invitations flag');
  assert.doesNotMatch(t, /plans with a published price/);
  assert.match(t, /If we rename or replace a plan, your percentage moves to its replacement\. If we withdraw the hosted product, we give notice, and the percentage ends with the product\./);
  assert.doesNotMatch(t, /cannot outlive a plan/);
  assert.match(t, /If a list price changes, we tell you before your next renewal/);
  assert.match(t, /If the list price rises, the same percentage comes off the new price\./);
  assert.doesNotMatch(t, /you pay the same percentage of the new price/);
});

test('/pricing: VAT is one sentence behind one flag: "Prices include VAT." when it is on, nothing about VAT when it is off (the on state is in pricing-states.test.mjs)', opts, () => {
  const t = text(page());
  if (PRICING.vatIncluded) {
    assert.match(t, /What about VAT\? Prices include VAT\./);
  } else {
    assert.doesNotMatch(t, /VAT/);
  }
  assert.doesNotMatch(t, /shown at checkout|include any VAT that applies|Petamatic/);
});

test('/pricing: nothing is offered as available that is on honour or after launch: a change of plan is made by us, invitations and the guarantee refund are asked for', opts, () => {
  const t = text(page());
  assert.match(t, /Can I change plan\? For now, ask us to change your plan or billing period; self-service changes are coming\. The Business purchase and usage-billing journey is not available yet\./);
  assert.doesNotMatch(t, /Switching from monthly to yearly takes effect at once/);
  if (PRICING.founding.open) assert.match(t, /A qualifying launch percentage follows a covered base price, never Business usage, prepaid capacity or optional SSO\./);
  else assert.doesNotMatch(t, /launch-offer percentage/);
});

test('/pricing: invitations are behind one flag: a single sentence that they are coming (no date, nothing for ever) while it is off; the sentences of the system, and that discounts do not add up, when it is on (the on states are in pricing-states.test.mjs)', opts, () => {
  const html = page();
  const t = text(html);
  const inv = PRICING.invitations;
  const section = html.match(/<h2>Invitations<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no Invitations section');
  if (inv.open) {
    assert.match(text(section), new RegExp(`${inv.ask.replace(/[?.]/g, '\\$&')} ${(inv.firstFilledAt ? inv.giveAfterFirstFill : inv.give).replace(/[?.;]/g, '\\$&')} ${inv.credit.replace(/[?.]/g, '\\$&')} ${inv.noAdd.replace(/[?.]/g, '\\$&')}`));
    assert.doesNotMatch(t, /Invitations are coming/);
  } else {
    assert.equal(text(section).trim(), `Invitations ${inv.coming}`);
    for (const sentence of [inv.ask, inv.give, inv.giveAfterFirstFill, inv.credit, inv.noAdd, inv.afterYears]) assert.ok(!t.includes(sentence), `off: "${sentence}" is not on the page`);
    assert.doesNotMatch(t, /Came with an invitation/);
  }
  assert.doesNotMatch(t, /\bforever\b|\bfor ever\b|10% to 50%/i, 'nothing is for ever and the old range is gone');
  assert.doesNotMatch(t, /\binvit\w*\b[^.]*\b(?:on \d{1,2} \w+|in (?:October|November|December|20\d\d)|by \d{1,2} \w+)/i, 'no date for invitations');
});

test('/pricing: early-access banner is absent and public editing remains marked as coming', opts, () => {
  const t = text(page());
  assert.doesNotMatch(page(), /data-early-access/);
  assert.match(t, /Public-project editing by unlimited authorized users is coming/);
});

test('/pricing: the rule about limits keeps what a paying customer bought and does not forbid changing a free allowance', opts, () => {
  const t = text(page());
  const rule = 'The limits on this page are the limits you subscribe under; the product will start checking them. If we later add a limit that is not on this page, or lower one, it applies to new paying customers only: what you bought, you keep. A free allowance is not something you buy: it may change, and we say so before it does.';
  assert.equal(t.split(rule).length - 1, 2, 'the rule is stated in the limits section and in the price question');
  assert.doesNotMatch(t, /If we ever add a limit, it applies to new customers only|we will publish it before it applies to anyone|is not set yet/);
});

test('/pricing: "What is free" promises only what is free and the licence sentence is not in it', opts, () => {
  const html = page();
  const section = html.match(/<h2>What is free<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no "What is free" section');
  assert.match(text(section), /The CLI is free and open source, and it stays that way/);
  assert.match(text(section), /unlimited private projects for you and unlimited public projects/);
  assert.doesNotMatch(text(section), /source-available/);
  assert.doesNotMatch(text(html), /What stays free/);
  assert.match(text(html), /The web UI is source-available\. Its licence will be announced\./);
});

test('/pricing: Business invitations are not seats, while AI has no unlimited promise and old tiers are gone', opts, () => {
  const t = text(page());
  assert.match(text(card(page(), 'business')), /7 monthly active users included · Invite without a seat cap/);
  assert.doesNotMatch(main(page()), /data-plan="team"|data-plan="company"|Up to \d+ contributors/);
  assert.doesNotMatch(text(page().match(/<h2>AI<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no AI section')), /unlimited/i);
  assert.doesNotMatch(t, /No paid tier|rug-pull|free for personal use/i);
  assert.match(t, /CLI is free and open source/);
  assert.match(t, /bring your own key|your own key/i);
  assert.doesNotMatch(t, /forever|10% to 50%/i, 'the old invitations range is gone');
});

test('/pricing: Pro and Business have unique native billing groups; Free and Enterprise have none', opts, () => {
  const html = page();
  for (const id of PAID) {
    const c = card(html, id);
    assert.match(c, new RegExp(`<fieldset class="switch-group">\\s*<legend class="sr-only">Billing period for ${planById(id).name}<\\/legend>\\s*<input[^>]*type="radio"[^>]*name="billing-${id}"[^>]*id="billing-${id}-monthly"[^>]*data-billing="monthly"[^>]*checked[^>]*>\\s*<input[^>]*type="radio"[^>]*name="billing-${id}"[^>]*id="billing-${id}-yearly"[^>]*data-billing="yearly"`));
  }
  assert.doesNotMatch(card(html, 'free'), /class="switch-group"|data-months-free/);
  assert.doesNotMatch(card(html, 'enterprise'), /class="switch-group"|data-months-free/);
  assert.match(html, /<title>Pricing — DataTug<\/title>/);
  const description = decode(html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '');
  assert.equal(description, pricingDescription());
  assert.ok(description.length > 60 && description.length < 200, `description is ${description.length} characters`);
  assert.doesNotMatch(html, /<meta name="robots"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, 'one h1');
});
