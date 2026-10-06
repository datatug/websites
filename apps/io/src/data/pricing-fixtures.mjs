// @ts-check
/**
 * The pricing states the real data does not have before launch, for the preview-only route
 * (src/pages/directions/pricing/[state].astro, built only with PREVIEW_ROUTES=1) and the tests that render it. They are
 * the real data with a subscribe address on this site set for every paid plan and period and the contact addresses set
 * (on the reserved .test domain), then, for `closed`, the launch offer closed, for `vat`, the VAT flag on, and for `invitations` and
 * `invitations-after` and `invitations-reopened`, the first-fill invitation milestone retained with the offer closed or reopened.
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

/** The launch offer open and the invitations flag off, whatever the real data says: the state the first states are pinned to, so flipping the real flags needs no test change. @type {Pricing} */
const OPEN_NO_INVITATIONS = { ...PRICING, founding: { ...PRICING.founding, open: true }, invitations: { ...PRICING.invitations, open: false } };

/** @type {Record<string, Pricing>} */
export const PRICING_STATES = {
  // USD addresses are deliberately staged: the cards must still refuse old EUR Pro checkout and unimplemented Business.
  linked: { ...OPEN_NO_INVITATIONS, subscribeAddresses, ...contacts },
  // Synthetic routing control only: the old EUR Pro rail may use a validated Pro address, never Business.
  'eur-link': { ...OPEN_NO_INVITATIONS, currency: '€', subscribeAddresses, ...contacts },
  // addresses set, launch offer closed: no launch block and no launch price
  closed: { ...PRICING, subscribeAddresses, founding: { ...PRICING.founding, open: false }, ...contacts },
  // the VAT flag on: the page says "Prices include VAT." and nothing else changes
  vat: { ...PRICING, vatIncluded: true },
  // Invitations on before the first active count of 30; the offer is displayed and a valid invited checkout can earn both grants.
  // (the addresses and contacts are those of `linked`, so the two pages differ by the invitations flag alone)
  invitations: { ...OPEN_NO_INVITATIONS, subscribeAddresses, ...contacts, invitations: { ...PRICING.invitations, open: true } },
  // The first active count of 30 is a sticky milestone independent of current offer availability.
  'invitations-after': { ...PRICING, founding: { ...PRICING.founding, open: false }, invitations: { ...PRICING.invitations, open: true, firstFilledAt: '2026-10-05T00:00:00Z' } },
  'invitations-reopened': { ...PRICING, founding: { ...PRICING.founding, open: true }, invitations: { ...PRICING.invitations, open: true, firstFilledAt: '2026-10-05T00:00:00Z' } },
};
