#!/usr/bin/env node
/**
 * The gate before datatug.io deploys (.github/workflows/deploy-io.yml, job `gate`): waits until https://datatug.app/en/pricing/ is the landing's pricing page,
 * with Pro's Subscribe in the state this deploy expects, and fails otherwise. A failed gate means datatug.io is not deployed: /pricing/ keeps serving the page
 * it serves now.
 *
 * Why: this deploy turns datatug.io/pricing/ into a redirect to that address. The landing is deployed by another workflow (deploy-app.yml) that a push
 * can start at the same time, and it takes a few minutes (up to ~3 after its verify job). Until it has finished, the address is the APP's page or a page
 * built with the other checkout state, and a redirect to it would send buyers of a live checkout to the wrong place.
 *
 *   DATATUG_PRO_CHECKOUT_ENABLED=1 node scripts/await-landing-pricing.mjs [url]
 *
 * The state is the repository variable DATATUG_PRO_CHECKOUT_ENABLED (exactly 1 or 0; the variable the landing is built from). It is read here as the expectation
 * only: datatug.io's build does not see it.
 */
import { fileURLToPath } from 'node:url';
import { PRICING_URL, expectedState, pricingPageProblem } from '../../../packages/site-kit/src/pricing/landing-page.mjs';

/** The budget (the landing's deploy took up to ~3 minutes after its verify job), the pause between tries, and the limit of one request. */
export const BUDGET_MS = 10 * 60_000;
export const INTERVAL_MS = 15_000;
export const REQUEST_TIMEOUT_MS = 20_000;

/**
 * Ask for the page until it is right or the budget is spent. Never throws for a failed request (a failed request is a reason to ask again).
 * `fetchImpl`, `now` and `sleep` are injected so that the clock and the network are the caller's.
 * @returns {Promise<{ ok: boolean, attempts: number, waitedMs: number, reason: string }>}
 */
export async function awaitLandingPricing({ state, url = PRICING_URL, fetchImpl = fetch, now = Date.now, sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)), budgetMs = BUDGET_MS, intervalMs = INTERVAL_MS, requestTimeoutMs = REQUEST_TIMEOUT_MS, log = console.log } = {}) {
  const started = now();
  let attempts = 0;
  let reason = '';
  for (;;) {
    attempts++;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error(`no answer within ${Math.round(requestTimeoutMs / 1000)}s`)), requestTimeoutMs);
    try {
      const res = await fetchImpl(url, { redirect: 'manual', cache: 'no-store', signal: controller.signal, headers: { 'user-agent': 'datatug-io-deploy-gate', 'cache-control': 'no-cache' } });
      reason = pricingPageProblem({ status: res.status, type: res.headers.get('content-type') ?? '', body: await res.text() }, state);
    } catch (e) {
      reason = `request failed: ${e instanceof Error ? e.message : e}`;
    } finally {
      clearTimeout(timer);
    }
    const waitedMs = now() - started;
    if (reason === '') {
      log(`ok   attempt ${attempts}, ${Math.round(waitedMs / 1000)}s: ${url} is the landing's pricing page with checkout ${state}`);
      return { ok: true, attempts, waitedMs, reason };
    }
    log(`wait attempt ${attempts}, ${Math.round(waitedMs / 1000)}s: ${reason}`);
    // no further try that could not finish inside the budget
    if (waitedMs + intervalMs > budgetMs) return { ok: false, attempts, waitedMs, reason };
    await sleep(intervalMs);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let state;
  try {
    state = expectedState(process.env.DATATUG_PRO_CHECKOUT_ENABLED);
  } catch (e) {
    console.error(`FAIL ${e.message}`);
    process.exit(1);
  }
  const url = process.argv[2] ?? PRICING_URL;
  console.log(`waiting for ${url} to be the landing's pricing page with checkout ${state} (up to ${BUDGET_MS / 60_000} minutes, every ${INTERVAL_MS / 1000}s)`);
  const result = await awaitLandingPricing({ state, url });
  if (!result.ok) {
    console.error(`FAIL after ${result.attempts} attempts and ${Math.round(result.waitedMs / 1000)}s: ${result.reason}`);
    console.error('datatug.io was not deployed. Deploy the landing (deploy-app.yml) with the same DATATUG_PRO_CHECKOUT_ENABLED, then run this workflow again.');
    process.exit(1);
  }
}
