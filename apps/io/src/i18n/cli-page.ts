import type { Locale } from './locale';
import { cliPageCopy as en } from './locales/en.ts';
import { cliPageCopy as ru } from './locales/ru.ts';
import { cliPageCopy as de } from './locales/de.ts';
import { cliPageCopy as es } from './locales/es.ts';
import { cliPageCopy as fr } from './locales/fr.ts';
import { cliPageCopy as it } from './locales/it.ts';
import { cliPageCopy as ja } from './locales/ja.ts';
import { cliPageCopy as ko } from './locales/ko.ts';
import { cliPageCopy as pl } from './locales/pl.ts';
import { cliPageCopy as ptBr } from './locales/pt-br.ts';
import { cliPageCopy as tr } from './locales/tr.ts';
import { cliPageCopy as uk } from './locales/uk.ts';
import { cliPageCopy as zhCn } from './locales/zh-cn.ts';
import { cliPageCopy as zhTw } from './locales/zh-tw.ts';

export const cliPageCopy = {
  en,
  ru,
  de,
  es,
  fr,
  it,
  ja,
  ko,
  pl,
  'pt-br': ptBr,
  tr,
  uk,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
} as const satisfies Record<Locale, object>;
