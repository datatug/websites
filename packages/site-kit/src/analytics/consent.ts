/**
 * Analytics consent for the DataTug sites: Google Analytics 4 behind a stored choice (GA4 Consent Mode, default denied).
 *
 * The contract is shared with the Angular app on datatug.app (datatug/datatug-apps), which reads and writes the same
 * localStorage key on the same origin:
 *  - the choice is `granted` or `denied` under CONSENT_KEY; anything else, or a missing value, is "no choice yet";
 *  - with no choice or `denied` no request goes to Google: gtag.js is never added, `gtag('config')` never runs, no `_ga` cookie;
 *  - `granted` loads the tag, once per page, in a fixed order (see `load`);
 *  - a change from granted to denied switches the tag off and deletes the `_ga` / `_ga_*` cookies;
 *  - another tab's change arrives through the `storage` event.
 *
 * Everything the module touches arrives through `ConsentEnv` (window, document, storage), so it runs under node:test with
 * plain objects and has no import-time side effects.
 */

/** localStorage key of the visitor's choice. Shared with the app: do not rename. */
export const CONSENT_KEY = 'datatug.analytics-consent.v1';
export const GTAG_SRC = 'https://www.googletagmanager.com/gtag/js?id=';

export type Choice = 'granted' | 'denied';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface ScriptLike {
  async: boolean;
  src: string;
}

export interface ConsentWindow {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  location: { origin: string; pathname: string; hostname: string };
  addEventListener(type: 'storage', listener: (event: { key: string | null }) => void): void;
  addEventListener(type: 'pageshow', listener: (event: { persisted: boolean }) => void): void;
  removeEventListener(type: 'storage', listener: (event: { key: string | null }) => void): void;
  removeEventListener(type: 'pageshow', listener: (event: { persisted: boolean }) => void): void;
  [flag: `ga-disable-${string}`]: boolean | undefined;
}

export interface ConsentDocument {
  cookie: string;
  /** The address of the page that linked here (`document.referrer`); empty when there is none. */
  referrer: string;
  head: { appendChild(el: ScriptLike): unknown };
  createElement(tag: 'script'): ScriptLike;
}

export interface ConsentEnv {
  win: ConsentWindow;
  doc: ConsentDocument;
  /** The storage, fetched on every use: reading `window.localStorage` itself can throw (blocked site data, private windows). */
  storage: () => StorageLike;
}

export interface Consent {
  /** True when the site has a measurement ID. A site without one has no banner, no tag and no listeners. */
  readonly enabled: boolean;
  /** The current choice on this page: stored, or held in memory when storage refuses writes. `null` is "no choice yet". */
  choice(): Choice | null;
  /** Read the stored choice, listen to other tabs, and load the tag when the choice is `granted`. Call once. */
  start(): void;
  /** Stop listening to storage and back-forward cache restoration events. */
  stop(): void;
  accept(): void;
  reject(): void;
  /** Called after every explicit choice and every change another tab makes. */
  subscribe(listener: (choice: Choice | null) => void): void;
}

/** The registrable parent of a host for the two-label domains DataTug runs on (`www.datatug.app` -> `datatug.app`); `null` for localhost and IP addresses. */
export function registrableParent(hostname: string): string | null {
  if (!hostname.includes('.') || hostname.includes(':') || /^\d+(\.\d+){3}$/.test(hostname)) return null;
  return hostname.split('.').slice(-2).join('.');
}

/** The address Google sees: origin and path, never the query string or the fragment. */
export function scrubbedLocation(loc: { origin: string; pathname: string }): string {
  return loc.origin + loc.pathname;
}

/**
 * The referrer Google sees: origin and path of `document.referrer`, never its query or fragment (the sites send
 * `Referrer-Policy: same-origin`, so a page on the same origin arrives with its full address). Empty when there is none
 * or it is not an address.
 */
export function scrubbedReferrer(referrer: string): string {
  try {
    const url = new URL(referrer);
    return url.origin === 'null' ? '' : url.origin + url.pathname;
  } catch {
    return '';
  }
}

function parseChoice(raw: string | null): Choice | null {
  return raw === 'granted' || raw === 'denied' ? raw : null;
}

export function createConsent(measurementId: string | null | undefined, env: ConsentEnv): Consent {
  const { win, doc } = env;
  const id = measurementId || '';
  const flag = `ga-disable-${id}` as const;
  const listeners: Array<(choice: Choice | null) => void> = [];
  let current: Choice | null = null;
  let memory: Choice | null = null;
  let loaded = false;

  const read = (): Choice | null => {
    try {
      return parseChoice(env.storage().getItem(CONSENT_KEY)) ?? memory;
    } catch {
      return memory ?? current;
    }
  };
  const write = (choice: Choice): void => {
    try {
      env.storage().setItem(CONSENT_KEY, choice);
      memory = null;
    } catch {
      memory = choice;
    }
  };
  const notify = (): void => listeners.forEach((l) => l(current));

  // Google's own snippet (step 1, `window.dataLayer = window.dataLayer || []`, is its first line): gtag.js reads `arguments` objects from the data layer, not arrays.
  function gtag(..._args: unknown[]): void {
    (win.dataLayer = win.dataLayer || []).push(arguments);
  }

  /** Granted, in the contract's order. Runs the full sequence once; a later grant on the same page only flips the flags back. */
  const grant = (): void => {
    if (loaded) {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      win[flag] = false;
      return;
    }
    loaded = true;
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: scrubbedLocation(win.location),
      page_referrer: scrubbedReferrer(doc.referrer),
    });
    const script = doc.createElement('script');
    script.async = true;
    script.src = GTAG_SRC + id;
    doc.head.appendChild(script);
    win[flag] = false;
  };

  const deleteCookies = (): void => {
    const host = win.location.hostname;
    const parent = registrableParent(host);
    const scopes = ['', `; domain=${host}`, ...(parent ? [`; domain=.${parent}`] : [])];
    for (const part of doc.cookie.split(';')) {
      const name = part.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_')) continue;
      for (const scope of scopes) doc.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${scope}`;
    }
  };

  /** Denied, or withdrawn after a grant. The tag is told only if this page loaded it; the cookies go either way. */
  const revoke = (): void => {
    if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    win[flag] = true;
    deleteCookies();
  };

  const apply = (choice: Choice | null): void => {
    if (choice === 'granted') grant();
    else revoke();
  };

  const set = (choice: Choice): void => {
    write(choice);
    current = choice;
    apply(choice);
    notify();
  };

  const refresh = (): void => {
    const next = read();
    if (next === current) return;
    current = next;
    // A grant may load the tag; any later change applies the withdrawal to a loaded tag.
    if (next === 'granted' || loaded) apply(next);
    notify();
  };
  const onStorage = (event: { key: string | null }): void => {
    if (event.key === null || event.key === CONSENT_KEY) refresh();
  };
  const onPageShow = (event: { persisted: boolean }): void => {
    if (event.persisted) refresh();
  };

  return {
    enabled: id !== '',
    choice: () => current,
    start() {
      if (!id) return;
      current = read();
      if (current === 'granted') grant();
      win.addEventListener('storage', onStorage);
      win.addEventListener('pageshow', onPageShow);
    },
    stop() {
      if (!id) return;
      win.removeEventListener('storage', onStorage);
      win.removeEventListener('pageshow', onPageShow);
    },
    accept() {
      if (id) set('granted');
    },
    reject() {
      if (id) set('denied');
    },
    subscribe: (listener) => void listeners.push(listener),
  };
}
