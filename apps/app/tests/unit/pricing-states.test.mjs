/**
 * The pricing page in the states the real data does not have before launch: subscribe addresses set, the launch offer
 * closed, the VAT flag on, and the invitations flag on, with the offer open and closed (spec/features/website/pricing). They are rendered by the preview-only route /directions/pricing/<state>/, which a
 * production build does not have, so these tests run in a PREVIEW_ROUTES=1 build (the "pricing states" CI job) and skip
 * otherwise. They are what stays true on launch day: they need no change when a real subscribe address is set.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { appHomeUrl } from '@datatug/site-kit/ecosystem';
import { builtAppOrigin } from './app-origin.mjs';
import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { PRICING_STATES } from '../../src/data/pricing-fixtures.mjs';
import { contactUrl, foundingCents, formatMoney, listCents, planById, subscribeUrl, supportUrl } from '@datatug/site-kit/pricing/lib.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const dist = join(root, 'dist');
const filmId = (name) => readFileSync(join(root, 'src', 'data', 'videos.ts'), 'utf8').match(new RegExp(`export const ${name}: Video = \\{\\s*id: '([^']+)'`))[1];
const stateFile = (state) => join(dist, 'directions', 'pricing', state, 'index.html');
const present = existsSync(stateFile('linked'));
if (!present && process.env.PREVIEW_ROUTES === '1') throw new Error('the preview build has no /directions/pricing/ pages: build with PREVIEW_ROUTES=1 before running these tests');
const opts = { skip: present ? false : 'not a preview build (PREVIEW_ROUTES=1 pnpm build)' };

const decode = (s) => s.replace(/&amp;|&#38;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"');
/** The page's own content, without the layout's header and footer. */
const main = (html) => html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? assert.fail('no <main>');
const card = (html, id) => html.match(new RegExp(`<article class="plan[^"]*" data-plan="${id}"[\\s\\S]*?</article>`))?.[0] ?? assert.fail(`no card for ${id}`);
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const priceText = (c, kind, period) => {
  const m = c.match(new RegExp(`<strong data-price="${kind}" data-period="${period}" data-cents="(\\d+)">([^<]*)</strong>`));
  return m ? { cents: Number(m[1]), shown: m[2] } : null;
};
const subscribeTags = (c) => [...c.matchAll(/<(a|button)\b[^>]*data-subscribe="[a-z]+"[^>]*>/g)].map((m) => ({ tag: m[0], name: m[1] }));
const href = (tag) => {
  const m = tag.match(/\shref="([^"]*)"/);
  return m ? decode(m[1]) : null;
};
const PAID = ['pro', 'business'];
const PERIODS = ['monthly', 'yearly'];
const state = (name) => readFileSync(stateFile(name), 'utf8');

test('a preview page is not indexable and not in the sitemap', opts, () => {
  // the landing says noindex on every page until a build is made indexable (PUBLIC_SITE_INDEXABLE); a preview build is never deployed, and it has no sitemap to be left out of (the landing emits none yet)
  const indexable = !/<meta name="robots" content="noindex"/.test(readFileSync(join(dist, 'en', 'index.html'), 'utf8'));
  for (const s of Object.keys(PRICING_STATES)) if (!indexable) assert.match(state(s), /<meta name="robots" content="noindex"/, s);
  for (const f of readdirSync(dist).filter((f) => /^sitemap.*\.xml$/.test(f))) assert.doesNotMatch(readFileSync(join(dist, f), 'utf8'), /directions/, f);
});

