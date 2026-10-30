/**
 * The commands page (/commands/, /ru/commands/): built in every locale, in its own language, every command
 * from the skeleton present with an honest skill label, the compare JSON equal to the captured run, links to
 * datatug.io's command pages in the page's language, and linked from the skills page and the home page.
 * Reads dist/ (`pnpm build` first; skipped locally when absent, a failure in CI).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { code, shownOutput } from '@datatug/site-kit/cli-examples';
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';
import { COMMANDS, COMMANDS_ROUTE, SKILLS } from '../../src/data/structure.ts';
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { de } from '../../src/i18n/locales/de.ts';
import { es } from '../../src/i18n/locales/es.ts';
import { fr } from '../../src/i18n/locales/fr.ts';
import { it } from '../../src/i18n/locales/it.ts';
import { ja } from '../../src/i18n/locales/ja.ts';
import { ko } from '../../src/i18n/locales/ko.ts';
import { pl } from '../../src/i18n/locales/pl.ts';
import { ptBr } from '../../src/i18n/locales/pt-br.ts';
import { tr } from '../../src/i18n/locales/tr.ts';
import { uk } from '../../src/i18n/locales/uk.ts';
import { zhCn } from '../../src/i18n/locales/zh-cn.ts';
import { zhTw } from '../../src/i18n/locales/zh-tw.ts';

const dictionaries = {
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

const tag = (l) => ({ 'pt-br': 'pt-BR', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[l] || l);

const root = fileURLToPath(new URL('../..', import.meta.url));
const dist = join(root, 'dist');
const built = existsSync(join(dist, 'index.html'));
if (!built && process.env.CI) throw new Error('dist/ is missing: build the site before running the tests');
const opts = { skip: built ? false : 'dist/ not built (run `pnpm build`)' };
const at = (l, route) => join(dist, l === DEFAULT_LOCALE ? '' : l, route, 'index.html');
const read = (l, route) => readFileSync(at(l, route), 'utf8');
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

test('the dictionaries name every command in the skeleton, and the skill column agrees with the plugin skills', () => {
  const skillNames = SKILLS.map((s) => s.skill);
  for (const l of LOCALES) {
    for (const c of COMMANDS) {
      const item = dictionaries[l].commands.list.items[c.id];
      assert.ok(item?.title && item.text && item.agent, `${l}: ${c.id}`);
      if (c.skill) assert.ok(skillNames.includes(c.skill), `${c.id} claims a skill the plugin list does not have: ${c.skill}`);
    }
    assert.equal(Object.keys(dictionaries[l].commands.list.items).length, COMMANDS.length, `${l}: no stray items`);
  }
  assert.equal(COMMANDS_ROUTE, '/commands/');
  // compare, copy and query run have no skill (datatug/ai-plugin 0.0.4 has none for them)
  for (const id of ['compare', 'copy', 'queryRun']) assert.equal(COMMANDS.find((c) => c.id === id).skill, null, id);
});

test('commands page: built in every locale, with the captured compare JSON, a skill label per command, and links in the page language', opts, () => {
  for (const l of LOCALES) {
    const html = read(l, 'commands');
    const t = plain(html);
    assert.ok(t.includes(code('compare-json')) && t.includes(shownOutput('compare-json')), `${l}: captured run`);
    const cards = [...html.matchAll(/<li class="cm-card" data-command="(\w+)"/g)].map((m) => m[1]);
    assert.deepEqual(cards, COMMANDS.map((c) => c.id), `${l}: commands in order`);
    for (const c of COMMANDS) assert.ok(html.includes(`https://datatug.io/${l}${c.ioPath}`), `${l}: ${c.id} link`);
    assert.ok(html.includes(`<html lang="${tag(l)}"`), `${l}: lang`);
    const canPath = l === DEFAULT_LOCALE ? '' : `/${l}`;
    assert.ok(html.includes(`rel="canonical" href="https://datatug.ai${canPath}/commands/"`), `${l}: canonical`);
    assert.ok(html.includes(`href="${l === DEFAULT_LOCALE ? '' : `/${l}`}/skills/"`), `${l}: links to skills`);
    if (l === 'ru') assert.match(t, /Команды, которые может запускать ваш агент/);
  }
});

test('the skills page and the home page link to the commands page, in every locale', opts, () => {
  for (const l of LOCALES) {
    const prefix = l === DEFAULT_LOCALE ? '' : `/${l}`;
    assert.ok(readFileSync(at(l, 'skills'), 'utf8').includes(`href="${prefix}/commands/"`), `${l}: skills page`);
    const home = readFileSync(l === DEFAULT_LOCALE ? join(dist, 'index.html') : at(l, ''), 'utf8');
    assert.ok(home.includes(`href="${prefix}/commands/"`), `${l}: home`);
  }
});

test('the commands page is in the sitemap', opts, () => {
  const sm = readdirSitemap();
  for (const l of LOCALES) {
    const prefix = l === DEFAULT_LOCALE ? '' : `/${l}`;
    assert.ok(sm.includes(`https://datatug.ai${prefix}/commands/`), `${l}: in sitemap`);
  }
});

function readdirSitemap() {
  const f = ['sitemap-0.xml', 'sitemap-index.xml'].map((n) => join(dist, n)).filter(existsSync);
  return f.map((p) => readFileSync(p, 'utf8')).join('\n');
}
