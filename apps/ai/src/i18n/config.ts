import { makeI18n } from '@datatug/site-kit/i18n';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';

/** Locales this site ships: the list lives in ../../locales.mjs (see the steps there). */
export { LOCALES, DEFAULT_LOCALE };
export const i18n = makeI18n(LOCALES, DEFAULT_LOCALE);
