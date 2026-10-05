// @ts-check
/**
 * The pricing states the real data does not have before launch, for the preview-only route
 * (src/pages/directions/pricing/[state].astro, built only with PREVIEW_ROUTES=1) and the tests that render it. They are
 * the real data with payment links and contact addresses set (all on example hosts of a test provider) and, for
 * `closed`, the Founding offer closed. A production build has no such page, and none of this is published.
 */
import { PRICING } from './pricing.mjs';

/** @typedef {import('./pricing.mjs').Pricing} Pricing */

/** A pay link on the allowed payment host, one per paid plan and period, with a path that names it. @param {string} id @param {'monthly' | 'yearly'} period */
const link = (id, period) => `https://${PRICING.payHosts[0]}/test_${id}_${period}`;

/** @type {Pricing['payLinks']} */
const payLinks = Object.fromEntries(
  Object.keys(PRICING.payLinks).map((id) => [id, { monthly: link(id, 'monthly'), yearly: link(id, 'yearly') }]),
);

/** @type {Record<string, Pricing>} */
export const PRICING_STATES = {
  // links set, Founding open: every paid button is an address, with the promotion code pre-filled
  linked: { ...PRICING, payLinks, enterpriseContact: 'mailto:enterprise@example.test', supportContact: 'mailto:support@example.test' },
  // links set, Founding closed: no Founding block, no Founding price, no promotion code anywhere
  closed: { ...PRICING, payLinks, founding: { ...PRICING.founding, open: false }, enterpriseContact: 'mailto:enterprise@example.test', supportContact: 'mailto:support@example.test' },
};
