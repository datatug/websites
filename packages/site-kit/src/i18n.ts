import { createI18n, type I18n, type Lang } from '@sneat/astro/i18n';

/**
 * Every language DataTug sites know how to chrome. A site opts into a subset
 * with makeI18n(['en', 'ru']). Adding a language = add it here, add a kit
 * strings dictionary (strings.ts) and a site dictionary; no component changes.
 */
export const LANG_CATALOG: Record<string, Lang> = {
  en: { code: 'en', label: 'English', short: 'EN', tag: 'en', ogLocale: 'en_GB' },
  es: { code: 'es', label: 'Español', short: 'ES', tag: 'es', ogLocale: 'es_ES' },
  de: { code: 'de', label: 'Deutsch', short: 'DE', tag: 'de', ogLocale: 'de_DE' },
  fr: { code: 'fr', label: 'Français', short: 'FR', tag: 'fr', ogLocale: 'fr_FR' },
  it: { code: 'it', label: 'Italiano', short: 'IT', tag: 'it', ogLocale: 'it_IT' },
  pl: { code: 'pl', label: 'Polski', short: 'PL', tag: 'pl', ogLocale: 'pl_PL' },
  'pt-br': { code: 'pt-br', label: 'Português (BR)', short: 'PT', tag: 'pt-BR', ogLocale: 'pt_BR' },
  ru: { code: 'ru', label: 'Русский', short: 'RU', tag: 'ru', ogLocale: 'ru_RU' },
  tr: { code: 'tr', label: 'Türkçe', short: 'TR', tag: 'tr', ogLocale: 'tr_TR' },
  uk: { code: 'uk', label: 'Українська', short: 'UK', tag: 'uk', ogLocale: 'uk_UA' },
  ja: { code: 'ja', label: '日本語', short: 'JA', tag: 'ja', ogLocale: 'ja_JP' },
  'zh-cn': { code: 'zh-cn', label: '中文', short: 'ZH', tag: 'zh-CN', ogLocale: 'zh_CN' },
  'zh-tw': { code: 'zh-tw', label: '繁體中文', short: 'TW', tag: 'zh-TW', ogLocale: 'zh_TW' },
  ko: { code: 'ko', label: '한국어', short: 'KO', tag: 'ko', ogLocale: 'ko_KR' },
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
