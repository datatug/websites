/**
 * Every destination the landing links to, in ONE place, so a later step that moves a page here (or somewhere else) is a
 * change to this file and nothing else. Components and dictionaries hold no address.
 *
 * Why every address that is not this site's own page is a FULL address: on datatug.app any path the landing does not own
 * (`/en/*`, `/ru/*`, `/static/*`, `robots.txt` and the favicons) is answered by the app with status 200, so a root-relative
 * link to a page that is not built here would never show up as broken. tests/unit/dist.test.mjs fails on one.
 *
 * Three kinds:
 *   the app           datatug.app/login and datatug.app/home (the two constants live in the kit, next to DOORS.app)
 *   stays on .io      pages that stay on datatug.io for good: the documentation, the installer, the CLI page, the AI page, "built with"
 *   moves here later  pages the product's cutover will bring to datatug.app (pricing, ways to use, the knowledge graph, compare,
 *                     terms, privacy). They are on datatug.io today; at the cutover each becomes `/en/<page>/` here.
 */
import { APP_HOME_URL, APP_SIGN_IN_URL, DOORS } from '@datatug/site-kit/ecosystem';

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

  // will move here later; on datatug.io for now
  pricing: `${IO}/pricing/`,
  waysToUse: `${IO}/ways-to-use/`,
  waysToUseUseCases: `${IO}/ways-to-use/#use-cases`,
  waysToUseIntegrations: `${IO}/ways-to-use/#integrations`,
  knowledgeGraph: `${IO}/knowledge-graph/`,
  compare: `${IO}/compare/`,
  terms: `${IO}/terms/`,
  privacy: `${IO}/privacy/`,

  // other sites
  github: 'https://github.com/datatug/',
  dalgo: 'https://dalgo.io',
  incidentius: 'https://incidentius.com',
} as const;

/** DataTug.ai in the reader's language: it ships English at its root and Russian under /ru/. */
export function aiSite(locale: string): string {
  return locale === 'ru' ? `${DOORS.ai}/ru/` : `${DOORS.ai}/`;
}

/** DataTug.ai's page about the skills, in the reader's language (the kit's platform strip links the English page; datatug.ai has `/ru/skills/`). */
export function skillsHref(locale: string): string {
  return `${aiSite(locale)}skills/`;
}
