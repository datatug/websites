export const LOCALES = ['en', 'es', 'de', 'fr', 'it', 'pl', 'pt-br', 'ru', 'tr', 'uk', 'ja', 'zh-cn', 'zh-tw', 'ko'] as const;
export type Locale = (typeof LOCALES)[number];

export function localeFromPath(pathname: string): Locale {
  const match = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(?:\/|$)/);
  if (match && (LOCALES as readonly string[]).includes(match[1])) {
    return match[1] as Locale;
  }
  return 'en';
}

export function isLocalizedMarketingPath(pathname: string): boolean {
  if (pathname === '/') return true;
  const match = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(?:\/|$)/);
  return !!match && (LOCALES as readonly string[]).includes(match[1]);
}

export function localePath(pathname: string, target: Locale): string {
  const suffixAt = [pathname.indexOf('?'), pathname.indexOf('#')].filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? pathname.length;
  const suffix = pathname.slice(suffixAt);
  const clean = pathname.slice(0, suffixAt).replace(/\/+$/, '') || '/';
  const match = clean.match(/^\/([a-z]{2}(?:-[a-z]{2})?)$/);
  const isLocaleHome = match && (LOCALES as readonly string[]).includes(match[1]);
  if (clean === '/' || isLocaleHome) return `${target === 'en' ? '/' : `/${target}/`}${suffix}`;
  const relative = clean.replace(new RegExp(`^\\/(?:${LOCALES.join('|')})(?=\\/|$)`), '').replace(/^\/+/, '');
  return `/${target}/${relative}/${suffix}`;
}

/** Build the address for a locale-independent page path, preserving .io's `/` English home and `/en/...` inner pages. */
export function localeHref(target: string, route = '/'): string {
  return localePath(route, target as Locale);
}

export function localizedHome(locale: Locale): string {
  return locale === 'en' ? '/' : `/${locale}/`;
}
