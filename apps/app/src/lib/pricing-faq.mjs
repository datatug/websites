// @ts-check
/**
 * The Questions on /en/pricing/, derived from the pricing data so the visible FAQ and the FAQPage JSON-LD use one text.
 * Business purchase stays off at launch (BUSINESS_COMING_SOON): https://github.com/datatug/websites/issues/289
 */
import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { joinNames, paidPlans, supportUrl } from '@datatug/site-kit/pricing/lib.mjs';
import { deployedBusinessCheckoutUrl } from '@datatug/site-kit/pricing/checkout-handoff.mjs';

/** Business purchase stays off at launch. The plan cards and the FAQ share this switch. */
export const BUSINESS_COMING_SOON = true;

/** The limit sentence in the limits list and in the price-change answer. */
export const pricingLimitsRule = 'Each plan includes the limits shown here. If we later add a limit that is not on this page, or lower one, it applies to new paying customers only: what you bought, you keep. A free allowance is not something you buy: it may change, and we say so before it does.';

/**
 * @param {import('@datatug/site-kit/pricing/data.mjs').Pricing} pricing
 * @param {Record<string, unknown> | undefined} env
 * @param {string} [appUrl]
 */
export function isBusinessCheckoutEnabled(pricing, env, appUrl) {
  return !BUSINESS_COMING_SOON && pricing === PRICING && pricing.currency === '€' && deployedBusinessCheckoutUrl(env, 'monthly', appUrl) !== null;
}

/**
 * The questions the page renders, in order, before the support question.
 * @param {import('@datatug/site-kit/pricing/data.mjs').Pricing} pricing
 * @param {{ businessCheckoutEnabled?: boolean }} [options]
 * @returns {{ q: string, a: string }[]}
 */
export function pricingQuestions(pricing, { businessCheckoutEnabled = false } = {}) {
  const { founding, invitations, limits } = pricing;
  const percent = `${founding.percentOff}%`;
  const paidList = joinNames(paidPlans(pricing).map((plan) => plan.name), 'or');
  /** @type {{ q: string, a: string }[]} */
  const questions = [
    {
      q: 'What does “for life” mean?',
      a: `A percentage off, such as the launch offer’s ${percent}, applies to the base price of ${paidList} on the day of each charge while your qualifying paid plan continues. Business usage, prepaid active-user capacity and optional Space SSO do not receive this discount. It follows you when you change covered base plan or billing period. It ends when your qualifying paid plan ends; any returning-customer terms are confirmed before a new purchase. If we rename or replace a plan, your percentage moves to its replacement. If we withdraw the hosted product, we give notice, and the percentage ends with the product.${invitations.open ? ` ${invitations.afterYears}` : ''}`,
    },
    {
      q: 'What happens if the price changes?',
      a: `A percentage off follows the list price. If the list price rises, the same percentage comes off the new price. If a list price changes, we tell you before your next renewal. ${pricingLimitsRule}`,
    },
    {
      q: 'Can I change plan?',
      a: `For now, ask us to change your plan or billing period. ${businessCheckoutEnabled ? 'Business purchases start by signing in and paying; choose an eligible existing business space or create one after payment.' : 'The Business purchase and usage-billing journey is not available yet.'} We will confirm the timing and price before any change.${founding.open ? ' A qualifying launch percentage follows a covered base price, never Business usage, prepaid capacity or optional SSO.' : ''}`,
    },
    {
      q: 'Is there a money-back guarantee?',
      a: `For Pro and Business base subscriptions, ask within ${pricing.guaranteeDays} days of your first payment for a full refund of that first base payment, monthly or annual. A full base refund ends the affected paid access immediately. Usage charges, prepaid capacity and SSO have separate refund terms.`,
    },
    {
      q: `What happens if I cancel after ${pricing.guaranteeDays} days?`,
      a: 'For monthly Pro or Business base subscriptions, cancellation stops renewal and access continues through the paid month. A latest-month refund may be offered as a goodwill exception; it is not automatic. For annual base subscriptions, cancellation ends the affected paid access immediately and refunds the unused paid term at the annual rate you actually paid, including any discount. Usage charges, prepaid capacity and SSO have separate terms.',
    },
    {
      q: 'How can people work on projects?',
      a: `Every plan allows unlimited owner-only private projects and unlimited public projects, with no plan cap on public-project editors. Pro adds ${limits.proProtectedProjects} invite-only shared projects with up to ${limits.proProtectedUsers} authenticated users each, including the owner; every user counts regardless of role. Sneat Space permissions govern access, editing and saving in cloud projects. GitHub-hosted writes require both GitHub permissions and DataTug Space and service checks. Pro's included AI is for the owner alone.`,
    },
  ];
  if (founding.open) questions.unshift({
    q: 'Who gets the launch price?',
    a: `The offer is available while fewer than ${founding.places} DataTug base subscriptions are active, and reopens if that count falls. Each subscription counts separately: Pro belongs to your personal space, and each Business subscription belongs to its business space. If you pay for two Business spaces, both can qualify for their own discount. An existing launch discount remains while that qualifying base subscription continues. It does not discount Business usage, prepaid capacity or optional Space SSO. We confirm eligibility and the final price at checkout.`,
  });
  if (invitations.open && founding.open) questions.splice(1, 0, {
    q: 'Can I use an invitation and a launch discount?',
    a: `Yes, if your checkout qualifies for both. The largest active discount applies first; you keep the ${percent} launch discount after an invitation's years end while your paid plan continues.`,
  });
  if (pricing.vatIncluded) questions.push({ q: 'What about VAT?', a: 'Prices include VAT.' });
  return questions;
}

/**
 * The support question the page renders as a link, or null while no support address is set.
 * `a` is the visible sentence, with the address as text.
 * @param {import('@datatug/site-kit/pricing/data.mjs').Pricing} pricing
 * @returns {{ q: string, a: string, href: string } | null}
 */
export function pricingSupportQuestion(pricing) {
  const href = supportUrl(pricing);
  if (!href) return null;
  return {
    q: 'How do I ask for a refund or a plan change?',
    a: `Write to ${href.replace(/^mailto:/, '')}.`,
    href,
  };
}

/**
 * Every question rendered on the page, including support when an address is set.
 * @param {import('@datatug/site-kit/pricing/data.mjs').Pricing} pricing
 * @param {{ businessCheckoutEnabled?: boolean }} [options]
 * @returns {{ q: string, a: string }[]}
 */
export function pricingFaqItems(pricing, options) {
  const items = pricingQuestions(pricing, options);
  const support = pricingSupportQuestion(pricing);
  if (support) items.push({ q: support.q, a: support.a });
  return items;
}
