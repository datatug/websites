/**
 * How a deploy reads the landing's pricing page, https://datatug.app/en/pricing/ (apps/app, deploy-app.yml), from outside: used by datatug.io's gate before it deploys
 * (apps/io/scripts/await-landing-pricing.mjs) and its smoke test, and by the landing's own smoke test and tests. One reading, so that the gate and the landing agree on what
 * "open" and "closed" look like.
 *
 * "Is that page there" is not "does the address answer": the app answers 200 with its own page on every path it does not know, so a landing that has not
 * been deployed yet looks like a page. This module reads the page: the landing's pricing page has its title and, for each billing period, a Pro and a
 * Business control, and (the part that matters for money) Pro's Subscribe is in the state the deploy expects: a link to the checkout, with the exact
 * address datatug.io's own page opened before the page moved (derived from the one source in packages/site-kit, whose tests pin the literals), or no
 * link at all.
 *
 * No dependencies, no network, no clock: callers inject them.
 */
import { PRICING_URL } from '../ecosystem.ts';
import { businessCheckoutUrl, proCheckoutUrl } from './checkout-handoff.mjs';

export { PRICING_URL };

/** The root element of the app's page; nothing on the landing has it. */
export const APP_ROOT = '<sneat-datatug-root';
export const PRICING_TITLE = 'Pricing — DataTug';
export const PERIODS = ['monthly', 'yearly'];

/**
 * The deployment's checkout variable (repository variable DATATUG_PRO_CHECKOUT_ENABLED) as the state it asks for: '1' is open, '0' is closed, anything else
 * (unset, empty, 'true', ' 1') is no answer, and the gate fails rather than guess: the landing's own deploy refuses the same values.
 * @param {string | undefined} value @returns {'open' | 'closed'}
 */
export function expectedState(value, variable = 'DATATUG_PRO_CHECKOUT_ENABLED') {
  if (value === '1') return 'open';
  if (value === '0') return 'closed';
  throw new Error(`${variable} must be exactly 0 or 1, got ${value === undefined ? '(unset)' : JSON.stringify(value)}`);
}

/**
 * The checkout controls of a pricing page: for each element that carries `data-subscribe` and `data-plan`, its tag, plan, period, availability, address and whether
 * it is disabled. Scripts and comments are ignored (the same reading apps/app/scripts/post-deploy-smoke.mjs makes of its own build).
 * @param {string} html
 */
export function checkoutControls(html) {
  const controls = [];
  for (const [, tag, attrText] of html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>/g, ' ').matchAll(/<(a|button)\b([^>]*)>/g)) {
    const attrs = Object.fromEntries([...attrText.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2] ?? '']));
    if (attrs['data-subscribe'] && attrs['data-plan']) {
      controls.push({ plan: attrs['data-plan'], period: attrs['data-period'] ?? '', tag, availability: attrs['data-subscribe'], href: (attrs.href ?? '').replaceAll('&amp;', '&'), disabled: Object.hasOwn(attrs, 'disabled') });
    }
  }
  return controls;
}

/**
 * Is this response the LANDING's pricing page, and (with `state`) is Pro's Subscribe in that state? '' when it is, otherwise what is wrong.
 * @param {{ status: number, type?: string, body?: string }} response
 * @param {'open' | 'closed'} [state] Pro deployment state; omit to check only the page identity
 * @param {'open' | 'closed'} [businessState] Business deployment state, independently checked
 */
export function pricingPageProblem({ status, type = '', body = '' }, state, businessState) {
  if (status !== 200) return `status ${status}`;
  if (!/text\/html/i.test(type)) return `type ${type || '(none)'}, not HTML`;
  if (body.includes(APP_ROOT)) return 'the app\'s page, not the landing\'s pricing page (the landing is not deployed at this address yet)';
  if (!body.includes(`<title>${PRICING_TITLE}</title>`)) return `HTML without the title "${PRICING_TITLE}" (not the landing's pricing page)`;
  const controls = checkoutControls(body);
  for (const plan of ['pro', 'business']) {
    for (const period of PERIODS) {
      const n = controls.filter((c) => c.plan === plan && c.period === period).length;
      if (n !== 1) return `${n} ${plan} ${period} checkout controls, expected exactly 1 (not the landing's pricing page)`;
    }
  }
  for (const [plan, expected] of [['pro', state], ['business', businessState]]) {
    if (expected === undefined) continue;
    const name = plan === 'pro' ? 'Pro' : 'Business';
    for (const period of PERIODS) {
      const control = controls.find((c) => c.plan === plan && c.period === period);
      if (expected === 'open') {
        const want = plan === 'pro' ? proCheckoutUrl(period) : businessCheckoutUrl(period);
        if (control.tag !== 'a' || control.availability !== 'available' || control.disabled || control.href !== want) {
          return `${name} ${period} is ${control.availability === 'available' ? `a ${control.tag} to ${control.href}` : 'unavailable'}, expected a link to ${want} (the deployed landing was built with checkout closed)`;
        }
      } else if (control.availability === 'available' || control.href !== '' || !control.disabled) {
        return `${name} ${period} is open (${control.tag} to ${control.href || '(no address)'}), expected closed (the deployed landing was built with checkout open)`;
      }
    }
  }
  return '';
}
