/**
 * The switch for live payments, as deploy-app.yml's verify job reads it (scripts/checkout-state.mjs): exactly 0 or 1, nothing else, and what the build holds is written
 * down. The real command line is run as a child process with a controlled environment (no network, nothing built or deployed).
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { run } from '../../scripts/checkout-state.mjs';

const script = fileURLToPath(new URL('../../scripts/checkout-state.mjs', import.meta.url));
const dist = fileURLToPath(new URL('../../dist/en/pricing/index.html', import.meta.url));
const OPEN = { monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly', yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly' };
const page = (open) => `<!doctype html><html lang="en"><head><title>Pricing — DataTug</title></head><body>${['pro', 'business'].flatMap((plan) => ['monthly', 'yearly'].map((period) => (plan === 'pro' && open
  ? `<a href="${OPEN[period].replace('&', '&amp;')}" data-subscribe="available" data-plan="pro" data-period="${period}">Subscribe</a>`
  : `<button data-subscribe="unavailable" data-plan="${plan}" data-period="${period}" disabled>Unavailable</button>`))).join('')}</body></html>`;

/** The command line, with the variable set as given (undefined: not in the environment at all) and a file for the job summary. */
function cli(command, variable) {
  const summaryFile = join(mkdtempSync(join(tmpdir(), 'checkout-state-')), 'summary.md');
  writeFileSync(summaryFile, '');
  const env = { PATH: process.env.PATH, GITHUB_STEP_SUMMARY: summaryFile };
  if (variable !== undefined) env.DATATUG_PRO_CHECKOUT_ENABLED = variable;
  const r = spawnSync(process.execPath, [script, command], { env, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr, summary: readFileSync(summaryFile, 'utf8') };
}

test('expect: 0 and 1 pass and are written to the job summary', () => {
  const one = cli('expect', '1');
  assert.equal(one.code, 0, one.err);
  assert.match(one.summary, /asks for the checkout to be \*\*open\*\*/);
  const zero = cli('expect', '0');
  assert.equal(zero.code, 0, zero.err);
  assert.match(zero.summary, /asks for the checkout to be \*\*closed\*\*/);
});

test('expect: unset, empty and every other value fail, say so in the log and in the job summary, and nothing is built', () => {
  for (const value of [undefined, '', ' ', 'true', 'false', 'TRUE', ' 1', '1 ', '01', '2', 'yes', 'on', '1\n']) {
    const r = cli('expect', value);
    assert.equal(r.code, 1, `${JSON.stringify(value)} must fail`);
    assert.match(r.err, /must be exactly 0 or 1, got /, JSON.stringify(value));
    assert.match(r.err, value === undefined ? /\(unset\)/ : /got "/);
    assert.match(r.summary, /must be exactly 0 or 1/);
    assert.match(r.summary, /nothing was built/);
  }
});

test('built: passes when the built page has Pro in the state the variable asks for, and writes the addresses to the summary', () => {
  const read = (open) => ({ readPage: () => page(open) });
  let summary = '';
  const sink = { summary: (t) => { summary += t; } };
  assert.deepEqual(run('built', '1', { ...read(true), ...sink }).ok, true);
  assert.match(summary, /Expected \*\*open\*\*/);
  assert.match(summary, /- Pro monthly: a link to `https:\/\/datatug\.app\/subscribe\?plan=pro&period=monthly`/);
  assert.match(summary, /- Pro yearly: a link to `https:\/\/datatug\.app\/subscribe\?plan=pro&period=yearly`/);
  summary = '';
  assert.deepEqual(run('built', '0', { ...read(false), ...sink }).ok, true);
  assert.match(summary, /Expected \*\*closed\*\*/);
  assert.match(summary, /- Pro monthly: not available \(no link\)/);
});

test('built: fails when the build is in the other state, or the variable is not 0 or 1, or there is no build', () => {
  const sink = { summary: () => {} };
  const open = run('built', '0', { readPage: () => page(true), ...sink });
  assert.equal(open.ok, false);
  assert.match(open.message, /does not match the variable \(closed\).*Pro monthly is open/);
  const closed = run('built', '1', { readPage: () => page(false), ...sink });
  assert.equal(closed.ok, false);
  assert.match(closed.message, /does not match the variable \(open\).*Pro monthly is unavailable/);
  assert.equal(run('built', undefined, { readPage: () => page(true), ...sink }).ok, false);
  assert.match(run('built', '1', { readPage: () => undefined, ...sink }).message, /no built pricing page/);
  assert.equal(run('built', '1', { readPage: () => '<html lang="en"><title>DataTug</title><sneat-datatug-root></sneat-datatug-root></html>', ...sink }).ok, false);
  assert.match(run('nonsense', '1', sink).message, /unknown command/);
});

test('the build in this working tree is in the state its own build variable says (when there is a build)', { skip: existsSync(dist) ? false : 'dist/ not built' }, () => {
  const variable = process.env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED === '1' ? '1' : '0';
  const r = run('built', variable, { summary: () => {} });
  assert.equal(r.ok, true, r.message);
});


test('Business verification checks its own exact arm, both catalogue URLs and independent Pro state', () => {
  const businessPage = page(false).replace(/<button data-subscribe="unavailable" data-plan="business" data-period="(monthly|yearly)" disabled>Unavailable<\/button>/g, (_, period) => `<a href="https://datatug.app/business/checkout?planID=datatug-business-usage-${period === 'yearly' ? 'annual' : 'monthly'}" data-subscribe="available" data-plan="business" data-period="${period}">Subscribe</a>`);
  const options = { plan: 'Business', readPage: () => businessPage };
  assert.equal(run('built', '1', options).ok, true);
  assert.equal(run('built', '0', options).ok, false);
  assert.equal(run('built', '1', { ...options, readPage: () => page(true) }).ok, false);
  assert.equal(run('built', '1', { ...options, readPage: () => businessPage.replace('usage-annual', 'usage-monthly') }).ok, false);
  for (const value of [undefined, '', 'true', ' 1', 1]) assert.equal(run('expect', value, options).ok, false, String(value));
});
