/** Plain-object stand-ins for window, document and storage: the consent core takes them as seams, so no browser is needed. */
export function makeEnv({ stored, hostname = 'www.datatug.app', cookie = '', throwOnRead = false, throwOnWrite = false, pathname = '/en/pricing/', referrer = '' } = {}) {
  const store = new Map(stored === undefined ? [] : [['datatug.analytics-consent.v1', stored]]);
  const state = { throwOnRead, throwOnWrite };
  const listeners = new Map();
  const storageListeners = [];
  const appended = [];
  const cookieWrites = [];
  const win = {
    location: { origin: `https://${hostname}`, pathname, hostname },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
      if (type === 'storage') storageListeners.push(fn);
    },
    removeEventListener(type, fn) {
      const registered = listeners.get(type) ?? [];
      const index = registered.indexOf(fn);
      if (index !== -1) registered.splice(index, 1);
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
      if (state.throwOnRead) throw new Error('blocked');
      return store.get(k) ?? null;
    },
    setItem(k, v) {
      if (state.throwOnWrite) throw new Error('blocked');
      store.set(k, v);
    },
  };
  return {
    env: { win, doc, storage: () => storage },
    win,
    doc,
    store,
    state,
    appended,
    cookieWrites,
    /** Another tab changes the stored choice and the browser tells this page. */
    otherTab(value, key = 'datatug.analytics-consent.v1') {
      if (value === null) store.delete('datatug.analytics-consent.v1');
      else store.set('datatug.analytics-consent.v1', value);
      for (const fn of [...(listeners.get('storage') ?? [])]) fn({ key });
    },
    restore(persisted = true) {
      for (const fn of [...(listeners.get('pageshow') ?? [])]) fn({ persisted });
    },
    storageListeners,
    listenerCount: (type) => (listeners.get(type) ?? []).length,
    /** The data layer as plain arrays (gtag pushes `arguments` objects). */
    calls: () => (win.dataLayer ?? []).map((a) => Array.from(a)),
  };
}
