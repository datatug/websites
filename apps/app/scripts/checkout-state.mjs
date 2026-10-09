#!/usr/bin/env node
/**
 * The live Pro checkout is switched by ONE repository variable, DATATUG_PRO_CHECKOUT_ENABLED, that the deploy turns into a build variable
 * (PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED). This script is how deploy-app.yml's verify job makes that switch deliberate and visible. It reads the variable from
 * the environment (never from the command line), and:
 *
 *   node scripts/checkout-state.mjs expect   BEFORE anything is built: fails unless the variable is exactly 0 or 1. Unset, empty or anything else
 *                                             would build the page with checkout closed (the expression writes 1 only for 1) without anyone having decided
 *                                             that, and a checkout that is live today would close silently. Writes the expected state to the job summary.
 *   node scripts/checkout-state.mjs built    AFTER the build: reads the built pricing page (dist/en/pricing/index.html) and fails unless Pro's Subscribe is in the
 *                                             state the variable asks for. Writes what the build contains (the addresses Pro opens, or that it is closed) to the
 *                                             job summary, so that a person reading the run sees what is about to be deployed.
 *
 * The summary is $GITHUB_STEP_SUMMARY when set, otherwise the output. No dependencies.
 */
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { checkoutControls, expectedState, pricingPageProblem } from '../../../packages/site-kit/src/pricing/landing-page.mjs';

const DIST_PAGE = fileURLToPath(new URL('../dist/en/pricing/index.html', import.meta.url));

/** The summary of an expectation. */
export function expectSummary(state) {
  return `### Pro checkout\n\nThe repository variable DATATUG_PRO_CHECKOUT_ENABLED asks for the checkout to be **${state}** (${state === 'open' ? 'Pro\'s Subscribe is a link to the checkout' : 'Pro\'s Subscribe is not available'}).\n`;
}

/** What the built page holds, as lines for the summary. */
export function builtSummary(html, state) {
  const lines = checkoutControls(html)
    .filter((c) => c.plan === 'pro')
    .sort((a, b) => a.period.localeCompare(b.period))
    .map((c) => `- Pro ${c.period}: ${c.availability === 'available' && !c.disabled ? `a link to \`${c.href}\`` : 'not available (no link)'}`);
  return `### Pro checkout in this build\n\nExpected **${state}**. The built pricing page has:\n\n${lines.join('\n')}\n`;
}

/**
 * Run a command. Returns { ok, message } where message goes to the log (and, on failure, is the reason); `summary(text)` receives the job summary.
 * @param {'expect' | 'built'} command @param {string | undefined} variable @param {{ summary?: (text: string) => void, readPage?: () => string | undefined }} [io]
 */
export function run(command, variable, { summary = () => {}, readPage = () => (existsSync(DIST_PAGE) ? readFileSync(DIST_PAGE, 'utf8') : undefined) } = {}) {
  let state;
  try {
    state = expectedState(variable);
  } catch (e) {
    summary(`### Pro checkout\n\n**${e.message}.** Set the repository variable DATATUG_PRO_CHECKOUT_ENABLED to 1 (checkout open) or 0 (closed); nothing was built.\n`);
    return { ok: false, message: e.message };
  }
  if (command === 'expect') {
    summary(expectSummary(state));
    return { ok: true, message: `the checkout is expected ${state}` };
  }
  if (command !== 'built') return { ok: false, message: `unknown command ${JSON.stringify(command)} (expect or built)` };
  const html = readPage();
  if (html === undefined) return { ok: false, message: 'no built pricing page (dist/en/pricing/index.html): build the site first' };
  summary(builtSummary(html, state));
  const problem = pricingPageProblem({ status: 200, type: 'text/html', body: html }, state);
  return problem ? { ok: false, message: `the built pricing page does not match the variable (${state}): ${problem}` } : { ok: true, message: `the built pricing page has Pro's checkout ${state}, as the variable asks` };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const summary = (text) => (process.env.GITHUB_STEP_SUMMARY ? appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`) : console.log(text));
  const result = run(process.argv[2], process.env.DATATUG_PRO_CHECKOUT_ENABLED, { summary });
  if (!result.ok) {
    console.error(`FAIL ${result.message}`);
    process.exit(1);
  }
  console.log(result.message);
}
