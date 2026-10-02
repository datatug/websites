/**
 * Message formatting: `{name}` placeholders and ICU-style plurals, shared with
 * the kit so the page, the browser scripts and the tests agree. See
 * packages/site-kit/src/format.ts for the syntax. `fmt(template, vars, locale)`
 * needs the locale whenever the template contains a plural.
 */
export { fmt, placeholdersOf, pluralCategories, pluralFormsOf } from '@datatug/site-kit/format';
export type { Vars } from '@datatug/site-kit/format';