test('staged EUR address links Pro to its account-bound route while Business remains unavailable', opts, () => {
  const html = state('linked');
  const pricing = PRICING_STATES.linked;
  assert.equal(pricing.founding.open, true, 'the fixture pins the launch offer open, whatever the real flag says');
  assert.equal(pricing.invitations.open, false, 'and the invitations flag off');
  assert.equal(pricing.currency, '€');
  for (const id of PAID) {
    const tags = subscribeTags(card(html, id));
    assert.equal(tags.length, 2, `${id}: one button per period`);
    for (const period of PERIODS) {
      const [tag] = tags.filter((t) => t.tag.includes(`data-period="${period}"`));
      if (id === 'pro') {
        assert.equal(tag.name, 'a');
        assert.match(tag.tag, /data-subscribe="available"/);
        assert.equal(href(tag.tag), subscribeUrl(id, period, pricing));
      } else {
        assert.equal(tag.name, 'button');
        assert.match(tag.tag, /data-subscribe="unavailable"[^>]*disabled/);
        assert.equal(href(tag.tag), null);
      }
    }
  }
  // Only Pro's account-bound addresses, Free and contact links, and the pricing film are present.
  const hrefs = [...main(html).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => decode(m[1])).sort();
  const expected = [appHomeUrl(builtAppOrigin(dist)), 'https://github.com/datatug/ai-plugin', contactUrl(pricing), supportUrl(pricing), `https://youtu.be/${filmId('PRICING_FILM_EN')}`, ...PERIODS.map((period) => subscribeUrl('pro', period, pricing))].sort();
  assert.equal(expected.length, 7);
  assert.deepEqual(hrefs, expected);
  assert.doesNotMatch(html, /promo_code|payment[-_ ]?link/i);
  assert.equal(href(card(html, 'enterprise').match(/<a\b[^>]*data-contact[^>]*>/)[0]), contactUrl(pricing));
  assert.match(html, new RegExp(`<a href="${supportUrl(pricing)}">support@example.test</a>`), 'a way to ask for a refund is on the page');
  assert.match(text(html), /Tell us what your organisation needs and we will say what we can do\./);
  assert.match(text(html), /How do I ask for a refund or a plan change\? Write to support@example\.test ?\./);
});

