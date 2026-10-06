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

/** Does the launch offer (the data key is still `founding`) cover this plan right now? @param {Plan} plan @param {Founding} [founding] */
export function foundingApplies(plan, founding = PRICING.founding) {
  return founding.open && plan.monthly !== null && founding.planIds.includes(plan.id);
}

/** The launch-offer price in cents: the list price (of the data given) less the percentage; null when the offer is closed or does not cover the plan. @param {Plan} plan @param {Period} period @param {Pricing} [pricing] */
export function foundingCents(plan, period, pricing = PRICING) {
  const { founding } = pricing;
  if (!foundingApplies(plan, founding)) return null;
  const list = listCents(plan, period, pricing);
  return list === null ? null : Math.round((list * (100 - founding.percentOff)) / 100);
}

/** "€19", "€9.50", "€1,990": whole units without cents, otherwise two decimals. @param {number} cents @param {string} [currency] */
export function formatMoney(cents, currency = PRICING.currency) {
  const units = Math.floor(cents / 100);
  const rest = cents % 100;
  const whole = String(units).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${currency}${whole}${rest ? `.${String(rest).padStart(2, '0')}` : ''}`;
}

/** Illustrative Business charges, with annual prepaid capacity kept separate from monthly overage.
 * @param {number} activeUsers @param {number} [prepaidUsers] @param {Pricing} [pricing]
 */
export function businessUsageCents(activeUsers, prepaidUsers = 0, pricing = PRICING) {
  if (!Number.isSafeInteger(activeUsers) || activeUsers < 0 || !Number.isSafeInteger(prepaidUsers) || prepaidUsers < 0) throw new RangeError('invalid active or prepaid users');
  const { includedMau, additionalMonthly, additionalAnnualPrepaid } = pricing.businessUsage;
  if (![includedMau, additionalMonthly, additionalAnnualPrepaid].every((n) => Number.isSafeInteger(n) && n >= 0)) throw new RangeError('invalid Business usage configuration');
  const coveredUsers = includedMau + prepaidUsers;
  const overageUsers = Math.max(0, activeUsers - coveredUsers);
  const monthlyOverageCents = overageUsers * additionalMonthly * 100;
  const annualPrepaidCents = prepaidUsers * additionalAnnualPrepaid * 100;
  if (![coveredUsers, overageUsers, monthlyOverageCents, annualPrepaidCents].every(Number.isSafeInteger)) throw new RangeError('Business usage calculation overflow');
  return {
    coveredUsers,
    overageUsers,
    monthlyOverageCents,
    annualPrepaidCents,
  };
}

/**
 * The address of a plan's Subscribe button, or null while there is none. An address is used only when it is a path on this
 * site (one "/" first, so "//host" and "/\\host" are refused) or an https address on one of `pricing.subscribeHosts` with no
 * login and no port. Anything else (empty, http, another host, a look-alike host, junk) is no address, so a mistyped or wrong
 * one never becomes a live button. A path on this site is returned as a path.
 * @param {string} planId @param {Period} period @param {Pricing} [pricing]
 */
export function subscribeUrl(planId, period, pricing = PRICING) {
  const address = pricing.subscribeAddresses[planId]?.[period];
  if (!address) return null;
  try {
    if (address.startsWith('/')) {
      const url = new URL(address, pricing.siteOrigin);
      return url.origin === pricing.siteOrigin ? `${url.pathname}${url.search}${url.hash}` : null;
    }
    const url = new URL(address);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    return pricing.subscribeHosts.includes(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}

/** The "N months free" of yearly billing, derived from the months a year is billed. @param {Pricing} [pricing] */
export function monthsFree(pricing = PRICING) {
  return 12 - pricing.yearlyMonthsBilled;
}

/** Join the names of the currently priced paid plans. @param {string[]} names @param {'and' | 'or'} [word] */
export function joinNames(names, word = 'and') {
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} ${word} ${names[names.length - 1]}` : (names[0] ?? '');
}

/** The names of the plans with a published price other than zero: the paid plans a customer can subscribe to. @param {Pricing} [pricing] */
export function paidPlans(pricing = PRICING) {
  return pricing.plans.filter((p) => p.monthly !== null && p.monthly > 0);
}

/** The description of the page for search, built from the data so a changed plan, percentage or period shows in it. @param {Pricing} [pricing] */
export function pricingDescription(pricing = PRICING) {
  const names = joinNames(paidPlans(pricing).map((p) => p.name));
  const offer = pricing.founding.open ? `; ${pricing.founding.percentOff}% off eligible base subscriptions at checkout` : '';
  return `DataTug pricing: free, open-source CLI; ${names} base plans, ${monthsFree(pricing)} months free yearly. Business usage extra${offer}.`;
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
