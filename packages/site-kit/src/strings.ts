/**
 * Kit-level copy: only what is genuinely shared by both sites (chrome, status
 * labels, feature names, provenance classes, ecosystem jobs). Page copy lives in
 * each app's own dictionaries. Locales fall back to English key-by-key, so a
 * new language can ship chrome first and translate the rest later.
 */
import type { FeatureId, Status } from './features';
import type { ProvenanceId, ProvenanceTier } from './provenance';
import type { EcosystemId } from './ecosystem';

export interface KitStrings {
  chrome: {
    skipToContent: string;
    brandHome: string;
    primaryNav: string;
    menuOpen: string;
    menuClose: string;
    themeToDark: string;
    themeToLight: string;
    language: string;
    doors: { io: string; ai: string; app: string; docs: string };
  };
  github: { star: string; stars: string; dismiss: string; barLive: string };
  footer: {
    tagline: string;
    product: string;
    ecosystem: string;
    resources: string;
    legal: string;
    install: string;
    docs: string;
    github: string;
    privacy: string;
    terms: string;
    note: string;
  };
  status: Record<Status | 'concept', string>;
  statusTitle: string;
  features: Record<FeatureId, string>;
  provenance: Record<ProvenanceId, { name: string; blurb: string }>;
  tiers: Record<ProvenanceTier, { name: string; blurb: string }>;
  ecosystem: Record<EcosystemId, { job: string; blurb: string }>;
}

export const en: KitStrings = {
  chrome: {
    skipToContent: 'Skip to content',
    brandHome: 'DataTug home',
    primaryNav: 'Primary',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    language: 'Change language',
    doors: { io: 'Platform', ai: 'AI', app: 'App', docs: 'Docs' },
  },
  github: { star: 'Star on GitHub', stars: 'stars', dismiss: 'Dismiss', barLive: 'Live demo, no account' },
  footer: {
    tagline: 'Complex data. Calm interface.',
    product: 'DataTug',
    ecosystem: 'Ecosystem',
    resources: 'Resources',
    legal: 'Legal',
    install: 'Install the CLI',
    docs: 'Documentation',
    github: 'GitHub',
    privacy: 'Privacy',
    terms: 'Terms',
    note: 'Open source, built with care.',
  },
  status: {
    available: 'Available',
    preview: 'Preview',
    'in-development': 'In development',
    planned: 'Planned',
    exploring: 'Exploring',
    concept: 'Concept',
  },
  statusTitle: 'Status',
  features: {
    'cli-chat': 'Chat in the CLI and TUI',
    'browser-chat-byok': 'Browser chat with your own API key',
    'cli-managed-ai': 'Managed AI in the CLI',
    'session-handoff': 'Terminal-to-web session hand-off',
    'embed-elements': '<datatug-grid> and <datatug-chart> embeds',
    'skills-plugin': 'Skills plugin for coding agents',
    'mcp-server': 'MCP server',
    'dtql-joins': 'Cross-source DTQL joins',
    'investigation-trace': 'Inspectable investigation trace',
    'jev-decisions': 'Jev decisions in clients',
    'data-observations': 'Observations grounded in your data',
    'web-managed-ai': 'Managed AI in the web app',
    'meaninggraph-integration': 'MeaningGraph integration',
    'meaning-learning-loop': 'MeaningGraph learning loop',
    'ovdb-directory': 'OVDB Directory API',
    'project-data-ingitdb': 'Project data in inGitDB',
    'uibubbles-runtime': 'UIBubbles runtime',
    'incidentius-integration': 'Incidentius integration',
    'local-execution': 'Local execution',
    'access-policies': 'Access policies',
    'readonly-connections': 'Read-only connections',
    'approval-gates': 'Approve an investigation step',
    'meaning-masking': 'Meaning-driven masking on the server',
    'model-data-controls': 'Control over what reaches a model',
    'audit-trail': 'Audit trail merged with provenance',
    'anonymous-web-demo': 'Anonymous web demo',
    'clone-demo': 'Clone the demo project',
  },
  provenance: {
    schema: { name: 'Known from schema', blurb: 'Declared by the database itself: types, keys, constraints.' },
    declared: { name: 'Declared', blurb: 'Written down by a person or an API description.' },
    confirmed: { name: 'Human confirmed', blurb: 'Someone on the team checked it and said yes.' },
    verified: { name: 'Verified', blurb: 'Checked deterministically against the actual data.' },
    observed: { name: 'Observed', blurb: 'Seen repeatedly in queries and navigation.' },
    inferred: { name: 'Inferred from data', blurb: 'Patterns in the values point to it.' },
    ai: { name: 'AI suggested', blurb: 'A model proposed it. It still needs checking.' },
    hypothesis: { name: 'Hypothesis', blurb: 'A guess worth testing, never reused silently.' },
  },
  tiers: {
    authoritative: { name: 'Authoritative', blurb: 'Reused without asking.' },
    corroborated: { name: 'Corroborated', blurb: 'Reused, with the evidence in view.' },
    suggested: { name: 'Suggested', blurb: 'Shown, never trusted silently.' },
  },
  ecosystem: {
    datatug: { job: 'Investigate and learn', blurb: 'The workspace where you and AI work through connected data.' },
    meaninggraph: { job: 'Understand', blurb: 'What fields, values and relationships mean, with the evidence for each.' },
    ovdb: { job: 'Access and share', blurb: 'One way to reach and publish data across very different sources.' },
    ingitdb: { job: 'Persist and version data', blurb: 'Reference data and snapshots as readable files in Git.' },
    uibubbles: { job: 'Interact and extend', blurb: 'Grids, charts and inspectors that appear right inside an answer.' },
    incidentius: { job: 'Keep what incidents teach', blurb: 'Incident context and response, so the learning outlives the incident.' },
  },
};

