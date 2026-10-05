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

/** The Founding price in cents: the list price (of the data given) less the percentage; null when the offer is closed or does not cover the plan. @param {Plan} plan @param {Period} period @param {Pricing} [pricing] */
export function foundingCents(plan, period, pricing = PRICING) {
  const { founding } = pricing;
  if (!foundingApplies(plan, founding)) return null;
  const list = listCents(plan, period, pricing);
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
 * The address of a plan's pay button, or null while there is none: an empty link, anything but an https address, an
 * address with a login or a port, or a host that is not one of the payment provider's (`pricing.payHosts`) is no link,
 * so a mistyped or wrong address never becomes a live Subscribe button. While the Founding offer is open, and covers
 * the plan, the promotion code is pre-filled in the address.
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
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
  if (!pricing.payHosts.includes(url.hostname)) return null;
  const plan = planById(planId, pricing);
  // the code is the offer's to give: a pasted link that carries one loses it unless the offer is open and covers the plan
  url.searchParams.delete('prefilled_promo_code');
  if (foundingApplies(plan, pricing.founding)) url.searchParams.set('prefilled_promo_code', pricing.founding.promoCode);
  return url.toString();
}

/** The "N months free" of yearly billing, derived from the months a year is billed. @param {Pricing} [pricing] */
export function monthsFree(pricing = PRICING) {
  return 12 - pricing.yearlyMonthsBilled;
}

/** "Pro, Team, Business and Company". @param {string[]} names */
export function joinNames(names) {
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : (names[0] ?? '');
}

/** The names of the plans with a published price other than zero: the paid plans a customer can subscribe to. @param {Pricing} [pricing] */
export function paidPlans(pricing = PRICING) {
  return pricing.plans.filter((p) => p.monthly !== null && p.monthly > 0);
}

/** The description of the page for search, built from the data so a changed plan, percentage or period shows in it. @param {Pricing} [pricing] */
export function pricingDescription(pricing = PRICING) {
  const names = joinNames(paidPlans(pricing).map((p) => p.name));
  const offer = pricing.founding.open ? `, and ${pricing.founding.percentOff}% off for Founding Customers` : '';
  return `DataTug pricing: the CLI is free and open source. ${names} plans, ${monthsFree(pricing)} months free on yearly billing${offer}.`;
}

/** An https address (no login) or a mailto: address with someone in it, for a person to write to (Enterprise enquiries, refunds, plan changes), or null while none is set. @param {string} link */
export function contactAddress(link) {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (url.protocol === 'https:') return url.username || url.password ? null : url.toString();
    if (url.protocol === 'mailto:') return url.pathname.trim() ? url.toString() : null;
    return null;
  } catch {
    return null;
  }
}

/** The address of Enterprise enquiries, or null while none is set. @param {Pricing} [pricing] */
export function contactUrl(pricing = PRICING) {
  return contactAddress(pricing.enterpriseContact);
}

/** The address for refunds and plan changes, or null while none is set. @param {Pricing} [pricing] */
export function supportUrl(pricing = PRICING) {
  return contactAddress(pricing.supportContact);
}
