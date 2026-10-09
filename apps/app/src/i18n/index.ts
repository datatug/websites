import { type Dict } from './locales/en';
import { LOCALES } from '../../locales.mjs';

/** Every locales/*.ts file registers itself by file name; no import list to maintain. */
const modules = import.meta.glob<Record<string, Dict>>('./locales/*.ts', { eager: true });

const DICTS: Record<string, Dict> = {};
for (const [path, mod] of Object.entries(modules)) {
  const code = path.match(/\.\/locales\/([\w-]+)\.ts$/)![1];
  const dict = mod[code];
  if (dict) DICTS[code] = dict;
}

// A listed locale with no dictionary must fail the build, not ship English under another language's URL.
for (const code of LOCALES) {
  if (!DICTS[code]) throw new Error(`datatug.app: locale "${code}" is listed in locales.mjs but src/i18n/locales/${code}.ts does not export it`);
}

export type { Dict };
export const dictionaries = DICTS;
export function dict(locale: string): Dict {
  const d = DICTS[locale];
  if (!d) throw new Error(`datatug.app: no dictionary for locale "${locale}"`);
  return d;
}
