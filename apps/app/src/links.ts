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
 *   this site         the home page and the five inner pages (ways to use, the knowledge graph, compare, terms, privacy). They are the ONLY
 *                     root-relative addresses here, because this Worker answers them (`/` and `/en/*`). The inner pages are English only: there
 *                     is no `/ru/<page>/`, so the Russian home page links to the English page too (and says so, components/EnOnly.astro).
 *   stays on .io      pages that stay on datatug.io for good: the documentation, the installer, the CLI page, the AI page, "built with"
 *   moves here later  pricing: on datatug.io today, `/en/pricing/` here at the cutover (a later step; do not repoint it before)
 */
import { APP_HOME_URL, APP_SIGN_IN_URL, DOORS } from '@datatug/site-kit/ecosystem';
import { features, type FeatureSlug } from './content/features.ts';

const IO = DOORS.io;

export const LINKS = {
  // the app
  signIn: APP_SIGN_IN_URL,
  getStarted: APP_HOME_URL,
  openApp: APP_HOME_URL,

  // stays on datatug.io
  docs: `${IO}/docs/`,
  install: `${IO}/install/`,
  cli: `${IO}/apps/cli/`,
  ai: `${IO}/ai/`,
  builtWith: `${IO}/built-with/`,

  // this site: the home page, and the inner pages (English only)
  home: '/',
  features: '/en/features/',
  waysToUse: '/en/ways-to-use/',
  waysToUseUseCases: '/en/ways-to-use/#use-cases',
  waysToUseIntegrations: '/en/ways-to-use/#integrations',
  knowledgeGraph: '/en/knowledge-graph/',
  compare: '/en/compare/',
  terms: '/en/terms/',
  privacy: '/en/privacy/',

  // will move here later; on datatug.io for now
  pricing: `${IO}/pricing/`,

  // other sites
  github: 'https://github.com/datatug/',
  dalgo: 'https://dalgo.io',
  incidentius: 'https://incidentius.com',
} as const;

/** The inner pages this site builds, at `/en/<page>/` (src/pages/en/<page>.astro). English only. */
export const INNER_PAGES = ['ways-to-use', 'knowledge-graph', 'compare', 'terms', 'privacy'] as const;

/** Product feature pages are English only, like the other inner pages. */
export const FEATURE_PAGES = features.map((feature) => feature.slug);

export function featureHref(slug: FeatureSlug): string {
  return `${LINKS.features}${slug}/`;
}

/** DataTug.ai in the reader's language: it ships English at its root and Russian under /ru/. */
export function aiSite(locale: string): string {
  return locale === 'ru' ? `${DOORS.ai}/ru/` : `${DOORS.ai}/`;
}

/** DataTug.ai's page about the skills, in the reader's language (the kit's platform strip links the English page; datatug.ai has `/ru/skills/`). */
export function skillsHref(locale: string): string {
  return `${aiSite(locale)}skills/`;
}
