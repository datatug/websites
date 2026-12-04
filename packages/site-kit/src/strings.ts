/**
 * Kit-level copy: only what is genuinely shared by both sites (chrome, status
 * labels, feature names, provenance classes, ecosystem jobs). Page copy lives in
 * each app's own dictionaries. Locales fall back to English key-by-key, so a
 * new language can ship chrome first and translate the rest later.
 */
import type { FeatureId, Status } from './features';
import type { ProvenanceId, ProvenanceTier } from './provenance';
import type { EcosystemId } from './ecosystem';
import type { ScenarioId } from './ask';
import type { PlatformPartId } from './platform';

export interface KitStrings {
  chrome: {
    skipToContent: string;
    primaryNav: string;
    menuOpen: string;
    menuClose: string;
    themeToDark: string;
    themeToLight: string;
    language: string;
    doors: { io: string; ai: string; app: string; docs: string; pricing: string };
    /** The skills page's entry in the header (datatug.ai only: a page of that site, not a door to another). */
    skills: string;
    /** datatug.ai's own navigation (SiteHeader `nav`): the Perimeter page, and the call to action that ends the list. */
    perimeter: string;
    getStarted: string;
  };
  github: { star: string; stars: string; dismiss: string };
  footer: {
    tagline: string;
    product: string;
    ecosystem: string;
    resources: string;
    legal: string;
    install: string;
    docs: string;
    /** The skills plugin page (datatug.ai only). */
    skills: string;
    github: string;
    privacy: string;
    terms: string;
    note: string;
    languages: string;
  };
  /** The analytics consent banner (components/AnalyticsBanner.astro) and the control that reopens it. The wording is the contract shared with the app on datatug.app. */
  analytics: {
    /** Accessible name of the banner's region. */
    label: string;
    text: string;
    accept: string;
    reject: string;
    privacy: string;
    /** The link-styled control in the footer and in the privacy notice that shows the banner again. */
    choices: string;
  };
  status: Record<Status | 'concept', string>;
  statusTitle: string;
  features: Record<FeatureId, string>;
  /** The shared platform strip (components/PlatformStrip.astro): what DataTug consists of, one line per part. Statuses come from the registry, never from these lines. */
  platform: {
    id: string;
    title: string;
    accent: string;
    lede: string;
    /** Accessible name of the list of parts. */
    label: string;
    statusLabel: string;
    mcpGuide: string;
    /** The last line of the intro on DataTug.ai: where the whole platform lives (datatug.io). Not shown on datatug.io itself. */
    whole: { label: string; link: string };
    parts: Record<PlatformPartId, { name: string; line: string; /** Names of the status chips of a part that has several, in registry order. */ chips?: string[] }>;
  };
  /** The Perimeter section of every home page (components/PerimeterSection.astro): the Perimeter film and what Perimeter is for, with a status line; its status chip's colour and data-status are the registry's (`perimeter`); its label is `chip`. */
  perimeter: {
    id: string;
    kicker: string;
    /** The status chip next to the kicker, in Perimeter's own words (founder 2026-11-05: never "In development"); the chip keeps the registry's status for its colour and data-status. */
    chip: string;
    title: string;
    accent: string;
    /** The lede in each site's voice: datatug.app (the product), datatug.ai (AI and data), datatug.io (the platform, for developers). */
    lede: { app: string; ai: string; io: string };
    /** Accessible name of the list of points. */
    pointsLabel: string;
    /** See, grant, audit: three points. */
    points: string[];
    /** The thumb's label, the link's tooltip, the player's name and the close button's name. */
    film: { title: string; play: string; player: string; close: string };
    /** The AI-agents film (films.ts `AGENTS_FILM`): the thumb's label, the link's tooltip and the player's name. datatug.ai's hero shows it; datatug.app and datatug.io show it next to the Perimeter film. */
    /** The Perimeter short film (films.ts `perimeterShortFilm`): the thumb's label, the link's tooltip and the player's name, where the section shows it (datatug.app). */
    shortFilm: { title: string; play: string; player: string };
    agentsFilm: { title: string; play: string; player: string };
    /** Under the lede: where Perimeter stands, in a confident voice: evolving fast, full capabilities coming soon. Never "unavailable" or "a vision". */
    status: string;
    /** Under the film, on every page but English: the film is in English. */
    inEnglish: string;
    /** The mark after the link to the videos page, which is in English (as datatug.app's EnOnly mark). */
    englishOnly: string;
    /** The link to datatug.app's videos page. */
    videos: string;
  };
  /** The multi-tenant reconciliation section of the home pages (components/ReconcileSection.astro): one dataset reconciled across many databases of one application (datatug/backstage spec/features/reconcile, decision 0008); its status chip is the registry's (`reconcile`). */
  reconcile: {
    id: string;
    kicker: string;
    title: string;
    accent: string;
    lede: string;
    /** The matrix: its caption, the first column's heading, a factory's name (`{name}` is A to E), and three rows: countries (must match), currencies (must match), local prices (may differ). */
    caption: string;
    datasetHeader: string;
    instance: string;
    rows: { name: string; rule: string }[];
    /** What a cell says: the legend, and each cell's text for screen readers. */
    cells: { same: string; unexpected: string; expected: string; inconclusive: string };
    /** Under the matrix: what it shows (factory C's countries list stands apart on France's currency; factory E could not be read). */
    finding: string;
    /** Accessible name of the list of points. */
    pointsLabel: string;
    /** Rules, the outlier, Perimeter, read-only: four points. */
    points: string[];
    /** Above the command: it is coming (the registry says in development). */
    cliLabel: string;
  };
  provenance: Record<ProvenanceId, { name: string; blurb: string }>;
  tiers: Record<ProvenanceTier, { name: string; blurb: string }>;
  ecosystem: Record<EcosystemId, { job: string; blurb: string }>;
  /** The reusable "Ask DataTug" composer (components/AskComposer.astro). */
  ask: {
    label: string;
    placeholder: string;
    suggestions: string;
    empty: string;
    /** PUBLIC_DEMO_LIVE=true: the call to action hands off to DataTug.app. */
    live: { cta: string; note: string; bar: string };
    /** Default: the live demo does not exist yet; the call to action opens the on-page prototype. */
    preview: { cta: string; note: string; bar: string };
    scenarios: Record<ScenarioId, { label: string; q: string; shows: string }>;
    answer: {
      label: string;
      title: string;
      unit: string;
      realBadge: string;
      preparedBadge: string;
      /** {rank} is the USA's rank per person. */
      insight: string;
      jazzTitle: string;
      jazzUnit: string;
      pathTitle: string;
      pathLinks: string[];
    };
  };
  /** Display names for the demo's countries, keyed by ISO 3166-1 alpha-3. English shows them as Chinook stores them. */
  countries: Record<string, string>;
}