export const ru: KitStrings = {
  chrome: {
    skipToContent: 'Перейти к содержимому',
    brandHome: 'DataTug, главная',
    primaryNav: 'Основная навигация',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    themeToDark: 'Включить тёмную тему',
    themeToLight: 'Включить светлую тему',
    language: 'Сменить язык',
    doors: { io: 'Платформа', ai: 'ИИ', app: 'Приложение', docs: 'Документация' },
  },
  github: { star: 'Звезда на GitHub', stars: 'звёзд', dismiss: 'Скрыть', barLive: 'Живое демо, без аккаунта' },
  footer: {
    tagline: 'Сложные данные. Спокойный интерфейс.',
    product: 'DataTug',
    ecosystem: 'Экосистема',
    resources: 'Ресурсы',
    legal: 'Правовая информация',
    install: 'Установить CLI',
    docs: 'Документация',
    github: 'GitHub',
    privacy: 'Конфиденциальность',
    terms: 'Условия',
    note: 'Открытый код, сделано с заботой.',
  },
  status: {
    available: 'Доступно',
    preview: 'Предпросмотр',
    'in-development': 'В разработке',
    planned: 'В планах',
    exploring: 'Исследуем',
    concept: 'Концепт',
  },
  statusTitle: 'Статус',
  features: {
    'cli-chat': 'Чат в CLI и TUI',
    'browser-chat-byok': 'Чат в браузере с вашим API-ключом',
    'cli-managed-ai': 'Управляемый ИИ в CLI',
    'session-handoff': 'Передача сессии между терминалом и вебом',
    'embed-elements': 'Встраиваемые <datatug-grid> и <datatug-chart>',
    'skills-plugin': 'Плагин навыков для агентов-программистов',
    'mcp-server': 'MCP-сервер',
    'dtql-joins': 'Соединения DTQL между источниками',
    'investigation-trace': 'Прозрачный ход расследования',
    'jev-decisions': 'Решения Jev в клиентах',
    'data-observations': 'Наблюдения, опирающиеся на ваши данные',
    'web-managed-ai': 'Управляемый ИИ в веб-приложении',
    'meaninggraph-integration': 'Интеграция с MeaningGraph',
    'meaning-learning-loop': 'Цикл обучения MeaningGraph',
    'ovdb-directory': 'OVDB Directory API',
    'project-data-ingitdb': 'Данные проекта в inGitDB',
    'uibubbles-runtime': 'Среда выполнения UIBubbles',
    'incidentius-integration': 'Интеграция с Incidentius',
    'local-execution': 'Локальное выполнение',
    'access-policies': 'Политики доступа',
    'readonly-connections': 'Подключения только для чтения',
    'approval-gates': 'Подтверждение шага расследования',
    'meaning-masking': 'Маскирование на сервере по смыслу данных',
    'model-data-controls': 'Контроль над тем, что уходит в модель',
    'audit-trail': 'Журнал аудита, объединённый с происхождением знаний',
    'anonymous-web-demo': 'Анонимное веб-демо',
    'clone-demo': 'Клонирование демо-проекта',
  },
  provenance: {
    schema: { name: 'Известно из схемы', blurb: 'Заложено в самой базе: типы, ключи, ограничения.' },
    declared: { name: 'Заявлено', blurb: 'Записано человеком или описанием API.' },
    confirmed: { name: 'Подтверждено человеком', blurb: 'Кто-то из команды проверил и согласился.' },
    verified: { name: 'Проверено', blurb: 'Детерминированно сверено с реальными данными.' },
    observed: { name: 'Наблюдалось', blurb: 'Многократно встречалось в запросах и навигации.' },
    inferred: { name: 'Выведено из данных', blurb: 'На это указывают закономерности в значениях.' },
    ai: { name: 'Предложено ИИ', blurb: 'Это предложила модель. Нужна проверка.' },
    hypothesis: { name: 'Гипотеза', blurb: 'Догадка, которую стоит проверить. Молча не применяется.' },
  },
  tiers: {
    authoritative: { name: 'Достоверное', blurb: 'Применяется без вопросов.' },
    corroborated: { name: 'Подкреплённое', blurb: 'Применяется, доказательства на виду.' },
    suggested: { name: 'Предположительное', blurb: 'Показывается, но молча не принимается.' },
  },
  ecosystem: {
    datatug: { job: 'Исследовать и учиться', blurb: 'Рабочее место, где вы и ИИ разбираетесь в связанных данных.' },
    meaninggraph: { job: 'Понимать', blurb: 'Что означают поля, значения и связи, и чем это подтверждено.' },
    ovdb: { job: 'Получать доступ и делиться', blurb: 'Единый способ добраться до очень разных источников и опубликовать данные.' },
    ingitdb: { job: 'Хранить данные и их историю', blurb: 'Справочники и снимки данных в виде читаемых файлов в Git.' },
    uibubbles: { job: 'Взаимодействовать и расширять', blurb: 'Таблицы, графики и инспекторы прямо внутри ответа.' },
    incidentius: { job: 'Сохранять уроки инцидентов', blurb: 'Контекст инцидента и реакция на него, чтобы знания пережили сам инцидент.' },
  },
};

const DICTS: Record<string, KitStrings> = { en, ru };

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

function merge<T extends object>(base: T, over: Deep<T> | undefined): T {
  if (!over) return base;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = (base as Record<string, unknown>)[k];
    out[k] = v && typeof v === 'object' && b && typeof b === 'object' ? merge(b as object, v as object) : (v ?? b);
  }
  return out as T;
}

/** Strings for a locale, falling back to English key-by-key. */
export function kitStrings(locale: string | undefined): KitStrings {
  const l = (locale ?? 'en').split('-')[0];
  return l === 'en' ? en : merge(en, DICTS[l] as Deep<KitStrings> | undefined);
}
