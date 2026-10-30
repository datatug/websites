import assert from 'node:assert/strict';
import test from 'node:test';
import { makeEnv } from './analytics-fakes.mjs';
import { createConsent } from '../src/analytics/consent.ts';
import { bindBanner } from '../src/analytics/banner.ts';
import { mountAnalytics } from '../src/analytics/mount.ts';
import { trackOpenMenu, OPEN_MENUS } from '../src/analytics/menu.ts';
import { reserveBannerSpace } from '../src/analytics/reserve.ts';
import { keepFocusClear, CLEARANCE, WATCH_FRAMES, SETTLE_FRAMES, CORRECTIONS } from '../src/analytics/focus.ts';

const ID = 'G-KG408HDWJX';

const focusOptions = [];
function button(log, name) {
  const handlers = [];
  return {
    hidden: false,
    focus: (options) => { log.push(`focus:${name}`); focusOptions.push(options); },
    addEventListener: (type, fn) => type === 'click' && handlers.push(fn),
    click: () => handlers.forEach((fn) => fn()),
  };
}

function setup(envOptions) {
  const f = makeEnv(envOptions);
  const log = [];
  const consent = createConsent(ID, f.env);
  consent.start();
  const banner = { hidden: true, focus: (options) => { log.push('focus:banner'); focusOptions.push(options); } };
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
  const banner = { hidden: true, focus() {}, dataset: { measurementId: id }, contains: (node) => node === 'in-banner', addEventListener() {}, querySelector: (sel) => parts[sel], getBoundingClientRect: () => ({ height, top: 400, bottom: 400 + height, left: 0, right: 320 }) };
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
  const scrolls = [];
  globalThis.window = Object.assign(f.win, { localStorage: f.env.storage(), scrollBy: (o) => scrolls.push(o), requestAnimationFrame: (cb) => cb(), innerHeight: 568, scrollY: 0 });
  const styles = [];
  const docListeners = new Map();
  const bars = [{ getClientRects: () => [{}], getBoundingClientRect: () => ({ top: 440, bottom: 480, left: 0, right: 320, height: 40 }) }, { getClientRects: () => [], getBoundingClientRect: () => ({}) }];
  const feedback = { getClientRects: () => [{}], getBoundingClientRect: () => ({ top: 350, bottom: 394, left: 0, right: 200, height: 44 }) };
  const headers = [{ getClientRects: () => [{}], getBoundingClientRect: () => ({ top: 0, bottom: 60, left: 0, right: 320, height: 60 }) }];
  const attrs = [];
  const resizeListeners = [];
  const addListener = f.win.addEventListener;
  f.win.addEventListener = (type, fn) => (type === 'resize' ? resizeListeners.push(fn) : addListener(type, fn));
  let menus = [];
  const watched = [];
  const pageDocument = globalThis.document = Object.assign(Object.create(f.doc), p.root, {
    querySelectorAll: (selector) => (selector === OPEN_MENUS ? menus : selector === '.dt-bar, [data-feedback-launcher]' ? [...bars, feedback] : selector.startsWith('header') ? headers : p.root.querySelectorAll(selector)),
    addEventListener: (type, fn) => docListeners.set(type, fn),
    removeEventListener: (type, fn) => docListeners.get(type) === fn && docListeners.delete(type),
    documentElement: { style: { setProperty: (name, value) => styles.push([name, value]), removeProperty: (name) => styles.push([name, null]) }, toggleAttribute: (name, on) => attrs.push([name, on]) },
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
  // reopening starts the focus helper on the page's document (keyboard focus under the banner scrolls clear, per the computed visibility), and a choice stops it and clears the variable
  assert.equal(docListeners.size, 0);
  const restoredDocument = globalThis.document;
  globalThis.document = pageDocument; // the page script reads the global when a choice closes the banner
  p.openers[0].click();
  assert.deepEqual([...docListeners.keys()].sort(), ['focusin', 'keydown', 'pointerdown', 'touchstart', 'wheel']);
  docListeners.get('keydown')({ key: 'Tab' });
  globalThis.getComputedStyle = () => ({ visibility: 'hidden' });
  docListeners.get('focusin')({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.deepEqual(scrolls, [], 'the banner is stepping aside: nothing to clear');
  globalThis.getComputedStyle = () => ({ visibility: 'visible' }); // the bar and the header are on screen: they count
  docListeners.get('focusin')({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.ok(scrolls.length >= 1, 'the kit helper scrolls');
  assert.equal(scrolls[0].top, 520 - (350 - CLEARANCE), 'the runtime clears the feedback trigger above the banner and CTA');
  const before = scrolls.length;
  docListeners.get('focusin')({ target: { closest: () => null, getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.ok(scrolls.length > before, 'a control outside the header and the bar is cleared');
  const inside = scrolls.length;
  docListeners.get('focusin')({ target: { closest: () => ({}), getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.equal(scrolls.length, inside, 'one inside the header or the bar is left where it is');
  docListeners.get('focusin')({ target: {
    closest: (selector) => selector.includes('[data-feedback-launcher]') ? feedback : null,
    getBoundingClientRect: feedback.getBoundingClientRect,
  } });
  assert.equal(scrolls.length, inside, 'keyboard focus on the fixed feedback trigger never scrolls the page');
  delete globalThis.getComputedStyle;
  p.parts['[data-consent-reject]'].click();
  assert.equal(docListeners.size, 0);
  assert.deepEqual(styles.at(-1), ['--dt-consent-h', null], 'the variable is removed after a choice');
  globalThis.document = restoredDocument;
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

// --- the focus helper ----------------------------------------------------------------------------------------------

function focusRig({ visible, bottomChrome, topChrome, inChrome, stuck } = {}) {
  const listeners = new Map();
  const scrolls = [];
  const inside = { id: 'inside' };
  const banner = { getBoundingClientRect: () => ({ top: 400, bottom: 568, left: 0, right: 320, height: 168 }), contains: (n) => n?.id === 'inside' };
  const doc = {
    addEventListener: (type, fn, capture) => listeners.set(type, { fn, capture }),
    removeEventListener: (type, fn, capture) => {
      const l = listeners.get(type);
      if (l && l.fn === fn && l.capture === capture) listeners.delete(type);
    },
  };
  const frames = [];
  let y = 1000;
  const detach = keepFocusClear(banner, { win: { scrollBy: (o) => { scrolls.push(o); if (!stuck) y += o.top; }, get scrollY() { return y; }, requestAnimationFrame: (cb) => frames.push(cb), innerHeight: 568 }, doc, visible, bottomChrome, topChrome, inChrome });
  // run the queued frames (a watch queues the next one itself): `n` frames, or until the queue is empty
  const flush = (n = 1000) => { let ran = 0; while (frames.length && ran < n) { frames.shift()(); ran++; } return ran; };
  const rect = (top, height, left = 0, right = 100) => ({ getBoundingClientRect: () => ({ top, bottom: top + height, left, right, height }) });
  const focusIn = (target) => listeners.get('focusin').fn({ target });
  const fire = (type, event = type === 'keydown' ? { key: 'Tab' } : {}) => listeners.get(type).fn(event);
  fire('keydown'); // the visitor Tabs: focus that follows is the helper's business
  return { listeners, scrolls, inside, detach, rect, focusIn, fire, flush };
}

test('keyboard focus under the banner scrolls the control clear of it, by the least amount', () => {
  const r = focusRig();
  r.focusIn(r.rect(430, 40)); // bottom 470, banner top 400: 470 - (400 - 16) = 86
  assert.deepEqual(r.scrolls, [{ top: 86, behavior: 'instant' }]);
  r.focusIn(r.rect(300, 40)); // ends at 340, clear
  r.focusIn(r.rect(360, 24)); // ends at 384 = top - CLEARANCE: clear
  assert.equal(r.scrolls.length, 1);
  assert.equal(CLEARANCE, 16);
});

test('a control taller than the room above the banner keeps its own top in view', () => {
  const r = focusRig();
  r.focusIn(r.rect(20, 600));
  assert.deepEqual(r.scrolls, [{ top: 20, behavior: 'instant' }]);
  r.focusIn(r.rect(-30, 600)); // its top is above the viewport: bring the top into view
  assert.deepEqual(r.scrolls.at(-1), { top: -30, behavior: 'instant' });
});

test('focus beside a corner card, inside the banner, or on a non-element never scrolls', () => {
  const r = focusRig();
  r.focusIn(r.rect(430, 40, 330, 400)); // right of the banner
  r.focusIn(r.rect(430, 40, -100, 0)); // left of the banner
  r.focusIn(r.inside);
  r.focusIn(null);
  r.focusIn({});
  assert.deepEqual(r.scrolls, []);
});

test('a control inside the banner never scrolls, even when it reports a rect under it', () => {
  const r = focusRig();
  r.focusIn({ ...r.inside, getBoundingClientRect: r.rect(430, 40).getBoundingClientRect });
  assert.deepEqual(r.scrolls, []);
});

test('a banner that is not on screen (a menu is open) is not cleared for', () => {
  let shown = false;
  const r = focusRig({ visible: () => shown });
  r.focusIn(r.rect(430, 40));
  assert.deepEqual(r.scrolls, []);
  shown = true;
  r.focusIn(r.rect(430, 40));
  assert.equal(r.scrolls.length, 1);
});

test('focus that follows a press is left alone however long the press was held, until the next key press', () => {
  const r = focusRig();
  r.fire('pointerdown');
  r.focusIn(r.rect(430, 40));
  r.fire('touchstart');
  r.focusIn(r.rect(430, 40));
  assert.deepEqual(r.scrolls, [], 'no timer expires the flag');
  r.fire('keydown');
  r.focusIn(r.rect(430, 40));
  assert.equal(r.scrolls.length, 1);
  assert.equal(r.listeners.get('pointerdown').capture, true);
  assert.equal(r.listeners.get('touchstart').capture, true);
  assert.equal(r.listeners.get('keydown').capture, true);
});

test('detaching removes every listener it added, once', () => {
  const r = focusRig();
  assert.deepEqual([...r.listeners.keys()].sort(), ['focusin', 'keydown', 'pointerdown', 'touchstart', 'wheel']);
  r.detach();
  assert.equal(r.listeners.size, 0);
  r.detach();
  assert.equal(r.listeners.size, 0);
});

test('the banner opens and closes the helper: attached once per opening, removed on a choice, and the reserve is cleared', () => {
  const attached = [];
  const fns = [];
  const keys = [];
  const moved = [];
  const cleared = [];
  const mk = () => {
    const f = makeEnv();
    const p = page();
    const doc = { addEventListener: (t, fn) => { attached.push(`+${t}`); if (t === 'focusin') fns.push(fn); if (t === 'keydown') keys.push(fn); }, removeEventListener: (t) => attached.push(`-${t}`) };
    return { f, p, doc };
  };
  const { f, p, doc } = mk();
  mountAnalytics(p.root, f.env, { setReserve() {}, clearReserve: () => cleared.push('cleared'), focus: { win: { scrollBy: (o) => moved.push(o), requestAnimationFrame: (cb) => cb(), innerHeight: 568, scrollY: 0 }, doc } });
  assert.deepEqual(attached, ['+focusin', '+wheel', '+pointerdown', '+touchstart', '+keydown']);
  keys[0]({ key: 'Tab' });
  fns[0]({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.ok(moved.length >= 1, 'the helper is the one from the kit: it scrolls');
  p.parts['[data-consent-accept]'].click();
  assert.deepEqual(attached.slice(5), ['-focusin', '-wheel', '-pointerdown', '-touchstart', '-keydown']);
  assert.deepEqual(cleared, ['cleared']);
  p.openers[0].click();
  p.openers[0].click(); // reopening an open banner changes nothing: no second set of handlers
  assert.equal(attached.length, 15);
  // another tab's choice also closes it
  f.otherTab('denied');
  assert.equal(attached.length, 20);
  assert.deepEqual(cleared, ['cleared', 'cleared']);
  // no focus env, no clearReserve: the banner still works
  const q = mk();
  mountAnalytics(q.p.root, q.f.env, { setReserve() {} });
  q.p.parts['[data-consent-reject]'].click();
  assert.equal(q.p.banner.hidden, true);
});

test('focus after a choice never scrolls the page: the opener is focused with preventScroll', () => {
  focusOptions.length = 0;
  const s = setup({ stored: 'granted' });
  s.footer.click();
  s.reject.click();
  assert.equal(s.log.at(-1), 'focus:footer');
  assert.deepEqual(focusOptions.at(-1), { preventScroll: true });
  assert.deepEqual(focusOptions, [{ preventScroll: true }, { preventScroll: true }], 'reopening and choosing both');
});


test('a control inside the chrome (a header link, the bar\'s own buttons), is never scrolled for', () => {
  const r = focusRig({ topChrome: () => 60, inChrome: (t) => t.chrome === true });
  r.focusIn({ chrome: true, ...r.rect(10, 30) }); // a header link: "above" the header edge, fixed in place
  r.focusIn({ chrome: true, ...r.rect(500, 40) }); // the bar's button, under the banner's line
  r.flush();
  assert.deepEqual(r.scrolls, []);
  r.focusIn(r.rect(430, 40));
  assert.equal(r.scrolls.length, 1);
});

test('a control already clear of every edge is not scrolled, while it is watched either', () => {
  const r = focusRig({ topChrome: () => 60 });
  r.focusIn(r.rect(100, 40));
  r.flush();
  assert.deepEqual(r.scrolls, []);
});

test('the control is watched frame by frame: what the browser\'s scroll or a sliding card does later is corrected, then the watch ends once it holds still', () => {
  const r = focusRig();
  let top = 100;
  r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
  assert.deepEqual(r.scrolls, []);
  r.flush(3);
  top = 430; // a smooth scroll the browser started lands it under the banner, many frames late
  r.flush(1);
  assert.deepEqual(r.scrolls, [{ top: 86, behavior: 'instant' }]);
  top = 344; // as the scroll moved the page
  assert.ok(r.flush() <= SETTLE_FRAMES + 2, 'it holds still: the watch ends');
  assert.equal(r.scrolls.length, 1);
});

test('the watch ends at a key press, a press, the wheel, a new focus, or after a bounded number of frames', () => {
  for (const input of ['wheel', 'keydown', 'pointerdown', 'touchstart']) {
    const r = focusRig();
    let top = 100;
    r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
    r.fire(input);
    top = 430;
    r.flush();
    assert.deepEqual(r.scrolls, [], input);
  }
  const moved = focusRig();
  let top = 100;
  moved.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
  moved.focusIn(moved.rect(100, 20)); // focus moved on: the first watch ends
  top = 430;
  moved.flush();
  assert.deepEqual(moved.scrolls, []);
  // a control that never holds still is watched for a bounded time
  const busy = focusRig();
  let y = 0;
  busy.focusIn({ getBoundingClientRect: () => ({ top: ++y, bottom: y + 40, left: 0, right: 100, height: 40 }) });
  assert.equal(busy.flush(), WATCH_FRAMES);
});

test('a control partly below the window is brought into view even where nothing covers its columns', () => {
  const r = focusRig();
  r.focusIn(r.rect(540, 40, 330, 400)); // beside the card, bottom 580 against a 568 window
  assert.deepEqual(r.scrolls, [{ top: 12, behavior: 'instant' }]);
});

test('focus after Enter or Space, a pointer press or no key at all is a page script\'s: never scrolled for; Tab, the arrows, Home, End and the page keys are the visitor\'s', () => {
  for (const key of ['Enter', ' ', 'Escape', undefined]) {
    const r = focusRig();
    r.fire('keydown', { key });
    r.focusIn(r.rect(430, 40));
    r.flush();
    assert.deepEqual(r.scrolls, [], String(key));
  }
  for (const key of ['Tab', 'ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown']) {
    const r = focusRig();
    r.fire('keydown', { key });
    r.focusIn(r.rect(430, 40));
    assert.equal(r.scrolls.length, 1, key);
  }
});

test('a push that moves nothing (the page is at its top or end, or the control is sticky) is not repeated', () => {
  const r = focusRig({ topChrome: () => 60, stuck: true });
  r.focusIn(r.rect(0, 40)); // a skip link at the very top, "under" the header
  r.flush();
  assert.equal(r.scrolls.length, 1);
  r.focusIn(r.rect(0, 40)); // a new focus starts afresh
  r.flush(1);
  assert.equal(r.scrolls.length, 2);
});

test('content that moves with the scroll never holds still: the pushes per focus are limited', () => {
  const r = focusRig();
  let y = 0;
  // a card that keeps sliding back under the banner as the page scrolls
  r.focusIn({ getBoundingClientRect: () => ({ top: 430 + ++y, bottom: 470 + y, left: 0, right: 100, height: 40 }) });
  r.flush(50);
  assert.equal(r.scrolls.length, CORRECTIONS);
});
