import { makeI18n } from '@datatug/site-kit/i18n';

/**
 * Locales this site ships. To add one: (1) add it to LANG_CATALOG in the kit,
 * (2) add a kit strings dictionary, (3) drop `locales/<code>.ts` next to en.ts,
 * (4) list the code here. No component or page changes.
 */
export const LOCALES = ['en', 'ru'];
export const DEFAULT_LOCALE = 'en';
export const i18n = makeI18n(LOCALES, DEFAULT_LOCALE);
