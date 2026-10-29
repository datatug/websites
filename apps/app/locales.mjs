/**
 * The locales datatug.app's landing ships, in ONE place. Plain .mjs so that everything that cannot import
 * TypeScript reads the same list: astro.config.mjs, the build checks and src/i18n/config.ts.
 *
 * Unlike datatug.ai, the default locale is PREFIXED here: the landing owns `/en/*` and `/ru/*` on a domain whose every
 * other path is the app (see README.md). `/` is the same English page as `/en/`, and names itself `/` in `canonical`.
 *
 * To add a language:
 *   1. add it to LANG_CATALOG and a strings dictionary in packages/site-kit (src/i18n.ts, src/strings.ts);
 *   2. add src/i18n/locales/<code>.ts (type Dict; the tests fail until every key, list length and placeholder matches English);
 *   3. list the code here, and add `datatug.app/<code>/*` and `datatug.app/<code>` to the routes in wrangler.jsonc
 *      (a locale that is not routed is answered by the app, never by this site).
 * A listed locale without a dictionary fails the build (src/i18n/index.ts).
 */
export const LOCALES = ['en', 'es', 'de', 'fr', 'it', 'pl', 'pt-br', 'ru', 'tr', 'uk', 'ja', 'zh-cn', 'zh-tw', 'ko'];
export const DEFAULT_LOCALE = 'en';
