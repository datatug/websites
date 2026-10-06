// Checkout is deliberately closed in every build unless deployment supplies all
// public identities and an explicit arm. Query parameters never configure it.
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
  if (params.getAll('plan').length !== 1 || params.getAll('period').length !== 1 || params.get('plan') !== 'pro' || !Object.hasOwn(PRO_PLANS, period) || params.has('mode') || params.has('account') || params.has('coupon')) return null;
  return { period, plan: PRO_PLANS[period] };
}

export function returnSelection(search) {
  const params = new URLSearchParams(search);
  const mode = params.get('mode');
  const sessionId = params.get('session_id');
  if (params.getAll('mode').length !== 1 || params.getAll('session_id').length !== 1 || (mode !== 'test' && mode !== 'live') || !/^cs_(?:test_|live_)?[A-Za-z0-9_]+$/.test(sessionId ?? '') || params.has('account')) return null;
  if (sessionId.startsWith('cs_test_') && mode !== 'test') return null;
  if (sessionId.startsWith('cs_live_') && mode !== 'live') return null;
  return { mode, sessionId };
}
