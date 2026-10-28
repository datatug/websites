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
import { DEMO_PAGE_LOCALES } from './i18n/demo-page.ts';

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
  // The one standalone graded exercise released today. Pinned by the demo-project commit, the
  // challenge revision and its nine fixtures: a mutable "latest" address would not be the same
  // exercise. It is deliberately not part of The Phantom Orders story.
  challengeDeleteDuplicates: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/challenge/delete-duplicates/v/1?commit=2367ff86532b01bb2309a5b5b6e79713446e4862',
  // Incident Replay's public story alias: The Phantom Orders, revision 1, case 1. The app resolves
  // this exact `/stories/<id>/v/<revision>/cases/<chapter>` address only through its immutable
  // public registry entry (demo-project commit 37eb65c4b529574104b94dbad3ca7bd5f3592697,
  // declaration SHA-256 86f29de725a5999412cc1196267695720a2f41445fda0ad5498fad4567a4d599) and
  // proves the pinned bytes are readable without a credential before it opens the chapter. A
  // mutable "latest" address would not identify the same story.
  phantomOrders: 'https://datatug.app/stories/phantom-orders/v/1/cases/duplicate-payments',
  // Case 4 of the same immutable story, for a reader who wants to see an honest partial entry
  // rather than start at case 1. It is the same revision, not a second story.
  phantomOrdersRetryEvidence: 'https://datatug.app/stories/phantom-orders/v/1/cases/retry-evidence',
  demoSavedQueries: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/queries?order-tags-by=count&tab=shared',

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
  /** The Incident Replay landing: a feature page shaped like the others, describing the released story and what remains planned. Bare `/features/incident-replay` redirects here (astro.config.mjs, wrangler.jsonc). */
  incidentReplay: '/en/features/incident-replay/',
  underTheHood: '/en/under-the-hood/',
  ovdbSessionStorage: '/en/under-the-hood/ovdb-session-storage/',
  toolsWeBuilt: '/en/under-the-hood/tools-we-built/',
  howTheDemoWorks: '/en/under-the-hood/how-the-demo-works/',
  /** The demo tour video, in the article above (the figure's id). */
  demoTour: '/en/under-the-hood/how-the-demo-works/#tour',
  /** The demo's landing page in English; `demoPageHref` gives the Russian one. Bare datatug.app/demo redirects here. */
  demoPage: '/en/demo/',
  waysToUse: '/en/ways-to-use/',
  waysToUseUseCases: '/en/ways-to-use/#use-cases',
  waysToUseIntegrations: '/en/ways-to-use/#integrations',
  knowledgeGraph: '/en/knowledge-graph/',
  /** The pricing page: moved here from datatug.io (the kit's PRICING_PATH, one constant for every site that links to it). */
  pricing: PRICING_PATH,
  compare: '/en/compare/',
  terms: '/en/terms/',
  privacy: '/en/privacy/',

  // other sites
  github: 'https://github.com/datatug/',
  dalgo: 'https://dalgo.io',
  incidentius: 'https://incidentius.com',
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

export function painPointHref(slug: string): string {
  return `${LINKS.painPoints}${slug}/`;
}

export function featureHref(slug: FeatureSlug): string {
  return `${LINKS.features}${slug}/`;
}

/** The demo's landing page in the reader's language: English and Russian exist (src/i18n/demo-page.ts); every other language gets the English page. */
export function demoPageHref(locale: string): string {
  return (DEMO_PAGE_LOCALES as readonly string[]).includes(locale) ? `/${locale}/demo/` : LINKS.demoPage;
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
