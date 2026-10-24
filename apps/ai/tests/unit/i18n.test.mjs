import assert from 'node:assert/strict';
import test from 'node:test';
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
import { LOCALES, DEFAULT_LOCALE } from '../../locales.mjs';
import { DIFFERS, WAYS, CHANNELS, MODELS, HOMES, SAFETY, JOURNEY, SKILLS, AGENTS, PLUGIN, SKILLS_ROUTE } from '../../src/data/structure.ts';
import { fmt, placeholdersOf } from '../../src/lib/format.ts';
import { TARGET_TRACE, REAL_RUN, SOURCES_JOINED } from '../../src/mock/investigation.ts';
import { MEANING_NODES, MEANING_EVIDENCE } from '../../src/mock/meaning.ts';
import { observations } from '../../src/mock/observations.ts';
import { FEATURES } from '@datatug/site-kit/features';
import { COUNTRY_ROWS, HERO_RUN } from '@datatug/site-kit/demo';

const DICTS = {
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

/** Flatten to "path -> value" for leaves; arrays index by position. */
function leaves(node, path = '', out = new Map()) {
  if (typeof node === 'string' || typeof node === 'number') out.set(path, node);
  else if (Array.isArray(node)) node.forEach((v, i) => leaves(v, `${path}[${i}]`, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) leaves(v, path ? `${path}.${k}` : k, out);
  return out;
}
const placeholders = (s) => placeholdersOf(String(s)).join(',');

test('there is a dictionary for every configured locale, and English is the default', () => {
  assert.deepEqual(Object.keys(DICTS).sort(), [...LOCALES].sort());
  assert.equal(DEFAULT_LOCALE, 'en');
});

test('every locale has exactly the same keys, list lengths and placeholders as English', () => {
  const a = leaves(en);
  for (const [code, d] of Object.entries(DICTS)) {
    if (code === 'en') continue;
    const b = leaves(d);
    assert.deepEqual([...b.keys()].sort(), [...a.keys()].sort(), `key mismatch in ${code}`);
    for (const [k, v] of a) {
      if (typeof v !== 'string') continue;
      assert.equal(placeholders(b.get(k)), placeholders(v), `placeholder mismatch at ${k} in ${code}`);
      assert.ok(String(b.get(k)).trim().length > 0, `empty string at ${k} in ${code}`);
    }
  }
});

test('Russian copy is Russian: every prose string contains Cyrillic', () => {
  // Identifiers, product names and code are the same in every language.
  const neutral = (k, v) => /(^|\.)id$/.test(k) || /^[\w.\-→ ·/,"'()<>:{}~$]+$/.test(v) && v.split(' ').length <= 3;
  let checked = 0;
  for (const [k, v] of leaves(ru)) {
    if (typeof v !== 'string' || neutral(k, v)) continue;
    assert.match(v, /[А-Яа-яЁё]/, `ru string at ${k} is not Russian: ${v}`);
    checked++;
  }
  assert.ok(checked > 250, `only ${checked} prose strings checked`);
});

test('Russian wording: one word for "investigation", and the agreed product phrases', () => {
  const all = [...leaves(ru).values()].filter((v) => typeof v === 'string').join('\n');
  assert.doesNotMatch(all, /расследовани/i, 'use «исследование», not «расследование»');
  assert.match(all, /Jev, модель принятия решений от TypeSafe AI|Jev — модель принятия решений от TypeSafe AI|Jev, модел[ьи] принятия решений (от|компании) TypeSafe AI/);
});

test('Jev is always introduced as a decision model by TypeSafe AI', () => {
  for (const [k, v] of leaves(en)) {
    if (typeof v !== 'string' || !/\bJev\b/.test(v)) continue;
    assert.match(v, /Jev, a decision model by TypeSafe AI/, `en ${k}: ${v}`);
  }
  for (const [k, v] of leaves(ru)) {
    if (typeof v !== 'string' || !/\bJev\b/.test(v)) continue;
    assert.match(v, /TypeSafe AI/, `ru ${k}: ${v}`);
  }
});

test('honesty: the copy claims what is true today', () => {
  for (const d of [en, ru]) {
    const s = JSON.stringify(d);
    assert.doesNotMatch(s, /datatug --tui/, 'the terminal UI starts with `datatug`');
    assert.doesNotMatch(s, /~\s?4\s?(s|с)\b/, 'the measured run takes about a second');
  }
  assert.match(en.interfaces.models.managed.text, /prompts, the schema and the query text go to the cloud\. Row values do not\./);
  assert.match(en.safety.items['access-policies'], /With no policy set, access is unrestricted/);
  // whichever mode is built, the lede says what is next; only the fallback narrows the claim to the CLI
  for (const lede of [en.hero.lede.live, en.hero.lede.preview]) assert.match(lede, /shared meaning and memory are what we are building next\./i);
  assert.match(en.hero.lede.preview, /work today in the CLI\. The evidence trail, shared meaning and memory are what we are building next\./);
  assert.match(ru.hero.lede.preview, /уже сегодня работают в CLI/);
  assert.doesNotMatch(en.hero.lede.live, /\bCLI\b/, 'the live lede keeps the approved wording, with no "in the CLI" qualifier');
  // the shared social card and the fallback meta text do not claim that the evidence trail works
  assert.doesNotMatch([en.og.sub, ru.og.sub, en.meta.description.preview, en.meta.siteDescription.preview, ru.meta.siteDescription.preview].join(' '), /with their evidence|evidence behind|доказательствами за|вместе с доказательствами/i);
  assert.match(en.start.preview.lede, /in development/);
  assert.doesNotMatch(en.start.preview.ask.text, /^Run a question/);
});

test('the hero lede carries the {skills} placeholder once in every locale and mode, and the link text is a non-empty string with no markup', () => {
  for (const [loc, d] of Object.entries(DICTS)) {
    for (const mode of ['live', 'preview']) {
      const lede = d.hero.lede[mode];
      assert.equal(lede.split('{skills}').length - 1, 1, `${loc} ${mode}: {skills} exactly once`);
      assert.deepEqual(placeholdersOf(lede), ['skills'], `${loc} ${mode}: no other placeholder`);
      assert.doesNotMatch(lede, /<[^>]+>/, `${loc} ${mode}: no HTML in the dictionary`);
    }
    assert.ok(d.hero.skillsLink.trim().length > 0, `${loc}: skillsLink`);
    assert.doesNotMatch(d.hero.skillsLink, /[<>{}]/, `${loc}: skillsLink is plain text`);
  }
  assert.equal(en.hero.skillsLink, 'DataTug AI skills');
  assert.match(ru.hero.skillsLink, /навык/, 'ru: the same word as the skills page («навыки»)');
});

test('the header names the skills page with the page\'s own word in both languages', async () => {
  const { en: kitEnglish, ru: kitRussian } = await import('@datatug/site-kit/strings');
  assert.equal(kitEnglish.chrome.skills, 'Skills');
  assert.equal(kitRussian.chrome.skills, 'Навыки');
  assert.match(ru.skills.title + ' ' + ru.skills.accent, /навыки/i, 'the skills page itself says «навыки»');
});

test('page skeleton ids are all named in the dictionaries (locales cannot reorder or drop items)', () => {
  for (const d of Object.values(DICTS)) {
    for (const x of DIFFERS) assert.ok(d.investigate.differs[x.id], x.id);
    for (const x of WAYS) assert.ok(d.ways[x.id].title && d.ways[x.id].text, x.id);
    for (const x of CHANNELS) assert.ok(d.interfaces.channels[x.id], x.id);
    for (const x of MODELS) assert.ok(d.interfaces.models[x.id], x.id);
    for (const x of HOMES) assert.ok(d.data.homes[x.id], x.id);
    for (const x of JOURNEY) assert.ok(d.start.journey[x.id], x.id);
    for (const f of SAFETY) assert.ok(d.safety.items[f], f);
    for (const s of TARGET_TRACE) assert.ok(d.trace.steps[s.id].title && d.trace.steps[s.id].summary, s.id);
    for (const n of MEANING_NODES) assert.ok(d.meaning.nodes[n].kind, n);
    for (const list of Object.values(MEANING_EVIDENCE)) for (const e of list) assert.ok(d.meaning.evidence[e.key], e.key);
    for (const f of TARGET_TRACE.flatMap((s) => s.facts)) {
      assert.ok(d.trace.facts[f.k], `fact ${f.k}`);
      if (f.v.startsWith('@')) assert.ok(d.trace.mechanisms[f.v.slice(1)] ?? d.trace.sources[f.v.slice(1)], `value ${f.v}`);
    }
  }
});

test('every feature referenced by the page skeleton exists in the shared status registry', () => {
  const ids = [...DIFFERS.map((d) => d.feature), ...WAYS.flatMap((w) => w.features), ...CHANNELS.flatMap((c) => c.features), ...MODELS.flatMap((m) => m.features), ...SAFETY, ...JOURNEY.map((j) => j.feature), ...TARGET_TRACE.map((t) => t.feature).filter(Boolean)];
  for (const id of ids) assert.ok(id in FEATURES, `unknown feature ${id}`);
});

test('three ways: browser, terminal and agent match the platform model; planned workspace AI remains supporting content', () => {
  assert.deepEqual(WAYS.map((w) => w.id), ['browser', 'terminal', 'agent']);
  // query-builder and schema-discovery AI stay visible below the three available platform paths, with planned copy and status.
  for (const f of ['query-builder-ai', 'schema-discovery-ai']) assert.equal(FEATURES[f].status, 'planned', f);
  assert.match(en.ways.build.text, /This is planned, not built yet/);
  assert.match(ru.ways.build.text, /в планах, пока не сделано/);
  // The developer explorer and broad planned UIBubbles composition have separate contracts.
  assert.match(en.ways.agent.text, /MCP Apps explorer developer preview/);
  assert.match(ru.ways.agent.text, /Обозреватель MCP Apps для разработчиков/);
  assert.equal(FEATURES['mcp-apps-explorer'].status, 'preview');
  assert.equal(FEATURES['uibubbles-runtime'].status, 'planned');
  assert.match(en.ways.agent.text, /contributor reference host/);
  assert.match(ru.ways.agent.text, /эталонным клиентом для разработчиков/);
  assert.match(ru.ways.build.title + ru.ways.agent.title, /ИИ-агент/);
  assert.match(ru.ways.build.text, /конструкторе запросов/);
  assert.match(ru.ways.build.text, /исследовании схемы/);
  for (const d of [en, ru]) assert.doesNotMatch(JSON.stringify(d.ways), /\bJev\b|Cursor|Copilot|ChatGPT|Gemini/);
  // The terminal entry opens AI chat; the browser and agent paths remain explicit.
  assert.equal(WAYS[0].command, 'DataTug.app');
  assert.equal(WAYS[1].command, 'datatug chat');
  assert.equal(WAYS[2].command, '/plugin install datatug@sneat-co');
  assert.match(en.ways.browser.text, /chat over your data/);
  assert.match(en.ways.terminal.text, /chat with AI/);
});

test('the trace separates what happened from target behaviour, and nothing invented is marked as real', () => {
  const real = TARGET_TRACE.filter((s) => s.happened);
  const target = TARGET_TRACE.filter((s) => !s.happened);
  assert.deepEqual(real.map((s) => s.id), ['mismatch', 'mapping', 'join', 'metric']);
  assert.deepEqual(target.map((s) => s.id), ['understand', 'country', 'sources']);
  for (const s of target) {
    assert.ok(s.feature, `${s.id}: target behaviour must name the feature whose status applies`);
    assert.notEqual(FEATURES[s.feature].status, 'available', `${s.id}: target behaviour cannot be an available feature`);
  }
  for (const s of real) assert.ok(!s.provenance.includes('ai'), `${s.id}: the real run called no model`);
  assert.equal(SOURCES_JOINED, 3);
  assert.equal(REAL_RUN.command, 'datatug query run sales/chinook-sales-per-capita');
  assert.equal(HERO_RUN.counts.aiTokens, 0);
});

test('fmt fills placeholders and leaves unknown ones visible', () => {
  assert.equal(fmt('{n} of {total}', { n: 1, total: 24 }), '1 of 24');
  assert.equal(fmt('a {x}', {}), 'a {x}');
});

test('the follow-up observations are computed from the recorded rows, not typed by hand', () => {
  const [usa, leaders, small] = observations(COUNTRY_ROWS);
  assert.deepEqual(usa.rows, ['USA']);
  assert.equal(usa.vars.sales, 523.06);
  assert.equal(usa.vars.pm.toFixed(2), '1.53');
  assert.equal(usa.vars.rank, 17);
  assert.deepEqual(leaders.rows, ['IRL', 'CZE']);
  assert.equal(leaders.vars.a.toFixed(2), '8.32');
  assert.equal(leaders.vars.b.toFixed(2), '8.29');
  assert.equal(small.rows.length, 10);
  assert.equal(small.vars.n, 9, 'nine of the top ten have fewer than 11 million people; Canada is the exception');
  for (const d of [en, ru]) for (const o of [usa, leaders, small]) assert.ok(d.result.follow.items[o.id], o.id);
});

test('skills page: every skill and agent is named in both dictionaries, with a note exactly where the skill is not ready', () => {
  for (const [code, d] of Object.entries(DICTS)) {
    for (const x of SKILLS) {
      const item = d.skills.list.items[x.id];
      assert.ok(item?.text, `${code}: skill ${x.id}`);
      assert.equal('note' in item, 'note' in x, `${code}: ${x.id} has a note iff the skill is not ready`);
    }
    for (const a of AGENTS) assert.ok(d.skills.agents.items[a.id].name && d.skills.agents.items[a.id].text, `${code}: agent ${a.id}`);
    for (const id of Object.keys(d.skills.list.items)) assert.ok(SKILLS.some((x) => x.id === id), `${code}: dictionary names a skill the plugin list does not have: ${id}`);
    assert.ok(d.ways.agent.more, `${code}: the first way links to the skills page`);
  }
});

test('skills page: statuses are honest, and commands live in the skeleton, never in a dictionary', () => {
  const status = (x) => (x.feature ? FEATURES[x.feature].status : x.status);
  // a skill that is ready says nothing about what is missing; one that is not carries a note and is not "available"
  for (const x of SKILLS) assert.equal(status(x) === 'available', !x.note, x.id);
  // The UI query-builder contract stays planned independently of the local stdio MCP server.
  assert.deepEqual(SKILLS.find((x) => x.id === 'builder').feature, 'query-builder-ai');
  assert.equal(FEATURES['mcp-server'].status, 'available');
  assert.equal(FEATURES['query-builder-ai'].status, 'planned');
  // Claude Code reads the registry; Codex and Cursor are not installable from the marketplace this page names
  assert.equal(AGENTS[0].feature, 'skills-plugin');
  for (const a of AGENTS.slice(1)) assert.notEqual(a.status, 'available', a.id);
  assert.match(en.skills.agents.items.codex.text, /Not installable from this marketplace yet/);
  // the plugin facts the page prints (sneat-co/ai-marketplace marketplace.json, datatug/ai-plugin skills/)
  assert.equal(PLUGIN.marketplace, '/plugin marketplace add sneat-co/ai-marketplace');
  assert.equal(PLUGIN.install, '/plugin install datatug@sneat-co');
  assert.equal(PLUGIN.installSkill, '/datatug:datatug-install');
  assert.deepEqual(SKILLS.map((x) => x.skill), ['datatug-install', 'datatug-init', 'datatug-projects', 'datatug-scan', 'datatug-validate', 'datatug-serve', 'datatug-datasets', 'datatug-queries', 'datatug-query-builder']);
  assert.equal(SKILLS_ROUTE, '/skills/');
  for (const d of [en, ru]) assert.doesNotMatch(JSON.stringify(d.skills), /\/plugin |@sneat-co|datatug:datatug-/, 'commands are not copy');
  // plain wording: no competitor, no Jev, and nothing that promises Codex or Cursor
  for (const d of [en, ru]) assert.doesNotMatch(JSON.stringify(d.skills), /\bJev\b|Copilot|ChatGPT|Gemini/);
});
