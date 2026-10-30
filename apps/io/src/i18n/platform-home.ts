import type { Locale } from './locale';
import { platformHomeCopy as en } from './locales/en.ts';
import { platformHomeCopy as ru } from './locales/ru.ts';
import { platformHomeCopy as de } from './locales/de.ts';
import { platformHomeCopy as es } from './locales/es.ts';
import { platformHomeCopy as fr } from './locales/fr.ts';
import { platformHomeCopy as it } from './locales/it.ts';
import { platformHomeCopy as ja } from './locales/ja.ts';
import { platformHomeCopy as ko } from './locales/ko.ts';
import { platformHomeCopy as pl } from './locales/pl.ts';
import { platformHomeCopy as ptBr } from './locales/pt-br.ts';
import { platformHomeCopy as tr } from './locales/tr.ts';
import { platformHomeCopy as uk } from './locales/uk.ts';
import { platformHomeCopy as zhCn } from './locales/zh-cn.ts';
import { platformHomeCopy as zhTw } from './locales/zh-tw.ts';

export const platformHomeCopy = {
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
