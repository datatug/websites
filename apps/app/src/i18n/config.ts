import { createI18n } from '@sneat/astro/i18n';
import { LANG_CATALOG } from '@datatug/site-kit/i18n';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';

/** Locales this site ships: the list lives in ../../locales.mjs (see the steps there). */
export { LOCALES, DEFAULT_LOCALE };

/**
 * The kit's makeI18n never prefixes the default locale (datatug.ai: `/privacy/`, `/ru/privacy/`). Here both are
 * prefixed (`/en/`, `/ru/`), because on datatug.app `/` belongs to the landing only through a rule the owner adds
 * later and every other unprefixed path is the app. `defaultLocaleOwnsRoot: false` makes the helpers write `/en/…`.
 */
export const i18n = createI18n({
  langs: LOCALES.map((code: string) => {
    const lang = LANG_CATALOG[code];
    if (!lang) throw new Error(`datatug.app: unknown locale "${code}" (add it to LANG_CATALOG in packages/site-kit)`);
    return lang;
  }),
  defaultLocale: DEFAULT_LOCALE,
  defaultLocaleOwnsRoot: false,
});
