/**
 * The words of the demo's landing page, `/en/demo/` and `/ru/demo/` (founder 2026-10-24: "implement demo landing page and short demo opening
 * URL"). Its own small dictionary, not a part of locales/*.ts: the page exists in English and Russian only, and the other twelve home-page
 * dictionaries would otherwise carry copy for a page they never show. English is the type the Russian must satisfy.
 *
 * What the page says is inside the demo is what the public project holds (github.com/datatug/datatug-demo-project, folder demo-project-1) and
 * what the article "How the DataTug demo works" (src/pages/en/under-the-hood/how-the-demo-works.astro) shows in the live app: Chinook and
 * Northwind, about 70 saved queries, TugQL in two forms, five environments, tables, queries and boards, Quick Search. Nothing else.
 *
 * Names stay as they are in Russian (DataTug, TugQL, SQL, YAML, GitHub, Chinook, Northwind, the environments LOCAL and PROD); the repository's name
 * is code (the component sets it in <code>). tests/unit/dist.test.mjs holds the built Russian page to the same Latin-word guard as the home page.
 */
export const DEMO_PAGE_LOCALES = ['en', 'ru'] as const;
export type DemoPageLocale = (typeof DEMO_PAGE_LOCALES)[number];

export interface DemoPageCopy {
  /** `<title>`, before " — DataTug" */
  title: string;
  /** meta description, og:description */
  description: string;
  eyebrow: string;
  heading: string;
  /** the lede, around the repository name: before, the name (code), after */
  ledeBefore: string;
  ledeAfter: string;
  cta: string;
  ctaNote: string;
  /** the links beside the button: the article, its video, and the PostgreSQL playground learn page (all English only) */
  howItWorks: string;
  watchTour: string;
  sampleDatabases: string;
  insideTitle: string;
  inside: readonly { title: string; text: string }[];
  whyTitle: string;
  why: readonly { who: string; text: string }[];
  repo: string;
  closing: string;
}

const en: DemoPageCopy = {
  title: 'Live DataTug demo',
  description: 'A live DataTug demo on a public GitHub project: Chinook, Northwind and about 70 saved queries against live sample databases. No sign-up and nothing to install.',
  eyebrow: 'Live demo · No sign-up',
  heading: 'A live demo on a real project',
  ledeBefore: 'A live demo is a real DataTug project, read straight from the public GitHub repository',
  ledeAfter: ', running queries against live sample databases. Nothing to install, no account needed.',
  cta: 'Open the live demo',
  ctaNote: 'Opens in DataTug.app. Without an account the demo is read-only.',
  howItWorks: 'How the demo works',
  watchTour: 'Watch the 3-minute tour',
  sampleDatabases: 'PostgreSQL sample databases you can open',
  insideTitle: 'What’s inside',
  inside: [
    { title: 'Chinook and Northwind', text: 'Two classic sample databases, a digital music store and a trading company, served read-only.' },
    { title: 'About 70 saved queries', text: 'In SQL and TugQL. Each is a pair of files in the repository: a definition and a body.' },
    { title: 'TugQL', text: 'DataTug’s query language, in a text form and a YAML form. One query joins Chinook’s customers to World Bank population figures.' },
    { title: 'Environments', text: 'Five of them, from LOCAL to PROD, each with its own database connections.' },
    { title: 'Tables, queries and boards', text: 'Open a table, run a saved query, chart its result, or replay a board built from saved queries.' },
    { title: 'Quick search', text: 'Queries, boards, tables and columns suggested as you type, from what the project already holds.' },
  ],
  whyTitle: 'Why it may matter to you',
  why: [
    { who: 'Exploring an unfamiliar database?', text: 'Browse its tables and columns, and start from queries that already work.' },
    { who: 'Sharing queries in a team?', text: 'Saved queries are files in Git, next to your code: reviewed in pull requests, versioned with it.' },
    { who: 'Just curious?', text: 'See how DataTug works end to end, on a project you can read on GitHub.' },
  ],
  repo: 'The project on GitHub',
  closing: 'Ready when you are: the demo opens in a second.',
};

const ru: DemoPageCopy = {
  title: 'Живое демо DataTug',
  description: 'Живое демо DataTug читает публичный проект GitHub и выполняет запросы к учебным базам Chinook и Northwind. Около 70 сохранённых запросов. Без регистрации.',
  eyebrow: 'Живое демо · Без регистрации',
  heading: 'Живое демо на настоящем проекте',
  ledeBefore: 'Живое демо — это настоящий проект DataTug, который читается прямо из публичного репозитория GitHub',
  ledeAfter: ' и выполняет запросы к живым учебным базам данных. Ничего не нужно устанавливать, учётная запись не нужна.',
  cta: 'Открыть живое демо',
  ctaNote: 'Откроется в DataTug.app. Без учётной записи демо доступно только для чтения.',
  howItWorks: 'Как устроено демо',
  watchTour: 'Видеообзор на 3 минуты',
  sampleDatabases: 'Учебные базы PostgreSQL, которые можно открыть',
  insideTitle: 'Что внутри',
  inside: [
    { title: 'Chinook и Northwind', text: 'Две классические учебные базы данных — музыкальный интернет-магазин и торговая компания, доступные только для чтения.' },
    { title: 'Около 70 сохранённых запросов', text: 'На SQL и TugQL. Каждый запрос — пара файлов в репозитории: описание и текст запроса.' },
    { title: 'TugQL', text: 'Язык запросов DataTug в текстовой форме и в форме YAML. Один из запросов соединяет покупателей Chinook с данными Всемирного банка о населении.' },
    { title: 'Окружения', text: 'Их пять, от LOCAL до PROD, и у каждого свои подключения к базам данных.' },
    { title: 'Таблицы, запросы и доски', text: 'Откройте таблицу, выполните сохранённый запрос, постройте по результату график или запустите доску из сохранённых запросов.' },
    { title: 'Быстрый поиск', text: 'Запросы, доски, таблицы и столбцы подсказываются по мере ввода — из того, что уже есть в проекте.' },
  ],
  whyTitle: 'Чем это может быть полезно вам',
  why: [
    { who: 'Разбираетесь в незнакомой базе данных?', text: 'Смотрите её таблицы и столбцы и начинайте с запросов, которые уже работают.' },
    { who: 'Делитесь запросами в команде?', text: 'Сохранённые запросы — это файлы в Git рядом с кодом: их проверяют в пул-реквестах и версионируют вместе с ним.' },
    { who: 'Просто любопытно?', text: 'Посмотрите, как устроен DataTug от начала до конца, на проекте, который можно прочитать на GitHub.' },
  ],
  repo: 'Проект на GitHub',
  closing: 'Всё готово: демо открывается за секунду.',
};

export const demoPageCopy: Record<DemoPageLocale, DemoPageCopy> = { en, ru };
