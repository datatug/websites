import assert from 'node:assert/strict';
import test from 'node:test';
import { makeEnv } from './analytics-fakes.mjs';
import { createConsent } from '../src/analytics/consent.ts';
import { bindBanner } from '../src/analytics/banner.ts';
import { mountAnalytics } from '../src/analytics/mount.ts';
import { trackOpenMenu, OPEN_MENUS } from '../src/analytics/menu.ts';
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

test('a choice made in another tab while focus is in this banner moves focus to the main landmark instead of dropping it on <body>', () => {
  const f = makeEnv();
  const log = [];
  const consent = createConsent(ID, f.env);
  consent.start();
  const banner = { hidden: true, focus: () => log.push('focus:banner') };
  let inside = true;
  const footer = button(log, 'footer');
  bindBanner({ consent, banner, accept: button(log, 'accept'), reject: button(log, 'reject'), reopeners: [footer], fallback: { focus: () => log.push('focus:main') }, focusInside: () => inside });
  f.otherTab('granted');
  assert.equal(banner.hidden, true);
  assert.deepEqual(log, ['focus:main']);
  // focus somewhere else (the visitor was reading the page): left alone
  footer.click();
  log.length = 0;
  inside = false;
  f.otherTab('denied');
  assert.deepEqual(log, []);
  // the other tab cleared the choice: the banner stays open, so focus stays where it is
  inside = true;
  f.otherTab(null, null);
  assert.equal(banner.hidden, false);
  assert.deepEqual(log, []);
  // no landmark: nothing to focus, and nothing breaks
  const bare = makeEnv();
  const consent2 = createConsent(ID, bare.env);
  consent2.start();
  bindBanner({ consent: consent2, banner: { hidden: true, focus() {} }, accept: button([], 'a'), reject: button([], 'r'), reopeners: [], focusInside: () => true });
  bare.otherTab('granted');
});

test('a choice that throws (storage blocked) does not make this page deaf to choices made in other tabs', () => {
  const f = makeEnv();
  const log = [];
  const consent = createConsent(ID, f.env);
  consent.start();
  const banner = { hidden: true, focus() {} };
  const accept = button(log, 'accept');
  const boom = { ...consent, accept: () => { throw new Error('SecurityError'); } };
  bindBanner({ consent: { ...consent, accept: boom.accept, subscribe: (fn) => consent.subscribe(fn) }, banner, accept, reject: button(log, 'reject'), reopeners: [] });
  assert.throws(() => accept.click(), /SecurityError/);
  f.otherTab('denied');
  assert.equal(banner.hidden, true, 'the other tab answered the open question');
});

test('the open-menu watch says whether a menu is on screen: open and displayed, not merely open', () => {
  const shown = [];
  let changed;
  const open = { getClientRects: () => [{}] };
  const openButNotDisplayed = { getClientRects: () => [] };
  let panels = [open];
  trackOpenMenu({ panels: () => panels, setShown: (v) => shown.push(v), onChange: (refresh) => (changed = refresh) });
  assert.deepEqual(shown, [true], 'checked once when the page loads');
  panels = [openButNotDisplayed];
  changed();
  assert.deepEqual(shown, [true, false], "the window grew past the menu's breakpoint: the menu is display:none, the banner comes back");
  panels = [];
  changed();
  panels = [openButNotDisplayed, open];
  changed();
  assert.deepEqual(shown, [true, false, false, true]);
  assert.match(OPEN_MENUS, /\.mobile-nav\[open\] nav/);
  assert.match(OPEN_MENUS, /\.dt-mobile-menu\[data-open='true'\]/);
});

// --- mountAnalytics: finding the parts in a page -------------------------------------------------------------------

