/** Plain-object stand-ins for window, document and storage: the consent core takes them as seams, so no browser is needed. */
export function makeEnv({ stored, hostname = 'www.datatug.app', cookie = '', throwOnRead = false, throwOnWrite = false, pathname = '/en/pricing/', referrer = '' } = {}) {
  const store = new Map(stored === undefined ? [] : [['datatug.analytics-consent.v1', stored]]);
  const storageListeners = [];
  const appended = [];
  const cookieWrites = [];
  const win = {
    location: { origin: `https://${hostname}`, pathname, hostname },
    addEventListener(type, fn) {
      if (type === 'storage') storageListeners.push(fn);
    },
  };
  const doc = {
    referrer,
    head: { appendChild: (el) => appended.push(el) },
    createElement: (tag) => ({ tag }),
    get cookie() {
      return cookie;
    },
    set cookie(v) {
      cookieWrites.push(v);
    },
  };
  const storage = {
    getItem(k) {
      if (throwOnRead) throw new Error('blocked');
      return store.get(k) ?? null;
    },
    setItem(k, v) {
      if (throwOnWrite) throw new Error('blocked');
      store.set(k, v);
    },
  };
  return {
    env: { win, doc, storage: () => storage },
    win,
    doc,
    store,
    appended,
    cookieWrites,
    /** Another tab changes the stored choice and the browser tells this page. */
    otherTab(value, key = 'datatug.analytics-consent.v1') {
      if (value === null) store.delete('datatug.analytics-consent.v1');
      else store.set('datatug.analytics-consent.v1', value);
      for (const fn of storageListeners) fn({ key });
    },
    storageListeners,
    /** The data layer as plain arrays (gtag pushes `arguments` objects). */
    calls: () => (win.dataLayer ?? []).map((a) => Array.from(a)),
  };
}
