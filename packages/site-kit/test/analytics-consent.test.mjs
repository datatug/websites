import assert from 'node:assert/strict';
import test from 'node:test';
import { makeEnv } from './analytics-fakes.mjs';
import { CONSENT_KEY, GTAG_SRC, createConsent, registrableParent, scrubbedLocation, scrubbedReferrer } from '../src/analytics/consent.ts';

const ID = 'G-DESWRP39RY';
const DEFAULT = ['consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }];
const GRANT = ['consent', 'update', { analytics_storage: 'granted' }];
const DENY = ['consent', 'update', { analytics_storage: 'denied' }];
const EXPIRED = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';

test('the storage key is the one the app shares', () => {
  assert.equal(CONSENT_KEY, 'datatug.analytics-consent.v1');
});

test('registrableParent: two labels for a named host, none for localhost and IP addresses', () => {
  assert.equal(registrableParent('www.datatug.app'), 'datatug.app');
  assert.equal(registrableParent('datatug.io'), 'datatug.io');
  assert.equal(registrableParent('localhost'), null);
  assert.equal(registrableParent('127.0.0.1'), null);
  assert.equal(registrableParent('[::1]'), null);
});

test('scrubbedLocation drops the query and the fragment', () => {
  assert.equal(scrubbedLocation({ origin: 'https://datatug.app', pathname: '/en/' }), 'https://datatug.app/en/');
});

test('no choice yet: nothing is loaded, nothing is requested, the data layer stays unset', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  assert.equal(c.enabled, true);
  assert.equal(c.choice(), null);
  assert.equal(f.appended.length, 0);
  assert.equal(f.win.dataLayer, undefined);
  assert.equal(f.cookieWrites.length, 0);
});

test('a stored denial loads nothing either', () => {
  const f = makeEnv({ stored: 'denied' });
  const c = createConsent(ID, f.env);
  c.start();
  assert.equal(c.choice(), 'denied');
  assert.equal(f.appended.length, 0);
  assert.equal(f.win.dataLayer, undefined);
});

test('any other stored value counts as no choice', () => {
  for (const stored of ['yes', 'GRANTED', '', '1']) {
    const f = makeEnv({ stored });
    const c = createConsent(ID, f.env);
    c.start();
    assert.equal(c.choice(), null, stored);
    assert.equal(f.appended.length, 0, stored);
  }
});

