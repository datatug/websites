import type { Locale } from './locale';
import { aiCopy as en } from './locales/en.ts';
import { aiCopy as ru } from './locales/ru.ts';
import { aiCopy as de } from './locales/de.ts';
import { aiCopy as es } from './locales/es.ts';
import { aiCopy as fr } from './locales/fr.ts';
import { aiCopy as it } from './locales/it.ts';
import { aiCopy as ja } from './locales/ja.ts';
import { aiCopy as ko } from './locales/ko.ts';
import { aiCopy as pl } from './locales/pl.ts';
import { aiCopy as ptBr } from './locales/pt-br.ts';
import { aiCopy as tr } from './locales/tr.ts';
import { aiCopy as uk } from './locales/uk.ts';
import { aiCopy as zhCn } from './locales/zh-cn.ts';
import { aiCopy as zhTw } from './locales/zh-tw.ts';

export const aiCopy = {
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
} satisfies Record<Locale, object>;
