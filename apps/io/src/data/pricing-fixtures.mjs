// @ts-check
/**
 * The pricing states the real data does not have before launch, for the preview-only route
 * (src/pages/directions/pricing/[state].astro, built only with PREVIEW_ROUTES=1) and the tests that render it. They are
 * the real data with a subscribe address on this site set for every paid plan and period and the contact addresses set
 * (on the reserved .test domain), then, for `closed`, the Founding offer closed and, for `vat`, the VAT flag on.
 * A production build has no such page, and none of this is published.
 */
import { PRICING } from './pricing.mjs';

/** @typedef {import('./pricing.mjs').Pricing} Pricing */

/** A subscribe address: a path on this site (the Subscribe page of a later task) that names the plan and the period. @param {string} id @param {'monthly' | 'yearly'} period */
const address = (id, period) => `/subscribe/?plan=${id}&period=${period}`;

/** @type {Pricing['subscribeAddresses']} */
const subscribeAddresses = Object.fromEntries(
  Object.keys(PRICING.subscribeAddresses).map((id) => [id, { monthly: address(id, 'monthly'), yearly: address(id, 'yearly') }]),
);

const contacts = { enterpriseContact: 'mailto:enterprise@example.test', supportContact: 'mailto:support@example.test' };

/** @type {Record<string, Pricing>} */
export const PRICING_STATES = {
  // addresses set, Founding open: every paid button is a link to the Subscribe page
  linked: { ...PRICING, subscribeAddresses, ...contacts },
  // addresses set, Founding closed: no Founding block and no Founding price
  closed: { ...PRICING, subscribeAddresses, founding: { ...PRICING.founding, open: false }, ...contacts },
  // the VAT flag on: the page says "Prices include VAT." and nothing else changes
  vat: { ...PRICING, vatIncluded: true },
};
