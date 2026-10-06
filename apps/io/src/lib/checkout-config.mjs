// The default rail requires its deployment arm. A URL may select only the fixed,
// reviewed TEST profile; it cannot supply identities, origins or credentials.
import { TEST_CHECKOUT_PROFILE } from './checkout-test-profile.mjs';
import { PRICING } from '../data/pricing.mjs';
export const PRO_PLANS = Object.freeze({ monthly: 'datatug-pro-monthly', yearly: 'datatug-pro-annual' });

// The existing Pro catalogue and quote validator are EUR-only. The displayed
// currency must agree before the explicit deployment arm can open that rail.
export function checkoutConfig(env, displayedCurrency = PRICING.currency) {
  const apiOrigin = env.PUBLIC_DATATUG_API_ORIGIN ?? '';
  const planApiOrigin = env.PUBLIC_DATATUG_PLAN_API_ORIGIN ?? apiOrigin;
  const auth = {
    apiKey: env.PUBLIC_DATATUG_FIREBASE_API_KEY ?? '',
    authDomain: env.PUBLIC_DATATUG_FIREBASE_AUTH_DOMAIN ?? '',
    projectId: env.PUBLIC_DATATUG_FIREBASE_PROJECT_ID ?? '',
    appId: env.PUBLIC_DATATUG_FIREBASE_APP_ID ?? '',
  };
  const mode = env.PUBLIC_DATATUG_CHECKOUT_MODE;
  let api;
  let planApi;
  try {
    api = new URL(apiOrigin);
    planApi = new URL(planApiOrigin);
  } catch {
    return { enabled: false };
  }
  const safeOrigin = [api, planApi].every((url) => url.protocol === 'https:' && url.href === `${url.origin}/` && !url.username && !url.password);
  const validAuth = auth.apiKey && auth.authDomain === 'auth.sneat.co' && auth.projectId === 'sneat-eur3-1' && auth.appId;
  const enabled = displayedCurrency === '€' && env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED === 'true' && safeOrigin && Boolean(validAuth) && (mode === 'live' || mode === 'test');
  return enabled ? { enabled: true, apiOrigin: api.origin, planApiOrigin: planApi.origin, auth, mode } : { enabled: false };
}

export function selection(search) {
  const params = new URLSearchParams(search);
  const period = params.get('period');
  if (params.getAll('plan').length !== 1 || params.getAll('period').length !== 1 || params.get('plan') !== 'pro' || !Object.hasOwn(PRO_PLANS, period) || !checkoutChoice(search) || params.has('account') || params.has('coupon')) return null;
  return { period, plan: PRO_PLANS[period] };
}

export function returnSelection(search) {
  const params = new URLSearchParams(search);
  const mode = params.get('mode');
  const sessionId = params.get('session_id');
  if (!checkoutChoice(search, true) || params.getAll('mode').length !== 1 || params.getAll('session_id').length !== 1 || (mode !== 'test' && mode !== 'live') || !/^cs_(?:test_|live_)?[A-Za-z0-9_]+$/.test(sessionId ?? '') || params.has('account')) return null;
  if (sessionId.startsWith('cs_test_') && mode !== 'test') return null;
  if (sessionId.startsWith('cs_live_') && mode !== 'live') return null;
  return { mode, sessionId };
}

// Pricing/subscribe use the Chatwright entry convention. Return links instead
// carry the server's explicit mode; neither path permits ambiguous selectors.
export function checkoutChoice(search, returning = false) {
  const params = new URLSearchParams(search);
  if (params.getAll('checkout').length > 1 || params.getAll('mode').length > (returning ? 1 : 0)) return null;
  if (params.has('checkout') && params.get('checkout') !== 'test') return null;
  if (returning && params.has('mode') && params.get('mode') !== 'test' && params.get('mode') !== 'live') return null;
  if (params.has('checkout') && params.has('mode') && params.get('mode') !== 'test') return null;
  return { test: params.get('checkout') === 'test' || (returning && params.get('mode') === 'test') };
}

export function selectedCheckoutConfig(defaultConfig, search, returning = false) {
  const choice = checkoutChoice(search, returning);
  if (!choice) return { enabled: false };
  return choice.test ? TEST_CHECKOUT_PROFILE : defaultConfig;
}

export function pricingReturnUrl(period, mode) {
  const params = new URLSearchParams();
  if (period === 'monthly' || period === 'yearly') params.set('period', period);
  if (mode === 'test') params.set('checkout', 'test');
  return '/pricing/' + (params.size ? `?${params}` : '');
}