function page({ withBanner = true, id = ID, withAccept = true, withReject = true, reopeners = 1, withMain = true, height = 200 } = {}) {
  const log = [];
  const attributes = new Map();
  const main = { focus: (options) => log.push(`main:${JSON.stringify(options)}`), hasAttribute: (n) => attributes.has(n), setAttribute: (n, v) => attributes.set(n, v) };
  const parts = { '[data-consent-accept]': withAccept ? button(log, 'accept') : null, '[data-consent-reject]': withReject ? button(log, 'reject') : null };
  const banner = { hidden: true, focus() {}, dataset: { measurementId: id }, contains: (node) => node === 'in-banner', addEventListener() {}, querySelector: (sel) => parts[sel], getBoundingClientRect: () => ({ height }) };
  const openers = Array.from({ length: reopeners }, (_, i) => ({ ...button(log, `open${i}`), hidden: true }));
  const root = { activeElement: 'in-banner', querySelector: (sel) => (sel === 'main' ? (withMain ? main : null) : withBanner ? banner : null), querySelectorAll: () => openers };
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

test('mountAnalytics hands the open-menu watch to the page, and a choice made elsewhere while focus is in the banner lands on <main>', () => {
  const f = makeEnv();
  const p = page();
  const shown = [];
  mountAnalytics(p.root, f.env, { setReserve() {}, menu: { panels: () => [{ getClientRects: () => [{}] }], setShown: (v) => shown.push(v), onChange() {} } });
  assert.deepEqual(shown, [true]);
  f.otherTab('denied');
  assert.equal(p.banner.hidden, true);
  assert.ok(p.log.includes('main:{"preventScroll":true}'));
  // focus elsewhere in the page: nothing moves
  const q = page();
  q.root.activeElement = 'elsewhere';
  const g = makeEnv();
  mountAnalytics(q.root, g.env, { setReserve() {} });
  g.otherTab('denied');
  assert.deepEqual(q.log.filter((l) => l.startsWith('main:')), []);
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
  const attrs = [];
  const resizeListeners = [];
  const addListener = f.win.addEventListener;
  f.win.addEventListener = (type, fn) => (type === 'resize' ? resizeListeners.push(fn) : addListener(type, fn));
  let menus = [];
  const watched = [];
  const pageDocument = globalThis.document = Object.assign(Object.create(f.doc), p.root, {
    querySelectorAll: (selector) => (selector === OPEN_MENUS ? menus : []),
    documentElement: { style: { setProperty: (name, value) => styles.push([name, value]) }, toggleAttribute: (name, on) => attrs.push([name, on]) },
  });
  const savedObserver = globalThis.ResizeObserver;
  const savedMutation = globalThis.MutationObserver;
  globalThis.ResizeObserver = class { observe() {} };
  globalThis.MutationObserver = class { constructor(cb) { this.cb = cb; watched.push(this); } observe(target, options) { this.options = options; } };
  try {
    await import('../src/scripts/analytics-consent.ts');
  } finally {
    globalThis.window = saved.window;
    globalThis.document = saved.document;
    globalThis.ResizeObserver = savedObserver;
    globalThis.MutationObserver = savedMutation;
  }
  assert.deepEqual(styles, [['--dt-consent-h', '200px']], 'the banner height reaches the page as --dt-consent-h');
  assert.equal(f.appended.length, 1, 'a stored grant loads the tag when the page script runs');
  assert.equal(p.banner.hidden, true);
  // the menu watch: checked at load, again on a resize and when a menu's open attribute changes
  assert.deepEqual(attrs, [['data-dt-menu-shown', false]]);
  assert.deepEqual(watched[0].options, { subtree: true, attributes: true, attributeFilter: ['open', 'data-open'] });
  const ambient = { document: globalThis.document };
  globalThis.document = pageDocument;
  menus = [{ getClientRects: () => [{}] }];
  watched[0].cb();
  assert.deepEqual(attrs.at(-1), ['data-dt-menu-shown', true]);
  menus = [{ getClientRects: () => [] }];
  resizeListeners[0]();
  globalThis.document = ambient.document;
  assert.deepEqual(attrs.at(-1), ['data-dt-menu-shown', false], 'a menu left open across a resize past its breakpoint no longer hides the banner');
});
