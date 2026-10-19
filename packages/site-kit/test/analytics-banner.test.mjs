import assert from 'node:assert/strict';
import test from 'node:test';
import { makeEnv } from './analytics-fakes.mjs';
import { createConsent } from '../src/analytics/consent.ts';
import { bindBanner } from '../src/analytics/banner.ts';
import { mountAnalytics } from '../src/analytics/mount.ts';
import { reserveBannerSpace } from '../src/analytics/reserve.ts';

const ID = 'G-KG408HDWJX';

function button(log, name) {
  const handlers = [];
  return {
    hidden: false,
    focus: () => log.push(`focus:${name}`),
    addEventListener: (type, fn) => type === 'click' && handlers.push(fn),
    click: () => handlers.forEach((fn) => fn()),
  };
}

function setup(envOptions) {
  const f = makeEnv(envOptions);
  const log = [];
  const consent = createConsent(ID, f.env);
  consent.start();
  const banner = { hidden: true, focus: () => log.push('focus:banner') };
  const accept = button(log, 'accept');
  const reject = button(log, 'reject');
  const footer = button(log, 'footer');
  const privacy = button(log, 'privacy');
  bindBanner({ consent, banner, accept, reject, reopeners: [footer, privacy] });
  return { f, log, consent, banner, accept, reject, footer, privacy };
}

test('no stored choice: the banner is shown, and stays until a choice', () => {
  const s = setup();
  assert.equal(s.banner.hidden, false);
  assert.equal(s.f.appended.length, 0);
});

test('a stored choice keeps the banner closed', () => {
  assert.equal(setup({ stored: 'granted' }).banner.hidden, true);
  assert.equal(setup({ stored: 'denied' }).banner.hidden, true);
});

test('Accept closes the banner and loads the tag; Reject closes it and loads nothing', () => {
  const a = setup();
  a.accept.click();
  assert.equal(a.banner.hidden, true);
  assert.equal(a.f.appended.length, 1);
  const r = setup();
  r.reject.click();
  assert.equal(r.banner.hidden, true);
  assert.equal(r.f.appended.length, 0);
  assert.equal(r.f.store.get('datatug.analytics-consent.v1'), 'denied');
});

test('the footer and privacy-notice controls reopen the banner with the current choice still in effect', () => {
  const s = setup({ stored: 'granted' });
  s.footer.click();
  assert.equal(s.banner.hidden, false);
  assert.equal(s.consent.choice(), 'granted');
  assert.equal(s.f.appended.length, 1);
  assert.ok(s.log.includes('focus:banner'));
  // closes only on a choice; the choice withdraws consent
  s.reject.click();
  assert.equal(s.banner.hidden, true);
  assert.equal(s.consent.choice(), 'denied');
  assert.equal(s.log.at(-1), 'focus:footer', 'focus returns to the control that opened the banner');
  s.privacy.click();
  assert.equal(s.banner.hidden, false);
  s.accept.click();
  assert.equal(s.log.at(-1), 'focus:privacy');
});

test('a choice on a banner nobody opened puts focus on the main landmark, not back at the top of the page', () => {
  const f = makeEnv();
  const log = [];
  const consent = createConsent(ID, f.env);
  consent.start();
  const banner = { hidden: true, focus: () => log.push('focus:banner') };
  const accept = button(log, 'accept');
  const reject = button(log, 'reject');
  const footer = button(log, 'footer');
  bindBanner({ consent, banner, accept, reject, reopeners: [footer], fallback: { focus: () => log.push('focus:main') } });
  accept.click();
  assert.deepEqual(log, ['focus:main']);
  footer.click();
  reject.click();
  assert.equal(log.at(-1), 'focus:footer', 'a reopened banner still returns to its opener');
  // no landmark and no opener: nothing to focus, and nothing breaks
  const bare = setup();
  bare.accept.click();
  assert.deepEqual(bare.log, []);
});

test("a choice made in another tab closes this page's banner, or opens it when the choice is cleared", () => {
  const s = setup();
  s.f.otherTab('denied');
  assert.equal(s.banner.hidden, true);
  s.footer.click();
  assert.equal(s.banner.hidden, false);
  s.f.otherTab('granted');
  assert.equal(s.banner.hidden, true, 'the other tab answered the open question');
  s.f.otherTab(null, null);
  assert.equal(s.banner.hidden, false);
});

// --- mountAnalytics: finding the parts in a page -------------------------------------------------------------------

function page({ withBanner = true, id = ID, withAccept = true, withReject = true, reopeners = 1, withMain = true, height = 200 } = {}) {
  const log = [];
  const attributes = new Map();
  const main = { focus: (options) => log.push(`main:${JSON.stringify(options)}`), hasAttribute: (n) => attributes.has(n), setAttribute: (n, v) => attributes.set(n, v) };
  const parts = { '[data-consent-accept]': withAccept ? button(log, 'accept') : null, '[data-consent-reject]': withReject ? button(log, 'reject') : null };
  const banner = { hidden: true, focus() {}, dataset: { measurementId: id }, addEventListener() {}, querySelector: (sel) => parts[sel], getBoundingClientRect: () => ({ height }) };
  const openers = Array.from({ length: reopeners }, (_, i) => ({ ...button(log, `open${i}`), hidden: true }));
  const root = { querySelector: (sel) => (sel === 'main' ? (withMain ? main : null) : withBanner ? banner : null), querySelectorAll: () => openers };
  return { banner, parts, openers, root, log, attributes };
}

