/**
 * Edge redirects for datatug.io, written to dist/_redirects (Workers Assets) at build time.
 *
 * /ai/skills/ has moved to https://datatug.ai/skills/ (DataTug.ai builds it in English and Russian). The old page stays up,
 * with a link to the new one, while DataTug.ai is deployed `noindex` (its live demo is not verified yet): redirecting
 * now would send search engines and visitors to a site that says "do not index me".
 *
 * TO TURN THE REDIRECT ON: set SKILLS_MOVED_TO_AI to true once DataTug.ai is indexable (its deploy was run with
 * `indexable` ticked, see apps/ai/README.md "Launch"). In the same change:
 *   - remove `/ai/skills/` from public/sitemap.xml (a redirected address does not belong in a sitemap);
 *   - point the datatug.io links to /ai/skills at https://datatug.ai/skills/ (knowledge-base, integrations, ai/index);
 *   - run `pnpm --filter datatug-io test` (test/redirects.test.mjs and test/dist.test.mjs expect the rule exactly then).
 * Nothing else changes: the page source can stay or be deleted.
 */
export const SKILLS_MOVED_TO_AI = false;

/** Where /ai/skills/ went. */
export const SKILLS_NEW_URL = 'https://datatug.ai/skills/';

/**
 * The contents of dist/_redirects, or null when there is nothing to redirect. A rule matches one exact path, so the
 * address with and without its trailing slash each get a line.
 */
export function redirectRules(skillsMoved = SKILLS_MOVED_TO_AI) {
  if (!skillsMoved) return null;
  return [`/ai/skills ${SKILLS_NEW_URL} 301`, `/ai/skills/ ${SKILLS_NEW_URL} 301`, ''].join('\n');
}
