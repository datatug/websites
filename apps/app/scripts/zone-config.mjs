/**
 * What the zone rules (scripts/zone-rules.mjs) and the smoke test (scripts/post-deploy-smoke.mjs) must agree on, in one place so that a
 * rule and the check that notices its loss cannot drift apart. Plain data, no imports.
 */
export const APP_HOST = 'datatug.app';
export const WWW_HOST = 'www.datatug.app';

/**
 * The pages of datatug.io that datatug.app redirects to `/en/<name>/`, with or without the trailing slash. ONE constant: `'pricing'` joined
 * it when the pricing page moved here (2026-10-09, one word); `apply pages` then creates its rule and the smoke test's `--pages-redirects`
 * checks it, with no other change. (`/pricing/return` stays an application route: a rule matches the exact path only.)
 */
export const PAGES = ['terms', 'privacy', 'compare', 'pricing'];

/**
 * demo.datatug.app: a vanity address for the live demo (founder 2026-10-23). The rule `demo:redirect` sends every request on it to DEMO_TARGET,
 * query string kept (the path is not carried over: the demo has one entry address). The target is the app's short opening address `/demo/start` (founder
 * 2026-10-24): bare `/demo` is now the landing's demo page, and the vanity address should open the demo itself. Changing it is `apply demo` again (the rule is
 * updated in place) and the smoke test's `--demo` follows this constant.
 */
export const DEMO_HOST = 'demo.datatug.app';
export const DEMO_TARGET = `https://${APP_HOST}/demo/start`;
