/**
 * The DataTug AG Grid theme (AG Grid v36 Theming API).
 *
 * Every colour is a CSS custom property from the site-kit tokens, so the grid
 * follows light/dark automatically: flipping [data-theme] on <html> recolours it
 * with no JS and no second theme object. datatug-apps can adopt it verbatim by
 * importing the tokens (styles/tokens.css) and calling createDatatugGridTheme():
 *
 *   import { createDatatugGridTheme } from '@datatug/site-kit/grid-theme';
 *   createGrid(el, { theme: createDatatugGridTheme(), ... });
 *
 * `ag-grid-community` is a peer dependency so the host app owns the version.
 */
import { themeQuartz, type Theme } from 'ag-grid-community';

/** Plain parameter object, exported so other hosts can extend or inspect it. */
export const datatugGridParams = {
  // surfaces
  backgroundColor: 'var(--dt-grid-bg)',
  foregroundColor: 'var(--dt-grid-fg)',
  chromeBackgroundColor: 'var(--dt-grid-header-bg)',
  headerBackgroundColor: 'var(--dt-grid-header-bg)',
  headerTextColor: 'var(--color-text-muted)',
  borderColor: 'var(--dt-grid-border)',
  rowHoverColor: 'var(--dt-grid-row-hover)',
  selectedRowBackgroundColor: 'var(--dt-grid-row-selected)',
  accentColor: 'var(--dt-grid-accent)',
  // type
  fontFamily: 'var(--font-sans)',
  fontSize: 13.5,
  headerFontSize: 12.5,
  headerFontWeight: 600,
  // rhythm: calm, not cramped
  spacing: 7,
  rowVerticalPaddingScale: 1.05,
  headerVerticalPaddingScale: 1.1,
  wrapperBorderRadius: 0,
  borderRadius: 6,
  cellHorizontalPaddingScale: 1.1,
  // quiet chrome
  headerColumnBorder: false,
  columnBorder: false,
  rowBorder: true,
  wrapperBorder: false,
  menuShadow: 'var(--shadow-sm)',
  popupShadow: 'var(--shadow)',
} as const;

/** A fresh theme instance (themes are immutable; one per app is fine). */
export const createDatatugGridTheme = (): Theme => themeQuartz.withParams({ ...datatugGridParams });

/** Class for the container so the page can hook layout without touching AG internals. */
export const DATATUG_GRID_CLASS = 'dt-grid';
