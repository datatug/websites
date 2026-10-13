export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export function localeFromPath(pathname: string): Locale {
  return pathname === '/ru' || pathname.startsWith('/ru/') ? 'ru' : 'en';
}

export function isLocalizedMarketingPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/ru' || pathname.startsWith('/ru/') || pathname === '/en' || pathname.startsWith('/en/');
}

export function localePath(pathname: string, target: Locale): string {
  const suffixAt = [pathname.indexOf('?'), pathname.indexOf('#')].filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? pathname.length;
  const suffix = pathname.slice(suffixAt);
  const clean = pathname.slice(0, suffixAt).replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/en' || clean === '/ru') return `${target === 'en' ? '/' : '/ru/'}${suffix}`;
  const relative = clean.replace(/^\/(?:en|ru)\//, '').replace(/^\/+/, '');
  return `/${target}/${relative}/${suffix}`;
}

/** Build the address for a locale-independent page path, preserving .io's `/` English home and `/en/...` inner pages. */
export function localeHref(target: string, route = '/'): string {
  return localePath(route, target as Locale);
}

export function localizedHome(locale: Locale): string {
  return locale === 'en' ? '/' : '/ru/';
}