export const en: KitStrings = {
  chrome: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    language: 'Change language',
    doors: { io: 'Platform', ai: 'AI', app: 'App', docs: 'Docs', pricing: 'Pricing' },
    skills: 'Skills',
    perimeter: 'Perimeter',
    getStarted: 'Get started',
  },
  github: { star: 'Star on GitHub', stars: 'stars', dismiss: 'Dismiss' },
  footer: {
    tagline: 'Complex data. Calm interface.',
    product: 'DataTug',
    ecosystem: 'Ecosystem',
    resources: 'Resources',
    legal: 'Legal',
    install: 'Install the CLI',
    docs: 'Documentation',
    skills: 'Skills plugin',
    github: 'GitHub',
    privacy: 'Privacy',
    terms: 'Terms',
    note: 'Built with care.',
    languages: 'Languages',
  },
  analytics: {
    label: 'Analytics choice',
    text: "We'd like to use Google Analytics to count visits and see which pages help. It sets cookies only if you accept.",
    accept: 'Accept analytics',
    reject: 'Reject',
    privacy: 'Privacy notice',
    choices: 'Analytics choices',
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
    'web-app': 'DataTug.app, the web app',
    'tui-app': 'Terminal app (TUI)',
    'schema-browsing': 'Schema browsing in the web app',
    'query-workspace': 'Query workspace in the web app',
    'related-records': 'Related records in the web app',
    'project-cards': 'Cards',
    'dashboards': 'Dashboards',
    'column-meanings': 'Column meanings',
    'http-queries': 'HTTP queries',
    'log-viewer': 'Log viewer',
    'public-data': 'Public data lookup in DataTug',
    'project-incidents': 'Incidents in DataTug projects',
    'cli-chat': 'Chat in the CLI and TUI',
    'browser-chat-byok': 'Browser chat with your own API key',
    'cli-managed-ai': 'Managed AI in the CLI',
    'session-handoff': 'Terminal-to-web session hand-off',
    'embed-elements': '<datatug-grid> and <datatug-chart> embeds',
    'skills-plugin': 'Skills plugin for coding agents',
    'skills-plugin-deepseek-harness': 'Skills plugin for DeepSeek Harness',
    'mcp-server': 'MCP server',
    'mcp-apps-explorer': 'MCP Apps explorer (developer preview)',
    'query-builder-ai': 'AI assistant in the query builder',
    'schema-discovery-ai': 'AI assistant in schema discovery',
    'tugql-joins': 'Cross-source TugQL joins in the CLI',
    'browser-cross-source': 'Cross-source TugQL joins in the browser',
    'investigation-trace': 'Inspectable investigation trace',
    'detective-cases': 'Detective Cases',
    'reusable-checks': 'Reusable Checks',
    'context-bag': 'Context Bag',
    'jev-decisions': 'Decisions by Jev, a decision model by TypeSafe AI',
    'data-observations': 'Observations grounded in your data',
    'web-managed-ai': 'Managed AI in the web app',
    'meaninggraph-integration': 'MeaningGraph integration',
    'meaning-learning-loop': 'MeaningGraph learning loop',
    'ovdb-directory': 'Automatic Directory discovery in DataTug',
    'project-data-ingitdb': 'inGitDB project data management in DataTug',
    'uibubbles-runtime': 'UIBubbles runtime',
    'incidentius-integration': 'Incidentius integration',
    'local-execution': 'Local execution',
    'access-policies': 'Access policies',
    'readonly-connections': 'Read-only connections',
    'approval-gates': 'Approve an investigation step',
    'meaning-masking': 'Meaning-driven masking on the server',
    'model-data-controls': 'Control over what reaches a model',
    'audit-trail': 'Audit trail merged with provenance',
    'agent-approved-writes': 'Agent changes you approve',
    'anonymous-web-demo': 'Anonymous web demo',
    'clone-demo': 'Clone the demo project',
    perimeter: 'DataTug Perimeter',
    reconcile: 'Multi-tenant reconciliation',
    'etl-pipelines': 'ETL pipelines in the CLI: runner, database sources, datasets',
    'pipeline-designer': 'Visual pipeline designer',
  },
  platform: {
    id: 'platform',
    title: 'One platform,',
    accent: 'three ways in.',
    lede: 'Explore and chat in the browser, work from the terminal, or connect an AI agent. The status of each capability is shown here.',
    label: 'The parts of DataTug',
    statusLabel: 'Status',
    mcpGuide: 'Set up MCP & the explorer →',
    whole: { label: 'The whole platform:', link: 'datatug.io' },
    parts: {
      app: { name: 'DataTug.app', line: 'Explore, query and chat over your data in the browser.', chips: ['Web app', 'AI chat', 'Managed AI'] },
      terminal: { name: 'Terminal UI & CLI', line: 'Explore projects, run TugQL, use AI chat, or script repeatable work.', chips: ['Terminal app', 'AI chat', 'Managed AI'] },
      agent: { name: 'Integrated into your AI agent', line: 'Use skills in Claude Code, connect MCP tools, or explore saved SQLite results with the MCP Apps explorer.', chips: ['Skills plugin', 'MCP server', 'MCP Apps explorer'] },
    },
  },
  perimeter: {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Evolving fast",
    "title": "Who can reach your data,",
    "accent": "and why?",
    "lede": {
      "app": "Access to your data is spread across database grants, groups and roles, and nobody sees the whole picture. Perimeter puts it in one place, next to the data you explore in DataTug.",
      "ai": "Before more people and AI agents query your data, you need to know who can reach it. Perimeter shows the whole picture, so access is decided and audited, not guessed.",
      "io": "Perimeter is one view of access across your databases: built from direct grants, groups and native database roles, with a record of every temporary grant and every action."
    },
    "pointsLabel": "What Perimeter is for",
    "points": [
      "See who can reach which data, and why: direct grants, groups and native database roles.",
      "Grant temporary access, with approval.",
      "Audit who did what, and when."
    ],
    "film": {
      "title": "Watch the Perimeter film",
      "play": "Play the DataTug Perimeter film",
      "player": "DataTug Perimeter film",
      "close": "Close video"
    },
    "shortFilm": {
      "title": "Watch the short version",
      "play": "Play the short DataTug Perimeter film",
      "player": "DataTug Perimeter, the short film"
    },
    "agentsFilm": {
      "title": "Watch the film about AI agents",
      "play": "Play the DataTug film about AI agents and your database",
      "player": "DataTug film about AI agents"
    },
    "status": "Perimeter is evolving fast. Full capabilities are coming soon.",
    "inEnglish": "The film is in English.",
    "englishOnly": "(in English)",
    "videos": "All DataTug films"
  },
  reconcile: {
    id: 'multi-tenant',
    kicker: 'Multi-tenant reconciliation',
    title: 'One application, many databases.',
    accent: 'Do they still agree?',
    lede: 'Many companies run one application as many databases: one per factory, region or tenant, each with production and test copies. DataTug recognises that they share one data model and reconciles a dataset across all of them in one pass, separating the differences you expect from the ones you don’t.',
    caption: 'Five factories, production databases',
    datasetHeader: 'Dataset',
    instance: 'Factory {name}',
    rows: [
      { name: 'Countries', rule: 'Must match' },
      { name: 'Currencies', rule: 'Must match' },
      { name: 'Local prices', rule: 'May differ' },
    ],
    cells: { same: 'Same', unexpected: 'Unexpected difference', expected: 'Expected difference', inconclusive: 'Inconclusive' },
    finding: 'Factory C stands apart: its countries list gives France the currency FRF, while A, B and D say EUR. Factory E could not be read, so it is inconclusive, never “the same”.',
    pointsLabel: 'What reconciliation does',
    points: [
      'Rules say what must match: reference data such as countries and currencies everywhere, while a local price may differ on purpose. AI can suggest a rule; it applies only once you confirm it.',
      'See which instance is the outlier, then drill down to the record and the field. Compare against an instance you name as the authority, or see how the instances split, without assuming the majority is right.',
      'Every database is read through DataTug Perimeter, with your own access. A database you cannot read is reported inconclusive, never “the same”.',
      'Read-only: DataTug finds and explains differences and never changes your data. Save the rule as a Check that runs on a schedule.',
    ],
    cliLabel: 'Coming to the CLI',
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
  ask: {
    label: 'Ask about the Chinook music store',
    placeholder: 'Ask a question about this data',
    suggestions: 'Or start with one of these',
    empty: 'Type a question first.',
    live: {
      cta: 'Ask DataTug',
      note: 'Opens the live demo in DataTug.app with your question already asked. No account needed.',
      bar: 'Live demo, no account',
    },
    preview: {
      cta: 'See how DataTug answers',
      note: 'The live demo in DataTug.app is in development. For now this opens a prototype of the investigation.',
      bar: 'Live demo in development',
    },
    scenarios: {
      'countries-music-per-capita': {
        label: 'Sales per capita',
        q: 'Which countries buy the most music relative to their population?',
        shows: 'Joins Chinook sales with World Bank population through a table of country names.',
      },
      'jazz-artists': {
        label: 'Jazz listeners',
        q: 'Which artists are most popular with customers who buy jazz?',
        shows: 'Picks the relevant tables and join paths, and asks you when it is unsure.',
      },
      'customer-artist-path': {
        label: 'How things connect',
        q: 'How is a customer connected to an artist in this data?',
        shows: 'Explains the path Customer, Invoice, InvoiceLine, Track, Album, Artist, and what each link means.',
      },
    },
    answer: {
      label: 'A preview of the answer',
      title: 'Sales per million people',
      unit: 'USD per million people',
      realBadge: 'Real demo run',
      preparedBadge: 'Prepared illustration',
      insight: 'The USA buys the most in total, yet ranks number {rank} per person.',
      jazzTitle: 'Artists most popular with jazz buyers',
      jazzUnit: 'customers',
      pathTitle: 'From a customer to an artist',
      pathLinks: ['places', 'contains', 'is for', 'belongs to', 'is by'],
    },
  },
  countries: {},
};

