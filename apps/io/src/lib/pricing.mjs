// @ts-check
/**
 * The arithmetic of the pricing page, kept apart from the markup so the tests can read it without a build.
 * Money is whole cents (integers) throughout; a price is turned into text only at the last step.
 */
import { PRICING } from '../data/pricing.mjs';

/** @typedef {import('../data/pricing.mjs').Plan} Plan */
/** @typedef {import('../data/pricing.mjs').Period} Period */
/** @typedef {import('../data/pricing.mjs').Founding} Founding */
/** @typedef {import('../data/pricing.mjs').Pricing} Pricing */

/** @param {string} id @param {Pricing} [pricing] @returns {Plan} */
export function planById(id, pricing = PRICING) {
  const plan = pricing.plans.find((p) => p.id === id);
  if (!plan) throw new Error(`unknown plan ${id}`);
  return plan;
}

/** The list price of a plan for a period in cents, or null for a plan with no published price (Enterprise). @param {Plan} plan @param {Period} period @param {Pricing} [pricing] */
export function listCents(plan, period, pricing = PRICING) {
  if (plan.monthly === null) return null;
  return Math.round(plan.monthly * 100) * (period === 'yearly' ? pricing.yearlyMonthsBilled : 1);
}

/** Does the Founding offer cover this plan right now? @param {Plan} plan @param {Founding} [founding] */
export function foundingApplies(plan, founding = PRICING.founding) {
  return founding.open && plan.monthly !== null && founding.planIds.includes(plan.id);
}

/** The Founding price in cents: the list price less the percentage; null when the offer is closed or does not cover the plan. @param {Plan} plan @param {Period} period @param {Founding} [founding] */
export function foundingCents(plan, period, founding = PRICING.founding) {
  if (!foundingApplies(plan, founding)) return null;
  const list = listCents(plan, period);
  return list === null ? null : Math.round((list * (100 - founding.percentOff)) / 100);
}

/** "€19", "€9.50", "€1,990": whole euros without cents, otherwise two decimals. @param {number} cents @param {string} [currency] */
export function formatEuro(cents, currency = PRICING.currency) {
  const euros = Math.floor(cents / 100);
  const rest = cents % 100;
  const whole = String(euros).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${currency}${whole}${rest ? `.${String(rest).padStart(2, '0')}` : ''}`;
}

/**
 * The address of a plan's pay button, or null while there is none: an empty link, or anything but an https address,
 * is no link. While the Founding offer is open, and covers the plan, the promotion code is pre-filled in the address.
 * @param {string} planId @param {Period} period @param {Pricing} [pricing]
 */
export function payUrl(planId, period, pricing = PRICING) {
  const link = pricing.payLinks[planId]?.[period];
  if (!link) return null;
  let url;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const plan = planById(planId, pricing);
  if (foundingApplies(plan, pricing.founding)) url.searchParams.set('prefilled_promo_code', pricing.founding.promoCode);
  return url.toString();
}

/** The address of Enterprise enquiries, or null while none is set. @param {Pricing} [pricing] */
export function contactUrl(pricing = PRICING) {
  const link = pricing.enterpriseContact;
  if (!link) return null;
  try {
    const url = new URL(link);
    return url.protocol === 'https:' || url.protocol === 'mailto:' ? url.toString() : null;
  } catch {
    return null;
  }
}
