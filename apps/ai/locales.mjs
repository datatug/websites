/**
 * The locales datatug.ai ships, in ONE place. Plain .mjs so that everything that
 * cannot import TypeScript reads the same list: astro.config.mjs, worker.js,
 * the OG script and src/i18n/config.ts.
 *
 * To add a language:
 *   1. add it to LANG_CATALOG and a strings dictionary in packages/site-kit
 *      (src/i18n.ts, src/strings.ts);
 *   2. add src/i18n/locales/<code>.ts (type Dict; the tests fail until every
 *      key, list length and placeholder matches English);
 *   3. list the code here;
 *   4. run `pnpm og` to generate its social card.
 * A listed locale without a dictionary fails the build (src/i18n/index.ts).
 */
export const LOCALES = [
  'en',
  'es',
  'de',
  'fr',
  'it',
  'pl',
  'pt-br',
  'ru',
  'tr',
  'uk',
  'ja',
  'zh-cn',
  'zh-tw',
  'ko',
];
export const DEFAULT_LOCALE = 'en';