export const ru: KitStrings = {
  chrome: {
    skipToContent: 'Перейти к содержимому',
    primaryNav: 'Основная навигация',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    themeToDark: 'Включить тёмную тему',
    themeToLight: 'Включить светлую тему',
    language: 'Сменить язык',
    doors: { io: 'Платформа', ai: 'ИИ', app: 'Приложение', docs: 'Документация', pricing: 'Цены' },
    skills: 'Навыки',
    perimeter: 'Perimeter',
    getStarted: 'Начать',
  },
  github: { star: 'Поставить звезду на GitHub', stars: 'звёзд', dismiss: 'Скрыть' },
  footer: {
    tagline: 'Сложные данные. Спокойный интерфейс.',
    product: 'DataTug',
    ecosystem: 'Экосистема',
    resources: 'Ресурсы',
    legal: 'Правовая информация',
    install: 'Установить CLI',
    docs: 'Документация',
    skills: 'Плагин навыков',
    github: 'GitHub',
    privacy: 'Конфиденциальность',
    terms: 'Условия',
    note: 'Сделано с заботой.',
    languages: 'Языки',
  },
  analytics: {
    label: 'Выбор по аналитике',
    text: 'Мы хотели бы использовать Google Analytics, чтобы считать посещения и понимать, какие страницы полезны. Cookie устанавливаются, только если вы согласитесь.',
    accept: 'Разрешить аналитику',
    reject: 'Отклонить',
    privacy: 'Уведомление о конфиденциальности',
    choices: 'Настройки аналитики',
  },
  status: {
    available: 'Доступно',
    preview: 'Превью',
    'in-development': 'В разработке',
    planned: 'В планах',
    exploring: 'Исследуем',
    concept: 'Концепт',
  },
  statusTitle: 'Статус',
  features: {
    'web-app': 'Веб-приложение DataTug.app',
    'tui-app': 'Терминальное приложение (TUI)',
    'schema-browsing': 'Просмотр схемы в веб-приложении',
    'query-workspace': 'Рабочее место для запросов в веб-приложении',
    'related-records': 'Связанные записи в веб-приложении',
    'project-cards': 'Карточки',
    'dashboards': 'Дашборды',
    'column-meanings': 'Смысл столбцов',
    'http-queries': 'HTTP-запросы',
    'log-viewer': 'Просмотр логов',
    'public-data': 'Поиск открытых данных в DataTug',
    'project-incidents': 'Инциденты в проектах DataTug',
    'cli-chat': 'Чат в CLI и TUI',
    'browser-chat-byok': 'Чат в браузере с вашим API-ключом',
    'cli-managed-ai': 'Управляемый ИИ в CLI',
    'session-handoff': 'Передача сессии между терминалом и вебом',
    'embed-elements': 'Встраиваемые <datatug-grid> и <datatug-chart>',
    'skills-plugin': 'Плагин навыков для ИИ-агентов-разработчиков',
    'skills-plugin-deepseek-harness': 'Плагин навыков для DeepSeek Harness',
    'mcp-server': 'MCP-сервер',
    'mcp-apps-explorer': 'Просмотр в MCP Apps (для разработчиков)',
    'query-builder-ai': 'ИИ-помощник в конструкторе запросов',
    'schema-discovery-ai': 'ИИ-помощник в исследовании схемы',
    'tugql-joins': 'Соединения TugQL между источниками в CLI',
    'browser-cross-source': 'Соединения TugQL между источниками в браузере',
    'investigation-trace': 'Прозрачный ход исследования',
    'detective-cases': 'Дела Detective',
    'reusable-checks': 'Многоразовые проверки',
    'context-bag': 'Context Bag',
    'jev-decisions': 'Решения Jev, модели принятия решений от TypeSafe AI',
    'data-observations': 'Наблюдения, опирающиеся на ваши данные',
    'web-managed-ai': 'Управляемый ИИ в веб-приложении',
    'meaninggraph-integration': 'Интеграция с MeaningGraph',
    'meaning-learning-loop': 'Цикл обучения MeaningGraph',
    'ovdb-directory': 'Автоматический поиск через Directory в DataTug',
    'project-data-ingitdb': 'Управление данными проекта inGitDB в DataTug',
    'uibubbles-runtime': 'Среда выполнения UIBubbles',
    'incidentius-integration': 'Интеграция с Incidentius',
    'local-execution': 'Локальное выполнение',
    'access-policies': 'Политики доступа',
    'readonly-connections': 'Подключения только для чтения',
    'approval-gates': 'Подтверждение шага исследования',
    'meaning-masking': 'Маскирование на сервере по смыслу данных',
    'model-data-controls': 'Контроль над тем, что уходит в модель',
    'audit-trail': 'Журнал аудита, объединённый с происхождением знаний',
    'agent-approved-writes': 'Изменения агентов с вашего одобрения',
    'anonymous-web-demo': 'Анонимное веб-демо',
    'clone-demo': 'Клонирование демо-проекта',
    perimeter: 'DataTug Perimeter',
    reconcile: 'Сверка между тенантами',
    'etl-pipelines': 'ETL-конвейеры в CLI: запуск, базы как источники, наборы данных',
    'pipeline-designer': 'Визуальный конструктор конвейеров',
  },
  platform: {
    id: 'platform',
    title: 'Одна платформа,',
    accent: 'три способа начать.',
    lede: 'Исследуйте данные и общайтесь с ИИ в браузере, работайте в терминале или подключите ИИ-агента. Статус каждой возможности указан отдельно.',
    label: 'Части DataTug',
    statusLabel: 'Статус',
    mcpGuide: 'Настроить MCP и обозреватель →',
    whole: { label: 'Вся платформа:', link: 'datatug.io' },
    parts: {
      app: { name: 'DataTug.app', line: 'Исследуйте данные, выполняйте запросы и общайтесь с ИИ в браузере.', chips: ['Веб-приложение', 'ИИ-чат', 'Управляемый ИИ'] },
      terminal: { name: 'Терминальный интерфейс и CLI', line: 'Исследуйте проекты, запускайте TugQL, общайтесь с ИИ или автоматизируйте повторяющиеся задачи.', chips: ['Терминальное приложение', 'ИИ-чат', 'Управляемый ИИ'] },
      agent: { name: 'Интеграция с ИИ-агентом', line: 'Используйте навыки в Claude Code, подключайте MCP-инструменты или изучайте результаты SQLite в обозревателе MCP Apps.', chips: ['Плагин навыков', 'MCP-сервер', 'Обозреватель MCP Apps'] },
    },
  },
  perimeter: {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Быстро развивается",
    "title": "Кто может добраться до ваших данных",
    "accent": "и почему?",
    "lede": {
      "app": "Доступ к данным разбросан по правам в базах, группам и ролям, и целиком его не видит никто. Perimeter собирает его в одном месте, рядом с данными, которые вы исследуете в DataTug.",
      "ai": "Прежде чем ваши данные начнут запрашивать больше людей и ИИ-агентов, нужно знать, кто может до них добраться. Perimeter показывает всю картину: доступ выдаётся и проверяется осознанно, а не наугад.",
      "io": "Perimeter — единый взгляд на доступ ко всем вашим базам: из прямых прав, групп и собственных ролей СУБД, с записью каждого временного доступа и каждого действия."
    },
    "pointsLabel": "Для чего нужен Perimeter",
    "points": [
      "Видно, кто может добраться до каких данных и почему: прямые права, группы и собственные роли СУБД.",
      "Временный доступ — с согласованием.",
      "Аудит: кто что сделал и когда."
    ],
    "film": {
      "title": "Смотреть фильм о Perimeter",
      "play": "Воспроизвести фильм о DataTug Perimeter",
      "player": "Фильм о DataTug Perimeter",
      "close": "Закрыть видео"
    },
    "shortFilm": {
      "title": "Смотреть короткую версию",
      "play": "Воспроизвести короткий фильм о DataTug Perimeter",
      "player": "DataTug Perimeter, короткий фильм"
    },
    "agentsFilm": {
      "title": "Смотреть фильм об ИИ-агентах",
      "play": "Воспроизвести фильм DataTug об ИИ-агентах и вашей базе данных",
      "player": "Фильм DataTug об ИИ-агентах"
    },
    "status": "Perimeter стремительно развивается. Полные возможности — совсем скоро.",
    "inEnglish": "Фильм на английском.",
    "englishOnly": "(англ.)",
    "videos": "Все фильмы о DataTug"
  },
  reconcile: {
    id: 'multi-tenant',
    kicker: 'Сверка между тенантами',
    title: 'Одно приложение, много баз данных.',
    accent: 'Совпадают ли они?',
    lede: 'Многие компании запускают одно приложение как много баз данных: по одной на завод, регион или тенанта, и у каждой есть рабочая и тестовая копии. DataTug узнаёт, что у них одна модель данных, и сверяет набор данных во всех базах за один проход, отделяя ожидаемые различия от неожиданных.',
    caption: 'Пять заводов, рабочие базы данных',
    datasetHeader: 'Набор данных',
    instance: 'Завод {name}',
    rows: [
      { name: 'Страны', rule: 'Должны совпадать' },
      { name: 'Валюты', rule: 'Должны совпадать' },
      { name: 'Местные цены', rule: 'Могут различаться' },
    ],
    cells: { same: 'Совпадает', unexpected: 'Неожиданное различие', expected: 'Ожидаемое различие', inconclusive: 'Нет вывода' },
    finding: 'Завод C выделяется: в его списке стран валюта Франции — FRF, а на заводах A, B и D — EUR. Базу завода E прочитать не удалось, поэтому по ней «нет вывода», а не «совпадает».',
    pointsLabel: 'Что делает сверка',
    points: [
      'Правила задают, что должно совпадать: справочники вроде стран и валют — везде, а местная цена может различаться намеренно. ИИ может предложить правило, но оно действует только после вашего подтверждения.',
      'Видно, какой экземпляр выбивается, и можно спуститься до записи и поля. Сравнивайте с экземпляром, который вы назначили эталоном, или смотрите, как разделились экземпляры, не считая большинство правым.',
      'Каждая база читается через DataTug Perimeter, с вашими собственными правами. Базу, которую нельзя прочитать, отчёт помечает «нет вывода», а не «совпадает».',
      'Только чтение: DataTug находит и объясняет различия и никогда не меняет ваши данные. Сохраните правило как проверку, которая запускается по расписанию.',
    ],
    cliLabel: 'Скоро в CLI',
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
    datatug: { job: 'Исследовать и учиться', blurb: 'Среда, где вы и ИИ разбираетесь в связанных данных.' },
    meaninggraph: { job: 'Понимать', blurb: 'Что означают поля, значения и связи, и чем это подтверждено.' },
    ovdb: { job: 'Получать доступ и делиться', blurb: 'Единый способ добраться до очень разных источников и опубликовать данные.' },
    ingitdb: { job: 'Хранить данные и их историю', blurb: 'Справочники и снимки данных в виде читаемых файлов в Git.' },
    uibubbles: { job: 'Взаимодействовать и расширять', blurb: 'Таблицы, графики и инспекторы прямо внутри ответа.' },
    incidentius: { job: 'Сохранять уроки инцидентов', blurb: 'Контекст инцидента и реакция на него, чтобы знания пережили сам инцидент.' },
  },
  ask: {
    label: 'Спросите о музыкальном магазине Chinook',
    placeholder: 'Задайте вопрос об этих данных',
    suggestions: 'Или начните с одного из этих',
    empty: 'Сначала введите вопрос.',
    live: {
      cta: 'Спросить DataTug',
      note: 'Открывает живое демо в DataTug.app: вопрос уже задан. Аккаунт не нужен.',
      bar: 'Живое демо, без аккаунта',
    },
    preview: {
      cta: 'Посмотреть, как отвечает DataTug',
      note: 'Живое демо в DataTug.app ещё в разработке. Пока здесь, на странице, открывается прототип исследования.',
      bar: 'Живое демо в разработке',
    },
    scenarios: {
      'countries-music-per-capita': {
        label: 'Продажи на душу населения',
        q: 'Какие страны покупают больше всего музыки в расчёте на душу населения?',
        shows: 'Соединяет продажи Chinook с данными Всемирного банка о населении через таблицу названий стран.',
      },
      'jazz-artists': {
        label: 'Любители джаза',
        q: 'Каких исполнителей чаще всего слушают клиенты, покупающие джаз?',
        shows: 'Выбирает нужные таблицы и пути соединения и спрашивает вас, когда не уверен.',
      },
      'customer-artist-path': {
        label: 'Как всё связано',
        q: 'Как в этих данных связаны клиент и исполнитель?',
        shows: 'Объясняет путь Customer, Invoice, InvoiceLine, Track, Album, Artist и смысл каждой связи.',
      },
    },
    answer: {
      label: 'Как выглядит ответ',
      title: 'Продажи на миллион жителей',
      unit: 'USD на миллион жителей',
      realBadge: 'Реальный запуск демо',
      preparedBadge: 'Подготовленная иллюстрация',
      insight: 'США покупают больше всех в сумме, но в расчёте на человека занимают {rank}-е место.',
      jazzTitle: 'Исполнители, популярные у покупателей джаза',
      jazzUnit: 'клиентов',
      pathTitle: 'От клиента к исполнителю',
      pathLinks: ['оформляет', 'содержит', 'относится к', 'входит в', 'принадлежит'],
    },
  },
  countries: {
    IRL: 'Ирландия', CZE: 'Чехия', FIN: 'Финляндия', CAN: 'Канада', PRT: 'Португалия', NOR: 'Норвегия',
    DNK: 'Дания', HUN: 'Венгрия', AUT: 'Австрия', SWE: 'Швеция', BEL: 'Бельгия', FRA: 'Франция',
    CHL: 'Чили', NLD: 'Нидерланды', DEU: 'Германия', GBR: 'Великобритания', USA: 'США', AUS: 'Австралия',
    POL: 'Польша', BRA: 'Бразилия', ARG: 'Аргентина', ESP: 'Испания', ITA: 'Италия', IND: 'Индия',
  },
};