test('a stored grant loads the tag in the contract order, once', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  assert.equal(c.choice(), 'granted');
  const calls = f.calls();
  assert.deepEqual(calls.map((a) => a[0] + (a[1] && typeof a[1] === 'string' ? `:${a[1]}` : '')), ['consent:default', 'consent:update', 'js', 'config:G-DESWRP39RY']);
  assert.deepEqual(calls[0], DEFAULT);
  assert.deepEqual(calls[1], GRANT);
  assert.ok(calls[2][1] instanceof Date);
  assert.deepEqual(calls[3], ['config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: 'https://www.datatug.app/en/pricing/', page_referrer: '' }]);
  assert.equal(f.appended.length, 1);
  assert.equal(f.appended[0].src, GTAG_SRC + ID);
  assert.equal(f.appended[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-DESWRP39RY');
  assert.equal(f.appended[0].async, true);
  assert.equal(f.win[`ga-disable-${ID}`], false);
  // the data layer holds Arguments objects, as gtag.js requires, not arrays
  assert.equal(Object.prototype.toString.call(f.win.dataLayer[0]), '[object Arguments]');
});

test('the page address Google gets never carries a query or a fragment', () => {
  const f = makeEnv({ stored: 'granted' });
  f.win.location.search = '?q=secret';
  f.win.location.hash = '#row=42';
  createConsent(ID, f.env).start();
  assert.equal(f.calls()[3][2].page_location, 'https://www.datatug.app/en/pricing/');
});

test('the referrer Google gets (`dr`) is origin and path only: no query, no fragment, and empty when there is none', () => {
  assert.equal(scrubbedReferrer('https://www.datatug.app/en/?utm_source=x&id=1#row=42'), 'https://www.datatug.app/en/');
  assert.equal(scrubbedReferrer('https://datatug.app/app/link/abc?key=secret'), 'https://datatug.app/app/link/abc');
  assert.equal(scrubbedReferrer(''), '');
  assert.equal(scrubbedReferrer('not an address'), '');
  assert.equal(scrubbedReferrer('data:text/plain,hello?x=1'), '', 'an opaque origin is not sent');
  const f = makeEnv({ stored: 'granted', referrer: 'https://www.datatug.app/en/features/?q=secret#frag' });
  createConsent(ID, f.env).start();
  assert.equal(f.calls()[3][2].page_referrer, 'https://www.datatug.app/en/features/');
  const none = makeEnv({ stored: 'granted' });
  createConsent(ID, none.env).start();
  assert.equal(none.calls()[3][2].page_referrer, '', 'no referrer: an empty page_referrer, so dr is never taken from document.referrer');
});

test('accepting the banner loads the tag and stores the choice; accepting again loads nothing twice', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((v) => seen.push(v));
  c.accept();
  assert.equal(f.store.get(CONSENT_KEY), 'granted');
  assert.equal(f.appended.length, 1);
  assert.equal(f.calls().length, 4);
  c.accept();
  assert.equal(f.appended.length, 1, 'one script tag per page');
  assert.deepEqual(seen, ['granted', 'granted']);
});

test('rejecting from no choice stores the denial, requests nothing, switches the tag flag off and clears cookies', () => {
  const f = makeEnv({ cookie: '_ga=GA1.1.1; theme=dark; _ga_DESWRP39RY=GS2.1' });
  const c = createConsent(ID, f.env);
  c.start();
  c.reject();
  assert.equal(f.store.get(CONSENT_KEY), 'denied');
  assert.equal(c.choice(), 'denied');
  assert.equal(f.appended.length, 0);
  assert.equal(f.win.dataLayer, undefined, 'the tag was never loaded, so it is not told anything');
  assert.equal(f.win[`ga-disable-${ID}`], true);
  assert.deepEqual(f.cookieWrites, [
    `_ga=; ${EXPIRED}`,
    `_ga=; ${EXPIRED}; domain=www.datatug.app`,
    `_ga=; ${EXPIRED}; domain=.datatug.app`,
    `_ga_DESWRP39RY=; ${EXPIRED}`,
    `_ga_DESWRP39RY=; ${EXPIRED}; domain=www.datatug.app`,
    `_ga_DESWRP39RY=; ${EXPIRED}; domain=.datatug.app`,
  ]);
});

test('withdrawal after a grant: consent update denied, ga-disable, cookies deleted on the host and the parent domain', () => {
  const f = makeEnv({ stored: 'granted', hostname: 'datatug.io', cookie: '_ga=x; _gid=y; _ga_KG408HDWJX=z; other=1' });
  const c = createConsent('G-KG408HDWJX', f.env);
  c.start();
  c.reject();
  assert.deepEqual(f.calls().at(-1), DENY);
  assert.equal(f.win['ga-disable-G-KG408HDWJX'], true);
  assert.equal(f.appended.length, 1);
  assert.deepEqual(f.cookieWrites, [
    `_ga=; ${EXPIRED}`,
    `_ga=; ${EXPIRED}; domain=datatug.io`,
    `_ga=; ${EXPIRED}; domain=.datatug.io`,
    `_ga_KG408HDWJX=; ${EXPIRED}`,
    `_ga_KG408HDWJX=; ${EXPIRED}; domain=datatug.io`,
    `_ga_KG408HDWJX=; ${EXPIRED}; domain=.datatug.io`,
  ]);
  assert.equal(f.store.get(CONSENT_KEY), 'denied');
});

test('cookies on localhost are deleted for the host only (no parent domain)', () => {
  const f = makeEnv({ hostname: 'localhost', cookie: '_ga=1' });
  const c = createConsent(ID, f.env);
  c.start();
  c.reject();
  assert.deepEqual(f.cookieWrites, [`_ga=; ${EXPIRED}`, `_ga=; ${EXPIRED}; domain=localhost`]);
});

test('granting again after a withdrawal re-enables the same tag without loading it a second time', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  c.reject();
  c.accept();
  assert.equal(f.appended.length, 1);
  assert.deepEqual(f.calls().slice(-2), [DENY, GRANT]);
  assert.equal(f.win[`ga-disable-${ID}`], false);
  assert.equal(f.calls().filter((a) => a[0] === 'config').length, 1);
});

test('storage that throws on read means no choice: banner state, nothing loaded', () => {
  const f = makeEnv({ throwOnRead: true });
  const c = createConsent(ID, f.env);
  c.start();
  assert.equal(c.choice(), null);
  assert.equal(f.appended.length, 0);
});

test('storage that throws on write still honours an explicit accept, for this page only', () => {
  const f = makeEnv({ throwOnWrite: true });
  const c = createConsent(ID, f.env);
  c.start();
  c.accept();
  assert.equal(c.choice(), 'granted');
  assert.equal(f.store.size, 0);
  assert.equal(f.appended.length, 1);
});

test('a grant in another tab loads the tag here', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((v) => seen.push(v));
  f.otherTab('granted');
  assert.equal(c.choice(), 'granted');
  assert.equal(f.appended.length, 1);
  assert.deepEqual(seen, ['granted']);
});

test('a denial in another tab switches the tag off here', () => {
  const f = makeEnv({ stored: 'granted', cookie: '_ga=1' });
  const c = createConsent(ID, f.env);
  c.start();
  f.otherTab('denied');
  assert.equal(c.choice(), 'denied');
  assert.deepEqual(f.calls().at(-1), DENY);
  assert.equal(f.win[`ga-disable-${ID}`], true);
  assert.ok(f.cookieWrites.length > 0);
});

