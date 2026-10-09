import { checkoutChoice, returnSelection, selection } from './checkout-config.mjs';

const app = 'https://datatug.app';
/** Fixed destination and closed query allowlist: never relay tokens or origins. */
export function checkoutHandoff(search, returning = false) {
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
  return `${app}${returning ? '/pricing/return' : '/subscribe'}?${params}`;
}

export function proCheckoutUrl(period, test = false) {
  return checkoutHandoff(`?plan=pro&period=${encodeURIComponent(period)}${test ? '&checkout=test' : ''}`);
}

/** The live website rail opens only when its deployment variable is exactly `1`. */
export function deployedProCheckoutUrl(env, period) {
  if (env?.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED !== '1') return null;
  return proCheckoutUrl(period);
}
