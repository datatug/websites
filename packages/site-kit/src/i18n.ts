import { createI18n, type I18n, type Lang } from '@sneat/astro/i18n';

/**
 * Every language DataTug sites know how to chrome. A site opts into a subset
 * with makeI18n(['en', 'ru']). Adding a language = add it here, add a kit
 * strings dictionary (strings.ts) and a site dictionary; no component changes.
 */
export const LANG_CATALOG: Record<string, Lang> = {
  en: { code: 'en', label: 'English', short: 'EN', tag: 'en', ogLocale: 'en_GB' },
  ru: { code: 'ru', label: 'Русский', short: 'RU', tag: 'ru', ogLocale: 'ru_RU' },
};

/** The default locale (English) owns the unprefixed routes; every other locale is prefixed (/ru/...). */
export function makeI18n(codes: string[], defaultLocale = 'en'): I18n {
  const langs = codes.map((c) => {
    const l = LANG_CATALOG[c];
    if (!l) throw new Error(`site-kit: unknown locale "${c}" (add it to LANG_CATALOG)`);
    return l;
  });
  const base = createI18n({ langs, defaultLocale });
  // The default locale is never prefixed on any route (/privacy/, not /en/privacy/); others always are.
  return {
    ...base,
    localeHref: (code, route = '/') => (code === defaultLocale ? (route.startsWith('/') ? route : `/${route}`) : base.localeHref(code, route)),
  };
}

export type { I18n, Lang };
