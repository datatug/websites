/**
 * Every destination the landing links to, in ONE place, so a later step that moves a page here (or somewhere else) is a
 * change to this file and nothing else. Components and dictionaries hold no address.
 *
 * Why every address that is not this site's own page is a FULL address: on datatug.app any path the landing does not own
 * (`/en/*`, `/ru/*`, `/static/*`, `robots.txt` and the favicons) is answered by the app with status 200, so a root-relative
 * link to a page that is not built here would never show up as broken. tests/unit/dist.test.mjs fails on one.
 *
 * Four kinds:
 *   the app           datatug.app/login and datatug.app/home (the two constants live in the kit, next to DOORS.app)
 *   this site         the home page, the feature pages and the six inner pages (ways to use, the knowledge graph, pricing, compare, terms, privacy). They are the ONLY
 *                     root-relative addresses here, because this Worker answers them (`/` and `/en/*`). The inner pages are English only: there
 *                     is no `/ru/<page>/`, so the Russian home page links to the English page too (and says so, components/EnOnly.astro).
 *   stays on .io      pages that stay on datatug.io for good: the documentation, the installer, the CLI page, the AI page, "built with"
 */
import { APP_HOME_URL, APP_SIGN_IN_URL, DOORS, PRICING_PATH } from '@datatug/site-kit/ecosystem';
import { features, type FeatureSlug } from './content/features.ts';
import { ARTICLES } from './content/pain-points.ts';
import { SOLUTIONS } from './content/solutions.ts';
import { PERSONAS } from './content/personas.ts';
import { VIDEO_LOCALES } from './data/videos.ts';
import { DEMO_PAGE_LOCALES } from './i18n/demo-page.ts';
import { etlPath } from '@datatug/site-kit/etl';

const IO = DOORS.io;

