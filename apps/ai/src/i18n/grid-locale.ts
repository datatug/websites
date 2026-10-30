/**
 * AG Grid locale text per site locale, loaded on demand. English uses the grid's
 * built-in strings. Russian uses our own translation. Other locales use
 * AG Grid's community locale package.
 */
export const GRID_LOCALES: Record<string, () => Promise<Record<string, string>>> = {
  ru: () => import('./grid-locale-ru.ts').then((m) => m.default as Record<string, string>),
  de: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_DE as Record<string, string>),
  es: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_ES as Record<string, string>),
  fr: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_FR as Record<string, string>),
  it: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_IT as Record<string, string>),
  pl: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_PL as Record<string, string>),
  'pt-br': () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_BR as Record<string, string>),
  tr: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_TR as Record<string, string>),
  uk: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_UA as Record<string, string>),
  ja: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_JP as Record<string, string>),
  'zh-cn': () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_CN as Record<string, string>),
  'zh-tw': () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_TW as Record<string, string>),
  ko: () => import('@ag-grid-community/locale').then((m) => m.AG_GRID_LOCALE_KR as Record<string, string>),
};
