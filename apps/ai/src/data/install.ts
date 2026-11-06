/**
 * The copy-to-agent install funnel (founder strategy 2026-11-06, Workstream B): a visitor copies ONE sentence, pastes it into
 * their AI agent, and the agent reads a Markdown guide served by this site and follows it, asking before it changes anything.
 *
 * Two guides, one foundation: `/install-skills.md` (the DataTug CLI and the agent skills) and `/install-perimeter.md` (the same
 * foundation, then what Perimeter needs). Both are generated at build time from `src/install/guides.ts`, so their shared steps
 * cannot drift apart. Served as `text/markdown; charset=utf-8` (astro.config.mjs writes the header into dist/_headers).
 */
export const SITE_ORIGIN = 'https://datatug.ai';

export type InstallDoc = 'skills' | 'perimeter';

/** The guides' paths on this site (language-neutral: the guides are written for agents, in English). */
export const INSTALL_DOCS: Record<InstallDoc, string> = {
  skills: '/install-skills.md',
  perimeter: '/install-perimeter.md',
};

/** The guide's absolute address: what the copied sentence names, so it works wherever the agent runs. */
export const installUrl = (doc: InstallDoc) => `${SITE_ORIGIN}${INSTALL_DOCS[doc]}`;

/** The Perimeter landing (`/perimeter/`, `/ru/perimeter/` ...). Routes go through `i18n.localeHref`. */
export const PERIMETER_ROUTE = '/perimeter/';

/** The anchor of the home page's install call to action; the header's "Get started" goes there. */
export const GET_STARTED_ID = 'get-started';