test('mountAnalytics wires a page that has a banner and an ID', () => {
  const f = makeEnv();
  const p = page();
  mountAnalytics(p.root, f.env);
  assert.equal(p.banner.hidden, false);
  assert.equal(f.storageListeners.length, 1);
  p.parts['[data-consent-accept]'].click();
  assert.equal(f.appended.length, 1);
  p.openers[0].click();
  assert.equal(p.banner.hidden, false);
});

test('mountAnalytics unhides the "Analytics choices" buttons (rendered hidden, for visitors without JavaScript) and returns focus to <main> after a first choice', () => {
  const p = page();
  assert.equal(p.openers[0].hidden, true);
  mountAnalytics(p.root, makeEnv().env);
  assert.equal(p.openers[0].hidden, false);
  p.parts['[data-consent-reject]'].click();
  assert.equal(p.attributes.get('tabindex'), '-1', 'a landmark that can take focus');
  assert.ok(p.log.includes('main:{"preventScroll":true}'), 'focus moves to main without scrolling the page');
  p.parts['[data-consent-accept]'].click();
  assert.equal(p.log.filter((l) => l.startsWith('main:')).length, 2);
  assert.equal(p.attributes.size, 1, 'tabindex is set once');
  const noMain = page({ withMain: false });
  mountAnalytics(noMain.root, makeEnv().env);
  noMain.parts['[data-consent-reject]'].click();
  assert.deepEqual(noMain.log.filter((l) => l.startsWith('main:')), []);
});

test('mountAnalytics reserves the measured height of the banner at the bottom of the page', () => {
  const heights = [];
  const observers = [];
  class FakeObserver {
    constructor(callback) {
      this.callback = callback;
      observers.push(this);
    }
    observe(target) {
      this.target = target;
    }
  }
  const p = page({ height: 333.2 });
  mountAnalytics(p.root, makeEnv().env, { setReserve: (px) => heights.push(px), Observer: FakeObserver });
  assert.deepEqual(heights, [334], 'rounded up, measured once the banner is shown');
  assert.equal(observers[0].target, p.banner, 'and re-measured when the banner changes size');
});

test('reserveBannerSpace follows the banner, keeps the last real height while it is hidden, and works without a ResizeObserver', () => {
  let height = 196;
  const seen = [];
  const banner = { getBoundingClientRect: () => ({ height }) };
  let notify;
  reserveBannerSpace(banner, (px) => seen.push(px), class { constructor(cb) { notify = cb; } observe() {} });
  height = 0;
  notify();
  height = 291.5;
  notify();
  assert.deepEqual(seen, [196, 292]);
  const alone = [];
  reserveBannerSpace(banner, (px) => alone.push(px));
  assert.deepEqual(alone, [292]);
});

test('mountAnalytics does nothing on a page with no banner, with no ID, or with a broken banner', () => {
  for (const options of [{ withBanner: false }, { id: null }, { id: '' }, { withAccept: false }, { withReject: false }]) {
    const f = makeEnv({ stored: 'granted' });
    const p = page(options);
    mountAnalytics(p.root, f.env);
    assert.equal(f.storageListeners.length, 0, JSON.stringify(options));
    assert.equal(f.appended.length, 0, JSON.stringify(options));
    assert.equal(p.banner.hidden, true, JSON.stringify(options));
  }
});

// --- the page script itself ----------------------------------------------------------------------------------------

test('the page script mounts the banner from the globals it finds', async () => {
  const f = makeEnv({ stored: 'granted' });
  const p = page();
  const saved = { window: globalThis.window, document: globalThis.document };
  globalThis.window = Object.assign(f.win, { localStorage: f.env.storage() });
  const styles = [];
  globalThis.document = Object.assign(Object.create(f.doc), p.root, { documentElement: { style: { setProperty: (name, value) => styles.push([name, value]) } } });
  const savedObserver = globalThis.ResizeObserver;
  globalThis.ResizeObserver = class { observe() {} };
  try {
    await import('../src/scripts/analytics-consent.ts');
  } finally {
    globalThis.window = saved.window;
    globalThis.document = saved.document;
    globalThis.ResizeObserver = savedObserver;
  }
  assert.deepEqual(styles, [['--dt-consent-h', '200px']], 'the banner height reaches the page as --dt-consent-h');
  assert.equal(f.appended.length, 1, 'a stored grant loads the tag when the page script runs');
  assert.equal(p.banner.hidden, true);
});
