/**
 * AG Grid locale text per site locale, loaded on demand. English uses the grid's
 * built-in strings. To add a language: add `grid-locale-<code>.ts` re-exporting
 * the matching AG_GRID_LOCALE_* and list it here.
 */
export const GRID_LOCALES: Record<string, () => Promise<Record<string, string>>> = {
  ru: () => import('./grid-locale-ru').then((m) => m.default as Record<string, string>),
};