test('a choice cleared in another tab (storage.clear) is a withdrawal here', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((v) => seen.push(v));
  f.otherTab(null, null);
  assert.equal(c.choice(), null);
  assert.deepEqual(f.calls().at(-1), DENY);
  assert.deepEqual(seen, [null]);
});

test('a denial in another tab changes nothing on a page that never loaded the tag', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  f.otherTab('denied');
  assert.equal(c.choice(), 'denied');
  assert.equal(f.win.dataLayer, undefined);
  assert.equal(f.cookieWrites.length, 0);
});

test('storage events for other keys, and events that change nothing, are ignored', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((v) => seen.push(v));
  f.otherTab('granted', 'some-other-key');
  f.otherTab('granted');
  assert.deepEqual(seen, []);
  assert.equal(f.calls().length, 4);
});

test('a persisted pageshow reads choices changed while this page was frozen', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((choice) => seen.push(choice));

  f.store.set(CONSENT_KEY, 'granted');
  f.restore();
  assert.equal(c.choice(), 'granted');
  assert.equal(f.appended.length, 1);
  assert.deepEqual(seen, ['granted']);

  f.store.set(CONSENT_KEY, 'denied');
  f.restore();
  assert.equal(c.choice(), 'denied');
  assert.equal(f.win[`ga-disable-${ID}`], true);
  assert.deepEqual(f.calls().at(-1), DENY);
  assert.deepEqual(seen, ['granted', 'denied']);

  f.store.delete(CONSENT_KEY);
  f.restore();
  assert.equal(c.choice(), null);
  assert.deepEqual(f.calls().at(-1), DENY);
  assert.deepEqual(seen, ['granted', 'denied', null]);
  assert.equal(f.appended.length, 1);
});

test('an unchanged persisted pageshow does not reload the tag or notify twice', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  const seen = [];
  c.subscribe((choice) => seen.push(choice));
  const before = f.calls().length;

  f.restore();

  assert.equal(f.calls().length, before);
  assert.equal(f.appended.length, 1);
  assert.deepEqual(seen, []);
});

test('a memory-only choice survives persisted pageshow while storage remains unavailable', () => {
  const f = makeEnv({ throwOnRead: true, throwOnWrite: true });
  const c = createConsent(ID, f.env);
  c.start();
  c.accept();
  f.restore();

  assert.equal(c.choice(), 'granted');
  assert.equal(f.appended.length, 1);
});

test('a memory-only choice survives restoration when storage writes fail', () => {
  const f = makeEnv({ throwOnWrite: true });
  const c = createConsent(ID, f.env);
  c.start();
  c.accept();
  f.restore();

  assert.equal(c.choice(), 'granted');
  assert.equal(f.appended.length, 1);
});

test('a storage read failure during restoration preserves the current choice', () => {
  const f = makeEnv({ stored: 'granted' });
  const c = createConsent(ID, f.env);
  c.start();
  const before = f.calls().length;
  const seen = [];
  c.subscribe((choice) => seen.push(choice));
  f.state.throwOnRead = true;

  f.restore();

  assert.equal(c.choice(), 'granted');
  assert.equal(f.calls().length, before);
  assert.deepEqual(seen, []);
});

test('a non-persisted pageshow does not re-read storage', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  f.store.set(CONSENT_KEY, 'granted');
  f.restore(false);

  assert.equal(c.choice(), null);
  assert.equal(f.appended.length, 0);
});

test('stop removes both restoration and storage listeners', () => {
  const f = makeEnv();
  const c = createConsent(ID, f.env);
  c.start();
  c.stop();
  f.store.set(CONSENT_KEY, 'granted');
  f.restore();

  assert.equal(f.appended.length, 0);
  assert.equal(f.listenerCount('storage'), 0);
  assert.equal(f.listenerCount('pageshow'), 0);
  assert.equal(f.win.dataLayer, undefined);
});

test('no measurement ID: no tag, no listeners, no storage read, and accept/reject do nothing', () => {
  for (const id of [null, undefined, '']) {
    const f = makeEnv({ stored: 'granted' });
    const c = createConsent(id, f.env);
    c.start();
    c.accept();
    c.reject();
    c.stop();
    assert.equal(c.enabled, false);
    assert.equal(c.choice(), null);
    assert.equal(f.storageListeners.length, 0);
    assert.equal(f.appended.length, 0);
    assert.equal(f.win.dataLayer, undefined);
    assert.equal(f.store.get(CONSENT_KEY), 'granted', 'the stored value is left alone');
    assert.equal(f.cookieWrites.length, 0);
  }
});

test('an existing data layer is reused, not replaced', () => {
  const f = makeEnv({ stored: 'granted' });
  const layer = ['earlier'];
  f.win.dataLayer = layer;
  createConsent(ID, f.env).start();
  assert.equal(f.win.dataLayer, layer);
  assert.equal(layer[0], 'earlier');
  assert.equal(layer.length, 5);
});
