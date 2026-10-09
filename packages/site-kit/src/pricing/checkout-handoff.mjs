import { DOORS } from '../ecosystem.ts';
import { checkoutChoice, returnSelection, selection } from './checkout-config.mjs';

/**
 * The checkout's addresses on the app. The destination is fixed (`https://datatug.app`, DOORS.app) unless a caller passes another origin: the pricing page
 * on datatug.app passes its build's app origin (PUBLIC_DATATUG_APP_URL, https://datatug.app by default), so that a local build, whose app runs on another
 * origin, still leads to its own app. datatug.io's hand-off pages (`/subscribe`, `/pricing/return`) pass nothing and keep the fixed destination.
 * Only the origin can differ: the path (`/subscribe`, `/pricing/return`) and the closed query allowlist are the same for every caller.
 */
/** @param {string} app */
const origin = (app) => String(app).replace(/\/+$/, '');

/**
 * Fixed destination and closed query allowlist: never relay tokens or origins.
 * @param {string} search @param {boolean} [returning] @param {string} [app] the app's origin (default DOORS.app)
 * @returns {string | null}
 */
export function checkoutHandoff(search, returning = false, app = DOORS.app) {
  const chosen = returning ? returnSelection(search) : selection(search);
  if (!chosen) return null;
  const params = new URLSearchParams();
  if (returning) {
    params.set('mode', chosen.mode);
    params.set('session_id', chosen.sessionId);
  } else {
    params.set('plan', 'pro');
    params.set('period', chosen.period);
    if (checkoutChoice(search)?.test) params.set('checkout', 'test');
  }
  return `${origin(app)}${returning ? '/pricing/return' : '/subscribe'}?${params}`;
}

/** @param {string} period @param {boolean} [test] @param {string} [app] @returns {string | null} */
export function proCheckoutUrl(period, test = false, app = DOORS.app) {
  return checkoutHandoff(`?plan=pro&period=${encodeURIComponent(period)}${test ? '&checkout=test' : ''}`, false, app);
}

/** The live website rail opens only when its deployment variable is exactly `1`. @param {Record<string, unknown> | undefined} env @param {string} period @param {string} [app] @returns {string | null} */
export function deployedProCheckoutUrl(env, period, app = DOORS.app) {
  if (env?.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED !== '1') return null;
  return proCheckoutUrl(period, false, app);
}
