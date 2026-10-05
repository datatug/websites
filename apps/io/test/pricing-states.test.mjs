/**
 * The pricing page in the states the real data does not have before launch: subscribe addresses set, the Founding offer
 * closed, and the VAT flag on (spec/features/website/pricing). They are rendered by the preview-only route /directions/pricing/<state>/, which a
 * production build does not have, so these tests run in a PREVIEW_ROUTES=1 build (the "pricing states" CI job) and skip
 * otherwise. They are what stays true on launch day: they need no change when a real subscribe address is set.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PRICING } from '../src/data/pricing.mjs';
import { PRICING_STATES } from '../src/data/pricing-fixtures.mjs';
import { contactUrl, foundingCents, formatEuro, listCents, planById, subscribeUrl, supportUrl } from '../src/lib/pricing.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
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
const PAID = ['pro', 'team', 'business', 'company'];
const PERIODS = ['monthly', 'yearly'];
const state = (name) => readFileSync(stateFile(name), 'utf8');

test('a preview page is not indexable and not in the sitemap', opts, () => {
  for (const s of Object.keys(PRICING_STATES)) assert.match(state(s), /<meta name="robots" content="noindex, nofollow"/, s);
  assert.doesNotMatch(readFileSync(join(dist, 'sitemap-0.xml'), 'utf8'), /directions/);
});

test('addresses set: every paid button is one link to exactly the address the data gives, in the same tab, with no promotion code', opts, () => {
  const html = state('linked');
  const pricing = PRICING_STATES.linked;
  assert.equal(pricing.founding.open, true);
  for (const id of PAID) {
    const tags = subscribeTags(card(html, id));
    assert.equal(tags.length, 2, `${id}: one button per period`);
    for (const period of PERIODS) {
      const [tag] = tags.filter((t) => t.tag.includes(`data-period="${period}"`));
      assert.equal(tag.name, 'a', `${id} ${period} is a link`);
      assert.match(tag.tag, /data-subscribe="available"/);
      const url = subscribeUrl(id, period, pricing);
      assert.equal(url, `/subscribe/?plan=${id}&period=${period}`, `${id} ${period}: a path on this site`);
      assert.equal(href(tag.tag), url);
      assert.doesNotMatch(tag.tag, /target=/);
    }
  }
  assert.doesNotMatch(html, /data-subscribe="unavailable"|Available at launch/, 'no disabled button is left');
  // the links in the page's content are exactly: the eight subscribe addresses, the Free button, and the two contact addresses
  const hrefs = [...main(html).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => decode(m[1])).sort();
  const expected = [...PAID.flatMap((id) => PERIODS.map((period) => subscribeUrl(id, period, pricing))), 'https://datatug.app', contactUrl(pricing), supportUrl(pricing)].sort();
  assert.equal(expected.length, 11);
  assert.deepEqual(hrefs, expected);
  assert.doesNotMatch(html, /promo_code|payment[-_ ]?link/i);
  assert.equal(href(card(html, 'enterprise').match(/<a\b[^>]*data-contact[^>]*>/)[0]), contactUrl(pricing));
  assert.match(html, new RegExp(`<a href="${supportUrl(pricing)}">support@example.test</a>`), 'a way to ask for a refund is on the page');
  assert.match(text(html), /Tell us what your organisation needs and we will say what we can do\./);
  assert.match(text(html), /How do I ask for a refund or a plan change\? Write to support@example\.test ?\./);
});

test('Founding closed: no Founding block, price or label; the list price is the only price; the rest of the cards is unchanged', opts, () => {
  const html = state('closed');
  const pricing = PRICING_STATES.closed;
  assert.equal(pricing.founding.open, false);
  assert.doesNotMatch(html, /data-founding|data-price="founding"|id="founding"/);
  assert.doesNotMatch(text(html), /Founding Customer:|First 50 accounts|first 50 accounts/i);
  const linked = state('linked');
  for (const id of PAID) {
    const c = card(html, id);
    for (const period of PERIODS) {
      const cents = listCents(planById(id), period);
      assert.deepEqual(priceText(c, 'list', period), { cents, shown: formatEuro(cents) }, `${id} ${period}: the list price, exactly`);
      assert.equal(priceText(c, 'founding', period), null);
      const [tag] = subscribeTags(c).filter((t) => t.tag.includes(`data-period="${period}"`));
      assert.equal(href(tag.tag), subscribeUrl(id, period, pricing));
    }
    // the card, less the Founding lines, is the card of the open state
    const strip = (x) => x.replace(/<p class="price-founding"[\s\S]*?<\/p>/g, '');
    assert.equal(strip(card(linked, id)), c, `${id}: the closed card differs from the open one only by the Founding lines`);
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
  const production = readFileSync(join(dist, 'pricing', 'index.html'), 'utf8');
  assert.ok(main(production).length > 10000, 'the production page is built in this preview build');
  assert.equal(main(html).replace(vatQuestion, ''), main(production).replace(vatQuestion, ''));
  assert.doesNotMatch(main(html).replace(vatQuestion, ''), /VAT/);
});