export const LINKS = {
  // the app
  signIn: APP_SIGN_IN_URL,
  getStarted: APP_HOME_URL,
  openApp: APP_HOME_URL,
  demoChinookCustomerInvoices: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/query/demodb%2Fchinook-customer-invoice-join?id=demodb%2Fchinook-customer-invoice-join&editor=text&env=local&example=customer-invoices',
  // the hero's first button: the demo project's own front door, open to everyone without an account
  // The live demo's short opening address: DataTug.app's /demo/start opens the demo project (founder 2026-10-24; it behaves exactly as `/demo?…`
  // did, and bare `/demo` is now this site's demo page, see `demoPage` below and DEMO_REDIRECT in astro.config.mjs).
  demoProjectStart: 'https://datatug.app/demo/start',
  demoRepo: 'https://github.com/datatug/datatug-demo-project',
  demoProject: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/overview',
  // The one graded exercise released today. Pinned by the demo-project commit, the challenge
  // revision and its nine fixtures: a mutable "latest" address would not be the same exercise.
  challengeDeleteDuplicates: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/challenge/delete-duplicates/v/1?commit=2367ff86532b01bb2309a5b5b6e79713446e4862',
  demoSavedQueries: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/queries?order-tags-by=count&tab=shared',
  demoCustomerCard: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/card/customer',
  demoShowcaseBoard: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/board/showcase',
  demoIncidents: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/incidents',
  demoMeanings: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/meanings',

  // stays on datatug.io
  docs: `${IO}/docs/`,
  install: `${IO}/install/`,
  cli: `${IO}/apps/cli/`,
  ai: `${IO}/ai/`,
  builtWith: `${IO}/built-with/`,

  // this site: the home page, and the inner pages (English only)
  home: '/',
  learn: '/en/learn/',
  painPoints: '/en/pain-points/',
  features: '/en/features/',
  /** The five problem-first solution landings' overview (src/content/solutions.ts); each solution is at `/en/solutions/<slug>/`. */
  solutions: '/en/solutions/',
  /** The eight persona pages' index (src/content/personas.ts); each persona is at `/en/for/<slug>/`. */
  personas: '/en/for/',
  /** The Incident Replay landing: a feature page shaped like the others, but describing planned work. Bare `/features/incident-replay` redirects here (astro.config.mjs, wrangler.jsonc). */
  incidentReplay: '/en/features/incident-replay/',
  underTheHood: '/en/under-the-hood/',
  ovdbSessionStorage: '/en/under-the-hood/ovdb-session-storage/',
  toolsWeBuilt: '/en/under-the-hood/tools-we-built/',
  howTheDemoWorks: '/en/under-the-hood/how-the-demo-works/',
  /** The demo tour video, in the article above (the figure's id). */
  demoTour: '/en/under-the-hood/how-the-demo-works/#tour',
  /** The demo's landing page in English; `demoPageHref` gives the Russian one. Bare datatug.app/demo redirects here. */
  demoPage: '/en/demo/',
  /** The ETL landing in English; `etlHref` gives the Russian one (`/ru/etl/`). English and Russian only (src/i18n/etl-page.ts). */
  etl: '/en/etl/',
  /** The videos page in English; `videosHref` gives the Russian one (`/ru/videos/`). */
  videos: '/en/videos/',
  waysToUse: '/en/ways-to-use/',
  waysToUseUseCases: '/en/ways-to-use/#use-cases',
  waysToUseIntegrations: '/en/ways-to-use/#integrations',
  knowledgeGraph: '/en/knowledge-graph/',
  /** The pricing page: moved here from datatug.io (the kit's PRICING_PATH, one constant for every site that links to it). */
  pricing: PRICING_PATH,
  compare: '/en/compare/',
  compareChat2db: '/en/compare/chat2db/',
  compareDatagrip: '/en/compare/datagrip/',
  compareDbeaver: '/en/compare/dbeaver/',
  compareDbeaverVsDatagrip: '/en/compare/dbeaver-vs-datagrip/',
  mcpServer: '/en/features/mcp-server/',
  /** SQL CLI tool and terminal database client. A guide, not a shipped-feature registry entry. */
  sqlCli: '/en/features/cli/',
  queryFirestoreWithSql: '/en/learn/query-firestore-with-sql/',
  joinPostgresqlAndMysql: '/en/learn/join-postgresql-and-mysql/',
  postgresqlOnlinePlayground: '/en/learn/postgresql-online-playground/',
  postgresqlEmployeesSampleDatabase: '/en/learn/postgresql-employees-sample-database/',
  northwindSampleDatabase: '/en/learn/northwind-sample-database/',
  snowflakeId: '/en/learn/sql/snowflake-id/',
  generateSnowflakeId: '/en/learn/sql/generate-snowflake-id/',
  queryBigQueryFromTheCommandLine: '/en/learn/sql/query-bigquery-from-the-command-line/',
  compareDataInTwoDatabases: '/en/learn/sql/compare-data-in-two-databases/',
  /** The supported-databases catalogue, and the dedicated CLI pages for MongoDB and Redis. */
  supportedDatabases: '/en/supported-databases/',
  mongodbQueryTool: '/en/supported-databases/mongodb/',
  redisQueryTool: '/en/supported-databases/redis/',
  whatIsMcp: '/en/learn/ai/what-is-an-mcp-server/',
  /** How to create the database login an AI agent should use. */
  readOnlyAgentAccess: '/en/learn/ai/read-only-database-access-for-ai-agents/',
  terms: '/en/terms/',
  privacy: '/en/privacy/',

  // other sites
  github: 'https://github.com/datatug/',
  dalgo: 'https://dalgo.io',
  incidentius: 'https://incidentius.com',
  meaningGraph: 'https://meaninggraph.io/',
} as const;

/** The inner pages this site builds, at `/en/<page>/` (src/pages/en/<page>.astro). English only. */
export const INNER_PAGES = ['supported-databases', 'ways-to-use', 'knowledge-graph', 'pricing', 'compare', 'terms', 'privacy'] as const;

/** Product feature pages are English only, like the other inner pages. */
export const FEATURE_PAGES = features.map((feature) => feature.slug);

/**
 * Feature-shaped pages that describe planned work rather than a shipped capability, so they are
 * deliberately NOT part of the typed feature registry (which is the single source of shipped
 * claims). They are built at `/en/features/<slug>/` like the feature pages, and named here so
 * the build tests can pin them.
 */
export const CHALLENGE_LANDING_PAGES = ['incident-replay'] as const;

/** Engineering articles, English only. Kept separate from product feature pages. */
export const UNDER_THE_HOOD_PAGES = ['ovdb-session-storage', 'tools-we-built', 'how-the-demo-works'] as const;

/** Pain-point articles, English only, in hub order. Built at `/en/pain-points/<slug>/`. */
export const PAIN_POINT_PAGES = ARTICLES.map((article) => article.slug);

/** The five solution landings, English only. Built at `/en/solutions/<slug>/`, with their overview at `/en/solutions/`. */
export const SOLUTION_PAGES = SOLUTIONS.map((solution) => solution.slug);

