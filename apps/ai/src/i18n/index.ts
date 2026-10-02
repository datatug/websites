import { en, type Dict } from './locales/en';

/** Every locales/*.ts file registers itself by file name; no import list to maintain. */
const modules = import.meta.glob<Record<string, Dict>>('./locales/*.ts', { eager: true });

const DICTS: Record<string, Dict> = {};
for (const [path, mod] of Object.entries(modules)) {
  const code = path.match(/\.\/locales\/([\w-]+)\.ts$/)![1];
  const dict = mod[code];
  if (dict) DICTS[code] = dict;
}

export type { Dict };
export const dictionaries = DICTS;
export const dict = (locale: string): Dict => DICTS[locale] ?? en;
