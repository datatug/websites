import assert from 'node:assert/strict';
import test from 'node:test';
import { makeEnv } from './analytics-fakes.mjs';
import { createConsent } from '../src/analytics/consent.ts';
import { bindBanner } from '../src/analytics/banner.ts';
import { mountAnalytics } from '../src/analytics/mount.ts';
import { trackOpenMenu, OPEN_MENUS } from '../src/analytics/menu.ts';
import { reserveBannerSpace } from '../src/analytics/reserve.ts';
import { keepFocusClear, CLEARANCE, CORRECTIONS } from '../src/analytics/focus.ts';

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
  globalThis.window = Object.assign(f.win, { localStorage: f.env.storage(), scrollBy: (o) => scrolls.push(o), requestAnimationFrame: (cb) => cb() });
  const styles = [];
  const docListeners = new Map();
  const bars = [{ getClientRects: () => [{}], getBoundingClientRect: () => ({ top: 440, bottom: 480, left: 0, right: 320, height: 40 }) }, { getClientRects: () => [], getBoundingClientRect: () => ({}) }];
  const headers = [{ getClientRects: () => [{}], getBoundingClientRect: () => ({ top: 0, bottom: 60, left: 0, right: 320, height: 60 }) }];
  const attrs = [];
  const resizeListeners = [];
  const addListener = f.win.addEventListener;
  f.win.addEventListener = (type, fn) => (type === 'resize' ? resizeListeners.push(fn) : addListener(type, fn));
  let menus = [];
  const watched = [];
  const pageDocument = globalThis.document = Object.assign(Object.create(f.doc), p.root, {
    querySelectorAll: (selector) => (selector === OPEN_MENUS ? menus : selector === '.dt-bar' ? bars : selector.startsWith('header') ? headers : p.root.querySelectorAll(selector)),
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
  assert.deepEqual([...docListeners.keys()].sort(), ['animationend', 'focusin', 'keydown', 'pointerdown', 'scrollend', 'touchstart', 'transitionend', 'wheel']);
  globalThis.getComputedStyle = () => ({ visibility: 'hidden' });
  docListeners.get('focusin')({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.deepEqual(scrolls, [], 'the banner is stepping aside: nothing to clear');
  globalThis.getComputedStyle = () => ({ visibility: 'visible' }); // the bar and the header are on screen: they count
  docListeners.get('focusin')({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.equal(scrolls.length, 2, 'once at the focus event, once after the frames');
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

function focusRig({ visible, bottomChrome, topChrome } = {}) {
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
  const detach = keepFocusClear(banner, { win: { scrollBy: (o) => scrolls.push(o), requestAnimationFrame: (cb) => frames.push(cb) }, doc, visible, bottomChrome, topChrome });
  const flush = () => { while (frames.length) frames.shift()(); };
  const rect = (top, height, left = 0, right = 100) => ({ getBoundingClientRect: () => ({ top, bottom: top + height, left, right, height }) });
  const focusIn = (target) => listeners.get('focusin').fn({ target });
  const fire = (type) => listeners.get(type).fn({});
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
  assert.deepEqual([...r.listeners.keys()].sort(), ['animationend', 'focusin', 'keydown', 'pointerdown', 'scrollend', 'touchstart', 'transitionend', 'wheel']);
  r.detach();
  assert.equal(r.listeners.size, 0);
  r.detach();
  assert.equal(r.listeners.size, 0);
});

test('the banner opens and closes the helper: attached once per opening, removed on a choice, and the reserve is cleared', () => {
  const attached = [];
  const fns = [];
  const moved = [];
  const cleared = [];
  const mk = () => {
    const f = makeEnv();
    const p = page();
    const doc = { addEventListener: (t, fn) => { attached.push(`+${t}`); if (t === 'focusin') fns.push(fn); }, removeEventListener: (t) => attached.push(`-${t}`) };
    return { f, p, doc };
  };
  const { f, p, doc } = mk();
  mountAnalytics(p.root, f.env, { setReserve() {}, clearReserve: () => cleared.push('cleared'), focus: { win: { scrollBy: (o) => moved.push(o), requestAnimationFrame: (cb) => cb() }, doc } });
  assert.deepEqual(attached, ['+focusin', '+scrollend', '+transitionend', '+animationend', '+wheel', '+pointerdown', '+touchstart', '+keydown']);
  fns[0]({ target: { getBoundingClientRect: () => ({ top: 500, bottom: 520, left: 0, right: 50, height: 20 }) } });
  assert.equal(moved.length, 2, 'the helper is the one from the kit: it scrolls, and looks again after the frames');
  p.parts['[data-consent-accept]'].click();
  assert.deepEqual(attached.slice(8), ['-focusin', '-scrollend', '-transitionend', '-animationend', '-wheel', '-pointerdown', '-touchstart', '-keydown']);
  assert.deepEqual(cleared, ['cleared']);
  p.openers[0].click();
  p.openers[0].click(); // reopening an open banner changes nothing: no second set of handlers
  assert.equal(attached.length, 24);
  // another tab's choice also closes it
  f.otherTab('denied');
  assert.equal(attached.length, 32);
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

test('the control is looked at again two frames after it took focus, once the browser has scrolled it into view', () => {
  const r = focusRig();
  let top = 100; // clear when it takes focus; the browser's own scroll then puts it under the banner
  const moving = { getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) };
  r.focusIn(moving);
  assert.deepEqual(r.scrolls, []);
  top = 430;
  r.flush(); // first frame schedules the second
  r.flush();
  assert.deepEqual(r.scrolls, [{ top: 86, behavior: 'instant' }]);
});

test('the second look is skipped when focus has moved on, after a press, and after detaching', () => {
  const r = focusRig();
  const under = r.rect(430, 40);
  r.focusIn(under);
  r.scrolls.length = 0;
  r.focusIn(r.rect(100, 20)); // focus moved on
  r.flush();
  assert.deepEqual(r.scrolls, []);
  const q = focusRig();
  q.focusIn(q.rect(100, 20));
  q.fire('pointerdown');
  q.flush();
  assert.deepEqual(q.scrolls, [], 'a press since: leave the page alone');
  const d = focusRig();
  d.focusIn(d.rect(100, 20));
  d.detach();
  d.flush();
  assert.deepEqual(d.scrolls, []);
});

test('a smooth scroll the browser starts for the focused control is looked at again when it ends, once', () => {
  const r = focusRig();
  let top = 100;
  const moving = { getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) };
  r.focusIn(moving);
  top = 200; // the smooth scroll starts late and is under way
  r.flush();
  r.flush();
  assert.deepEqual(r.scrolls, [], 'mid-scroll the control is still clear');
  top = 430; // the scroll ends with the control under the banner
  r.fire('scrollend');
  assert.deepEqual(r.scrolls, [{ top: 86, behavior: 'instant' }]);
  top = 100; // the control is clear again: a later scroll ending changes nothing
  r.fire('scrollend');
  assert.equal(r.scrolls.length, 1);
});

test('the visitor\'s own input after a focus ends the wait for its scroll: a wheel turn, a key, a press', () => {
  for (const input of ['wheel', 'keydown', 'pointerdown', 'touchstart']) {
    const r = focusRig();
    let top = 100;
    r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
    r.fire(input);
    top = 430;
    r.fire('scrollend');
    r.flush();
    r.flush();
    assert.deepEqual(r.scrolls, [], input);
  }
});

test('a fixed bottom bar beside the banner is cleared like the banner: the highest edge wins', () => {
  const r = focusRig({ bottomChrome: () => [{ top: 300, bottom: 360, left: 0, right: 320, height: 60 }, { top: 100, bottom: 140, left: 500, right: 600, height: 40 }] });
  r.focusIn(r.rect(250, 40)); // bottom 290; the bar's top 300 - 16 = 284: 6 under; the other bar is in other columns
  assert.deepEqual(r.scrolls, [{ top: 6, behavior: 'instant' }]);
  const none = focusRig({ bottomChrome: () => [] });
  none.focusIn(none.rect(430, 40));
  assert.deepEqual(none.scrolls, [{ top: 86, behavior: 'instant' }], 'no bar: the banner alone');
});

test('the sticky header limits the scroll: a tall control keeps its top below it, and one under it is brought down', () => {
  const r = focusRig({ topChrome: () => 60 });
  r.focusIn(r.rect(100, 400)); // bottom 500 under the banner (384): wants 116, only 40 keeps its top at the header
  assert.deepEqual(r.scrolls, [{ top: 40, behavior: 'instant' }]);
  r.focusIn(r.rect(20, 40)); // under the header, clear of the banner
  assert.deepEqual(r.scrolls.at(-1), { top: -40, behavior: 'instant' });
  r.focusIn(r.rect(60.4, 40)); // a sub-pixel off: nothing to do
  assert.equal(r.scrolls.length, 2);
});

test('a card or bar that slides into place after the scroll is looked at when its transition or animation ends, until the visitor acts', () => {
  for (const end of ['transitionend', 'animationend']) {
    const r = focusRig();
    let top = 100;
    r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
    top = 430;
    r.fire(end);
    assert.deepEqual(r.scrolls, [{ top: 86, behavior: 'instant' }], end);
    r.fire('wheel');
    r.fire(end);
    assert.equal(r.scrolls.length, 1, 'after the visitor scrolls it is theirs');
  }
  const idle = focusRig();
  idle.fire('transitionend'); // nothing focused yet
  assert.deepEqual(idle.scrolls, []);
});

test('a page that keeps moving things cannot make the helper fight it: a fixed number of corrections per focus', () => {
  const r = focusRig();
  let top = 430;
  r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) });
  for (let i = 0; i < 10; i++) r.fire('scrollend'); // the control is under the banner every time
  assert.equal(r.scrolls.length, CORRECTIONS);
  r.focusIn({ getBoundingClientRect: () => ({ top, bottom: top + 40, left: 0, right: 100, height: 40 }) }); // a new focus starts afresh
  assert.equal(r.scrolls.length, CORRECTIONS + 1);
});
