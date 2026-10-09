import assert from 'node:assert/strict';
import test from 'node:test';
import { BUDGET_MS, INTERVAL_MS, awaitLandingPricing } from '../scripts/await-landing-pricing.mjs';
import { landingPricing } from './landing-fixture.mjs';

const appPage = '<!doctype html><html lang="en"><head><title>DataTug</title></head><body><sneat-datatug-root></sneat-datatug-root></body></html>';
const html = (body, status = 200, type = 'text/html; charset=utf-8') => () => new Response(body, { status, headers: { 'content-type': type } });

/** A fake network and clock: a sequence of answers (a function, a Response factory, or an Error to throw), time moves only when the gate sleeps or an answer says it took time. */
function world(answers) {
  const w = { t: 0, requests: [], sleeps: [], logs: [] };
  w.now = () => w.t;
  w.sleep = async (ms) => { w.sleeps.push(ms); w.t += ms; };
  w.log = (line) => w.logs.push(line);
  w.fetchImpl = async (url, init) => {
    w.requests.push({ url: String(url), init });
    const answer = answers[Math.min(w.requests.length - 1, answers.length - 1)];
    if (answer instanceof Error) throw answer;
    return answer();
  };
  return w;
}
const run = (w, options = {}) => awaitLandingPricing({ fetchImpl: w.fetchImpl, now: w.now, sleep: w.sleep, log: w.log, ...options });

test('the timings: ten minutes in all, a try every fifteen seconds, twenty seconds for one request (the landing\'s deploy took up to about three minutes)', () => {
  assert.equal(BUDGET_MS, 600_000);
  assert.equal(INTERVAL_MS, 15_000);
  assert.ok(BUDGET_MS >= 3 * 3 * 60_000 / 2, 'at least 1.5 times the three minutes the landing\'s deploy took');
});

test('passes at once when the landing is already there in the expected state, asking the landing\'s pricing address without following redirects or using a cache', async () => {
  const w = world([html(landingPricing({ pro: 'open' }))]);
  const r = await run(w, { state: 'open' });
  assert.deepEqual({ ok: r.ok, attempts: r.attempts, waitedMs: r.waitedMs }, { ok: true, attempts: 1, waitedMs: 0 });
  assert.deepEqual(w.sleeps, []);
  assert.equal(w.requests[0].url, 'https://datatug.app/en/pricing/');
  assert.equal(w.requests[0].init.redirect, 'manual');
  assert.equal(w.requests[0].init.cache, 'no-store');
  assert.equal(w.requests[0].init.headers['cache-control'], 'no-cache');
});

test('waits while the address is still the app\'s page, then passes when the landing arrives', async () => {
  const w = world([html(appPage), html(appPage), html('nope', 404), html(landingPricing({ pro: 'open' }))]);
  const r = await run(w, { state: 'open' });
  assert.deepEqual({ ok: r.ok, attempts: r.attempts, waitedMs: r.waitedMs }, { ok: true, attempts: 4, waitedMs: 45_000 });
  assert.deepEqual(w.sleeps, [15_000, 15_000, 15_000]);
});

test('waits while the deployed landing is built with the other checkout state (the previous deploy), in both directions', async () => {
  for (const [old, wanted] of [['closed', 'open'], ['open', 'closed']]) {
    const w = world([html(landingPricing({ pro: old })), html(landingPricing({ pro: old })), html(landingPricing({ pro: wanted }))]);
    const r = await run(w, { state: wanted });
    assert.equal(r.ok, true, `${old} then ${wanted}`);
    assert.equal(r.attempts, 3);
    assert.match(w.logs[0], /built with checkout (closed|open)/);
  }
});

test('a request that fails or times out is a reason to ask again, not a crash', async () => {
  const w = world([new Error('connect ECONNRESET'), new Error('no answer'), html(landingPricing({ pro: 'closed' }))]);
  const r = await run(w, { state: 'closed' });
  assert.equal(r.ok, true);
  assert.equal(r.attempts, 3);
  assert.match(w.logs[0], /request failed: connect ECONNRESET/);
});

test('a request that never answers is aborted after the request limit', async () => {
  let aborted = false;
  const fetchImpl = (url, { signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => { aborted = true; reject(signal.reason); }));
  let t = 0;
  const r = await awaitLandingPricing({ state: 'open', fetchImpl, now: () => t, sleep: async (ms) => { t += ms; }, log: () => {}, requestTimeoutMs: 5, budgetMs: 1, intervalMs: 1 });
  assert.equal(aborted, true);
  assert.equal(r.ok, false);
  assert.match(r.reason, /request failed: no answer within 0s/);
});

test('gives up when the budget is spent: fails with the last reason, after ten minutes of trying and not one try more', async () => {
  const w = world([html(appPage)]);
  const r = await run(w, { state: 'open' });
  assert.equal(r.ok, false);
  assert.match(r.reason, /the app's page/);
  assert.equal(r.waitedMs, 600_000);
  assert.equal(r.attempts, 41); // at 0s, 15s, ... 600s
  assert.ok(w.sleeps.every((ms) => ms === 15_000));
  assert.equal(w.requests.length, 41);
});

test('when the landing arrives on the last try before the budget ends, the gate passes; one try later it would have failed', async () => {
  const answers = Array.from({ length: 40 }, () => html(appPage));
  const late = world([...answers, html(landingPricing({ pro: 'open' }))]);
  assert.equal((await run(late, { state: 'open' })).ok, true);
  const tooLate = world([...answers, html(appPage), html(landingPricing({ pro: 'open' }))]);
  assert.equal((await run(tooLate, { state: 'open' })).ok, false);
});

test('slow answers eat the budget: no try starts after the budget, and one try runs for no longer than the request limit (so the job ends within budget + 20s)', async () => {
  const starts = [];
  const w = world([async () => { starts.push(w.t); w.t += 19_000; return new Response(appPage, { headers: { 'content-type': 'text/html' } }); }]);
  const r = await run(w, { state: 'open' });
  assert.equal(r.ok, false);
  assert.ok(Math.max(...starts) <= 600_000, `the last try started at ${Math.max(...starts)}`);
  assert.ok(r.waitedMs <= 600_000 + 20_000, String(r.waitedMs));
  assert.equal(r.attempts, 18); // 34s per try: starts at 0, 34s, ... 578s; the next would start at 612s
});

test('the wrong checkout state fails the gate even when everything else is right (a live checkout must not be redirected to a page that disagrees with it)', async () => {
  const w = world([html(landingPricing({ pro: 'closed' }))]);
  const r = await run(w, { state: 'open', budgetMs: 30_000 });
  assert.equal(r.ok, false);
  assert.match(r.reason, /Pro monthly is unavailable, expected a link to https:\/\/datatug\.app\/subscribe\?plan=pro&period=monthly/);
});
