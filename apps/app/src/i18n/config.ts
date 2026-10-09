import { createI18n } from '@sneat/astro/i18n';
import { LANG_CATALOG } from '@datatug/site-kit/i18n';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';

/** Locales this site ships: the list lives in ../../locales.mjs (see the steps there). */
export { LOCALES, DEFAULT_LOCALE };

/**
 * The kit's makeI18n never prefixes the default locale (datatug.ai: `/privacy/`, `/ru/privacy/`). Here both are
 * prefixed (`/en/`, `/ru/`), because on datatug.app every unprefixed path other than the bare root is the app's.
 * `defaultLocaleOwnsRoot: false` makes the helpers write `/en/…`.
 */
const base = createI18n({
  langs: LOCALES.map((code: string) => {
    const lang = LANG_CATALOG[code];
    if (!lang) throw new Error(`datatug.app: unknown locale "${code}" (add it to LANG_CATALOG in packages/site-kit)`);
    return lang;
  }),
  defaultLocale: DEFAULT_LOCALE,
  defaultLocaleOwnsRoot: false,
});

/**
 * The same helpers, except that the English HOME page's address is `/`, the bare root, which is its canonical address (an exact route of the Worker
 * serves it, apps/app/wrangler.jsonc): the logo, the "English" entry of the language switcher and the not-found page's "home" button lead there on
 * every English page, so the canonical address can be reached from the page. Russian stays `/ru/`, and every other English route stays `/en/…`.
 */
export const i18n: typeof base = {
  ...base,
  localeHref: (code: string, route?: string) => (code === DEFAULT_LOCALE && (route === undefined || route === '/') ? '/' : base.localeHref(code, route)),
};