test('launch offer closed: no launch block, price or label; the list price is the only price; the rest of the cards is unchanged', opts, () => {
  const html = state('closed');
  const pricing = PRICING_STATES.closed;
  assert.equal(pricing.founding.open, false);
  assert.doesNotMatch(html, /data-founding|data-price="founding"|id="founding"/);
  assert.doesNotMatch(text(html), /Launch offer:|Launch offer \(first|first 30 customers|Founding/);
  const linked = state('linked');
  for (const id of PAID) {
    const c = card(html, id);
    for (const period of PERIODS) {
      const cents = listCents(planById(id), period);
      assert.deepEqual(priceText(c, 'list', period), { cents, shown: formatMoney(cents) }, `${id} ${period}: the list price, exactly`);
      assert.equal(priceText(c, 'founding', period), null);
      const [tag] = subscribeTags(c).filter((t) => t.tag.includes(`data-period="${period}"`));
      assert.equal(href(tag.tag), id === 'pro' ? subscribeUrl(id, period, pricing) : null);
    }
    // the card, less the launch lines, is the card of the open state
    const strip = (x) => x.replace(/<div class="price-founding"[\s\S]*?<\/p><\/div>/g, '');
    assert.equal(strip(card(linked, id)), c, `${id}: the closed card differs from the open one only by the launch lines`);
  }
  assert.equal(foundingCents(planById('pro'), 'monthly', pricing), null);
});

test('VAT on: the page says "Prices include VAT." in its questions and says it nowhere else, and nothing else changes; the real data says it only when its own flag is on', opts, () => {
  const html = state('vat');
  assert.equal(PRICING_STATES.vat.vatIncluded, true);
  const t = text(html);
  assert.match(t, /What about VAT\? Prices include VAT\./);
  assert.equal((t.match(/VAT/g) ?? []).length, 2, 'the question and its one sentence');
  // the other states are built from the real data, so they follow its flag
  assert.equal(PRICING_STATES.linked.vatIncluded, PRICING.vatIncluded);
  assert.equal(/VAT/.test(text(state('linked'))), PRICING.vatIncluded);
  // the flag changes the questions and nothing else: the page's content, less the VAT question, is the content of the production page of this same build, less its VAT question if its flag is on
  const vatQuestion = '<div class="faq-item"><h3>What about VAT?</h3><p>Prices include VAT.</p></div>';
  assert.equal(main(html).split(vatQuestion).length - 1, 1, 'the VAT question is in the page once');
  const production = readFileSync(join(dist, 'en', 'pricing', 'index.html'), 'utf8');
  assert.ok(main(production).length > 10000, 'the production page is built in this preview build');
  assert.equal(main(html).replace(vatQuestion, ''), main(production).replace(vatQuestion, ''));
  assert.doesNotMatch(main(html).replace(vatQuestion, ''), /VAT/);
});

/** The invitations section as text, from its heading to the end of its section. */
const invitationsSection = (html) => text(html.match(/<h2>Invitations<\/h2>[\s\S]*?<\/section>/)?.[0] ?? assert.fail('no Invitations section'));

test('invitations off: no section or disabled placeholder appears', opts, () => {
  const html = state('linked');
  const t = text(html);
  const inv = PRICING_STATES.linked.invitations;
  assert.equal(inv.open, false);
  assert.doesNotMatch(html, /<section id="invitations"/);
  assert.doesNotMatch(t.replace(/Coming soon/g, ''), /\bcoming\b/i);
  for (const sentence of [inv.ask, inv.give, inv.giveAfterFirstFill, inv.credit, inv.noAdd, inv.afterYears]) assert.ok(!t.includes(sentence), `off: "${sentence}" is not on the page`);
  assert.doesNotMatch(t, /Came with an invitation/);
  assert.doesNotMatch(t, /\bforever\b|\bfor ever\b|10% to 50%/i);
  assert.doesNotMatch(html, /class="founding"|data-early-access/);
  assert.match(html, /Launch price details for Pro monthly/);
  assert.match(t, /Who gets the launch price\? The offer is available while fewer than 30 DataTug base subscriptions are active, and reopens if that count falls\. Each subscription counts separately/);
});

test('invitations on before the first active count of 30: the three-year invitations say when they open', opts, () => {
  const html = state('invitations');
  const t = text(html);
  const pricing = PRICING_STATES.invitations;
  assert.equal(pricing.invitations.open, true);
  assert.equal(pricing.founding.open, true);
  assert.equal(
    invitationsSection(html).trim(),
    'Invitations Know a DataTug customer? Ask them for an invitation: 50% off for a year, 40% off for two years or 30% off for three. Every paying customer has invitations to give: one at 50% for a year and two at 40% for two years from the first day. Three at 30% for three years open once DataTug reaches 30 active paying customers. When your friend stays, you get their first two months as credit. For a 40% invitation it is one month, for a 30% one half a month. Discounts do not add up: you always get the largest one you hold.',
  );
  assert.match(t, /Can I use an invitation and a launch discount\? Yes, if your checkout qualifies for both/);
  assert.doesNotMatch(t.replace(/Coming soon/g, ''), /\bcoming\b/i);
  assert.doesNotMatch(t, /\bforever\b|\bfor ever\b|10% to 50%/i, 'no invitation discount is for ever');
  // the answer about "for life" says what happens when an invitation's years end
  assert.match(t, /When the years of an invitation end, you pay the list price of the day, unless you hold a launch-offer place\./);
  // the invitations flag changes the invitations section and the two FAQ answers tied to it.
  const strip = (x) => x
    .replace(/<div class="faq-item"><h3>Can I use an invitation and a launch discount\?<\/h3>[\s\S]*?<\/div>/, '')
    .replace(/<section id="invitations"[^>]*>[\s\S]*?<\/section>/, '')
    .replace(` ${pricing.invitations.afterYears}`, '');
  assert.equal(strip(main(html)), strip(main(state('linked'))));
});

test('invitations on after the first active count of 30: three-year invitations stay open while the founding offer is closed', opts, () => {
  const html = state('invitations-after');
  const t = text(html);
  const pricing = PRICING_STATES['invitations-after'];
  assert.equal(pricing.founding.open, false);
  assert.equal(pricing.invitations.open, true);
  assert.ok(pricing.invitations.firstFilledAt);
  assert.match(invitationsSection(html), /Every paying customer has invitations to give: one at 50% for a year, two at 40% for two years and three at 30% for three years\. When your friend stays/);
  assert.doesNotMatch(t, /once DataTug reaches 30 active paying customers|Can I use an invitation and a launch discount/);
  assert.doesNotMatch(html, /data-founding|data-price="founding"/);
  assert.match(t, /Discounts do not add up: you always get the largest one you hold\./);
});

test('founding offer reopens when active buyers fall below 30 without closing three-year invitations', opts, () => {
  const html = state('invitations-reopened');
  const pricing = PRICING_STATES['invitations-reopened'];
  assert.equal(pricing.founding.open, true);
  assert.ok(pricing.invitations.firstFilledAt);
  assert.match(invitationsSection(html), /three at 30% for three years\. When your friend stays/);
  assert.match(text(html), /Who gets the launch price\? The offer is available while fewer than 30 DataTug base subscriptions are active, and reopens if that count falls\. Each subscription counts separately/);
  assert.match(html, /data-founding-line/);
  assert.doesNotMatch(invitationsSection(html), /once DataTug reaches 30 active paying customers/);
});
