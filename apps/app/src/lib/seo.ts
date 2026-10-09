import { DEFAULT_LOCALE, LOCALES, i18n } from '../i18n/config';

/**
 * The address a locale's home page names as ITS OWN (canonical) and as its language's alternate (hreflang).
 *
 * The English home page is served twice, at `/` (the bare root, an exact route of the Worker; the root with a query string still
 * reaches the app until a zone rule covers it) and at `/en/`, and names `/` as its canonical address on both; the Russian one is `/ru/`. Every address is absolute: the canonical of a
 * page that two addresses serve must be one of them, and a relative one would depend on which was asked for.
 */
export function homeAddress(locale: string, site: URL | string): string {
  return new URL(locale === DEFAULT_LOCALE ? '/' : i18n.localeHref(locale, '/'), site).href;
}

/** Every language's home address, for the hreflang cluster, and the one `x-default` points at (the default language's). */
export function homeAlternates(site: URL | string): { hreflang: string; href: string }[] {
  return [
    ...LOCALES.map((code: string) => ({ hreflang: i18n.langByCode(code).tag, href: homeAddress(code, site) })),
    { hreflang: 'x-default', href: homeAddress(DEFAULT_LOCALE, site) },
  ];
}
