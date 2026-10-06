// Only imported by the non-public checkout-test build. This module must never
// appear in a production bundle. It has no fetch, Firebase or Stripe path.
export const FAKE_CHECKOUT_ADAPTER = 'non-public-checkout-test-build';

export function fixtureAuth() {
  let user = null;
  let observer = () => {};
  return {
    observe(callback) { observer = callback; queueMicrotask(() => observer(user)); return () => { observer = () => {}; }; },
    async signIn() { user = { id: 'fixture-buyer', email: 'buyer@example.invalid' }; observer(user); },
    async signOut() { user = null; observer(null); },
    async token() { return user ? 'fixture-token' : null; },
  };
}

export function fixtureApi(mode) {
  return {
    config: async () => ({ site: 'datatug', mode, publishableKey: mode === 'live' ? 'pk_live_fixture' : 'pk_test_fixture', plans: [
      { id: 'datatug-pro-monthly', accountRequired: true, accountKind: 'personal', taxIncluded: true },
      { id: 'datatug-pro-annual', accountRequired: true, accountKind: 'personal', taxIncluded: true },
    ] }),
    session: async (plan) => {
      const yearly = plan === 'datatug-pro-annual';
      return { sessionId: `cs_${mode}_fixture`, clientSecret: `cs_${mode}_fixture_secret_fixture`, mode, accountId: 'fixture-personal', accountKind: 'personal', amount: { currency: 'eur', list: yearly ? 19000 : 1900, due: yearly ? 9500 : 950, taxIncluded: true }, appliedDiscount: { kind: 'invitation', percentOff: 50, duration: 'repeating', durationMonths: 12 }, offer: { id: 'launch', applied: false, reserved: true, percentOff: 30, duration: 'forever', left: 1 } };
    },
    status: async () => ({ mode, status: 'complete', plan: 'datatug-pro-annual', ready: true }),
    plan: async () => ({ payer: 'personal', accountId: 'fixture-personal', plan: 'pro', effectivePlan: 'pro', status: 'active' }),
  };
}

export function fixtureProvider(mode = 'live') {
  return { async mount({ element }) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Simulate completed payment — local test fixture';
    button.addEventListener('click', () => { location.href = `/pricing/return/?mode=${mode}&session_id=cs_${mode}_fixture`; });
    element.append(button);
    return { destroy() { button.remove(); } };
  } };
}
