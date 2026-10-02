/**
 * The AG Grid half of the result island, in a module of its own so that the
 * grid (and only the grid features this page uses) is one lazily loaded chunk.
 * Registering AllCommunityModule would ship the whole library.
 */
import {
  ModuleRegistry,
  ClientSideRowModelModule,
  ClientSideRowModelApiModule,
  TextFilterModule,
  NumberFilterModule,
  RowSelectionModule,
  RowApiModule,
  RowStyleModule,
  CellStyleModule,
  ScrollApiModule,
  RenderApiModule,
  LocaleModule,
  createGrid,
  type GridApi,
  type GridOptions,
} from 'ag-grid-community';
import { createDatatugGridTheme } from '@datatug/site-kit/grid-theme';
import { GRID_LOCALES } from '../i18n/grid-locale';

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  ClientSideRowModelApiModule,
  TextFilterModule,
  NumberFilterModule,
  RowSelectionModule,
  RowApiModule,
  RowStyleModule,
  CellStyleModule,
  ScrollApiModule,
  RenderApiModule,
  LocaleModule,
]);

export async function mountGrid<T>(el: HTMLElement, locale: string, options: GridOptions<T>): Promise<GridApi<T>> {
  const localeText = await GRID_LOCALES[locale]?.();
  return createGrid<T>(el, {
    theme: createDatatugGridTheme(),
    ...(localeText ? { localeText } : {}),
    // One tab stop: Tab leaves the grid instead of walking every cell; arrow keys move inside it.
    tabToNextCell: () => false,
    tabToNextHeader: () => false,
    ...options,
  });
}
