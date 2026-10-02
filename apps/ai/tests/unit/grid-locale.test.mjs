import assert from 'node:assert/strict';
import test from 'node:test';
import { AG_GRID_LOCALE_EN } from '@ag-grid-community/locale';
import ru from '../../src/i18n/grid-locale-ru.ts';
import { GRID_LOCALES } from '../../src/i18n/grid-locale.ts';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';

test('every non-default locale has grid text (AG Grid ships none for Russian, so it is ours)', () => {
  for (const l of LOCALES.filter((x) => x !== DEFAULT_LOCALE)) assert.equal(typeof GRID_LOCALES[l], 'function', `no grid locale for ${l}`);
});

test('the Russian grid text uses real AG Grid keys, keeps placeholders, and leaves nothing in English', () => {
  for (const [k, v] of Object.entries(ru)) {
    assert.ok(k in AG_GRID_LOCALE_EN, `${k} is not an AG Grid locale key`);
    const vars = (s) => (s.match(/\$\{variable\}/g) ?? []).length;
    assert.equal(vars(v), vars(AG_GRID_LOCALE_EN[k]), `${k}: placeholder count differs`);
    if (!['thousandSeparator', 'decimalSeparator'].includes(k)) assert.match(v, /[А-Яа-яЁё]/, `${k} is not translated: ${v}`);
  }
});

test('the strings the result grid can show or announce are all translated', () => {
  // sorting, the text and number filters with their floating inputs, selection, overlays
  const needed = ['filterOoo', 'equals', 'notEqual', 'contains', 'notContains', 'startsWith', 'endsWith', 'blank', 'notBlank', 'lessThan', 'greaterThan', 'lessThanOrEqual', 'greaterThanOrEqual', 'inRange', 'inRangeStart', 'inRangeEnd', 'andCondition', 'orCondition', 'noRowsToShow', 'loadingOoo', 'ariaSortableColumn', 'ariaFilterInput', 'ariaFilterMenuOpen', 'ariaFilteringOperator', 'ariaFilterValue', 'ariaFilterFromValue', 'ariaFilterToValue', 'ariaRowSelect', 'ariaRowDeselect', 'ariaRowToggleSelection', 'ariaColumn', 'ariaColumnFiltered', 'ariaChecked', 'ariaUnchecked', 'ariaLabelColumnFilter', 'ariaSearch'];
  for (const k of needed) assert.ok(ru[k], `missing ${k}`);
});