/** The eight persona pages, English only. Built at `/en/for/<slug>/`, with their index at `/en/for/`. */
export const PERSONA_PAGES = PERSONAS.map((persona) => persona.slug);

/** Feature-URL guides that are not entries in the shipped-feature registry. */
export const GUIDE_PAGES = ['mcp-server', 'cli'] as const;

/** Named product comparisons. The hub stays at `/en/compare/`. */
export const COMPARE_PAGES = ['chat2db', 'datagrip', 'dbeaver', 'dbeaver-vs-datagrip'] as const;

/** Dedicated supported-database pages. The catalogue stays at `/en/supported-databases/`. */
export const DATABASE_PAGES = ['mongodb', 'redis'] as const;

/** Learn articles outside the four Chinook SQL lessons. */
export const LEARN_ARTICLES = ['query-firestore-with-sql', 'join-postgresql-and-mysql', 'postgresql-online-playground', 'postgresql-employees-sample-database', 'northwind-sample-database', 'ai/what-is-an-mcp-server', 'ai/read-only-database-access-for-ai-agents', 'sql/snowflake-id', 'sql/generate-snowflake-id', 'sql/query-bigquery-from-the-command-line', 'sql/compare-data-in-two-databases'] as const;

export function painPointHref(slug: string): string {
  return `${LINKS.painPoints}${slug}/`;
}

/** Descriptive anchors for the on-page links between the English sections. Each phrase is a search term the destination page actually covers. */
export const SEO_LINKS = {
  explore: { href: LINKS.features, text: 'data exploration tool' },
  join: { href: `${LINKS.features}cross-source-joins/`, text: 'join data across databases' },
  ways: { href: LINKS.waysToUse, text: 'database MCP server and SQL CLI tool' },
  sqlCli: { href: LINKS.sqlCli, text: 'SQL CLI tool and terminal database client' },
  mcp: { href: LINKS.mcpServer, text: 'MCP for database' },
  graph: { href: LINKS.knowledgeGraph, text: 'data knowledge graph' },
  compare: { href: LINKS.compare, text: 'Compare DataTug with other tools' },
  mongodb: { href: LINKS.mongodbQueryTool, text: 'MongoDB query tool CLI' },
  redis: { href: LINKS.redisQueryTool, text: 'Redis query tool' },
  learn: { href: LINKS.learn, text: 'learn SQL' },
  pains: { href: LINKS.painPoints, text: 'pain points of data tools' },
  textSql: { href: `${LINKS.painPoints}text-to-sql-you-cannot-trust/`, text: 'text to SQL accuracy' },
  agent: { href: `${LINKS.painPoints}ungoverned-agent-database-access/`, text: 'safe AI agent database access' },
  csv: { href: `${LINKS.painPoints}reconciling-exports-by-hand/`, text: 'reconcile two CSV exports' },
} as const;

export function featureHref(slug: FeatureSlug): string {
  return `${LINKS.features}${slug}/`;
}

/** The demo's landing page in the reader's language: English and Russian exist (src/i18n/demo-page.ts); every other language gets the English page. */
export function demoPageHref(locale: string): string {
  return (DEMO_PAGE_LOCALES as readonly string[]).includes(locale) ? `/${locale}/demo/` : LINKS.demoPage;
}

/** The ETL landing in the reader's language: English and Russian exist (the kit's ETL_LOCALES); every other language gets the English page, and marks it as English. */
export function etlHref(locale: string): string {
  return etlPath('app', locale);
}

/** The videos page in the reader's language: English and Russian exist (src/data/videos.ts); every other language gets the English page, and marks it as English. */
export function videosHref(locale: string): string {
  return (VIDEO_LOCALES as readonly string[]).includes(locale) ? `/${locale}/videos/` : LINKS.videos;
}

/** DataTug.ai in the reader's language: it ships English at its root and other languages under /<code>/. */
export function aiSite(locale: string): string {
  return locale === 'en' ? `${DOORS.ai}/` : `${DOORS.ai}/${locale}/`;
}

/** DataTug.io's CLI installer in the reader's language: English at /install/, others at /<code>/install/. */
export function installHref(locale: string): string {
  return locale === 'en' ? LINKS.install : `${IO}/${locale}/install/`;
}

/** DataTug.ai's page about the skills, in the reader's language (the kit's platform strip links the English page; datatug.ai has `/ru/skills/`). */
export function skillsHref(locale: string): string {
  return `${aiSite(locale)}skills/`;
}
