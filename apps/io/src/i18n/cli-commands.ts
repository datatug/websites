import type { Locale } from './locale';
import * as en from './locales/en.ts';
import * as ru from './locales/ru.ts';
import * as de from './locales/de.ts';
import * as es from './locales/es.ts';
import * as fr from './locales/fr.ts';
import * as it from './locales/it.ts';
import * as ja from './locales/ja.ts';
import * as ko from './locales/ko.ts';
import * as pl from './locales/pl.ts';
import * as ptBr from './locales/pt-br.ts';
import * as tr from './locales/tr.ts';
import * as uk from './locales/uk.ts';
import * as zhCn from './locales/zh-cn.ts';
import * as zhTw from './locales/zh-tw.ts';

/**
 * Copy for the "Powerful commands" section of the CLI page and for the two command pages
 * (/apps/cli/compare/, /apps/cli/backup-migrate/). The commands and their real output are in
 * `@datatug/site-kit/cli-examples`; this file only has words. Every claim here was run with datatug 0.78.0
 * on public sample data (see that file's header); statements the author did not run are worded as
 * "the help lists ..." or left out.
 */

export interface StepCopy { label: string; text?: string; outputLabel?: string }
export interface CommandPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lede: string;
  problemTitle: string;
  problem: string[];
  exampleTitle: string;
  exampleIntro: string;
  steps: Record<string, StepCopy>;
  agentsTitle: string;
  agentsText: string;
  agentSteps: Record<string, StepCopy>;
  agentNotes: string[];
  limitsTitle: string;
  limitsIntro: string;
  limits: string[];
  startTitle: string;
  startText: string;
  docsLabel: string;
  back: string;
  skillsNote: string;
  skillsLink: string;
  checked: string;
  pathNote: string;
  helpHint: string;
}

export interface PowerfulCopy {
  eyebrow: string;
  title: string;
  lede: string;
  more: string;
  cards: {
    compare: { title: string; text: string };
    copy: { title: string; text: string };
    queryRun: { title: string; text: string };
    scanShow: { title: string; text: string };
    skills: { title: string; text: string; link: string };
  };
  queryRunLabel: string;
  checked: string;
}

const allLocales = {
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
};

export const powerfulCopy = Object.fromEntries(
  Object.entries(allLocales).map(([loc, mod]) => [loc, mod.powerfulCopy])
) as Record<Locale, PowerfulCopy>;

export const comparePageCopy = Object.fromEntries(
  Object.entries(allLocales).map(([loc, mod]) => [loc, mod.comparePageCopy])
) as Record<Locale, CommandPageCopy>;

export const backupPageCopy = Object.fromEntries(
  Object.entries(allLocales).map(([loc, mod]) => [loc, mod.backupPageCopy])
) as Record<Locale, CommandPageCopy>;