import { es } from './locales/es.ts';
import { de } from './locales/de.ts';
import { fr } from './locales/fr.ts';
import { it } from './locales/it.ts';
import { pl } from './locales/pl.ts';
import { ptbr } from './locales/pt-br.ts';
import { tr } from './locales/tr.ts';
import { uk } from './locales/uk.ts';
import { ja } from './locales/ja.ts';
import { zhcn } from './locales/zh-cn.ts';
import { zhtw } from './locales/zh-tw.ts';
import { ko } from './locales/ko.ts';

export { es, de, fr, it, pl, ptbr as ptBr, tr, uk, ja, zhcn as zhCn, zhtw as zhTw, ko };

const DICTS: Record<string, Deep<KitStrings>> = {
  en,
  ru,
  es,
  de,
  fr,
  it,
  pl,
  'pt-br': ptbr,
  tr,
  uk,
  ja,
  'zh-cn': zhcn,
  'zh-tw': zhtw,
  ko,
};

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

function merge<T extends object>(base: T, over: Deep<T> | undefined): T {
  if (!over) return base;
  const out = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(over)) {
    const b = (base as Record<string, unknown>)[k];
    // a list is replaced whole: merging it key by key would turn it into an object (no .map)
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && b && typeof b === 'object' ? merge(b as object, v as object) : (v ?? b);
  }
  return out as T;
}

/** Strings for a locale, falling back to English key-by-key. */
export function kitStrings(locale: string | undefined): KitStrings {
  const code = (locale ?? 'en').toLowerCase();
  const dict = DICTS[code] ?? DICTS[code.split('-')[0]];
  return !dict || code === 'en' ? en : merge(en, dict as Deep<KitStrings>);
}

/** Display name of a demo country in a locale: the localized name when the kit has one, else the name as Chinook stores it. */
export function countryName(locale: string | undefined, row: { iso3: string; country: string }): string {
  return kitStrings(locale).countries[row.iso3] ?? row.country;
}
