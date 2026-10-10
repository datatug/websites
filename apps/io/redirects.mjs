import { PRICING_URL } from '@datatug/site-kit/ecosystem';

/** Permanent route migrations for legacy marketing pages. Static sources are removed so Workers Assets can apply these first. */
export const SKILLS_MOVED_TO_AI = false;
export const SKILLS_NEW_URL = 'https://datatug.ai/skills/';
export const STRUCTURAL_REDIRECTS = [
  ['/apps', '/ways-to-use/'], ['/apps/', '/ways-to-use/'],
  ['/integrations', '/ways-to-use/#integrations'], ['/integrations/', '/ways-to-use/#integrations'],
  ['/knowledge-base', '/knowledge-graph/'], ['/knowledge-base/', '/knowledge-graph/'],
  ['/platform', '/'], ['/platform/', '/'],
];
/**
 * TEMPORARY (302) moves to datatug.app: the pricing page lives at datatug.app/en/pricing/ (the kit's PRICING_URL). They become permanent (301) with the rest of
 * the cutover (plan datatug-app-landing, Task 15), not before. The `_redirects` file of Workers Assets has no rule syntax for a query string, but it does not drop
 * one: a request to `/pricing/?checkout=test` is answered with `Location: https://datatug.app/en/pricing/?checkout=test` (apps/io/test/redirects.test.mjs pins
 * that against `wrangler dev`'s own router). `/subscribe` and `/pricing/return` are NOT here: they stay hand-off pages of this site, with a closed allowlist
 * of parameters (src/pages/subscribe, src/pages/pricing/return.astro).
 */
export const TEMPORARY_REDIRECTS = [
  ['/pricing', PRICING_URL], ['/pricing/', PRICING_URL],
];
export function redirectRules(skillsMoved = SKILLS_MOVED_TO_AI) {
  const rules = [...STRUCTURAL_REDIRECTS.map(([from, to]) => `${from} ${to} 301`), ...TEMPORARY_REDIRECTS.map(([from, to]) => `${from} ${to} 302`)];
  if (skillsMoved) rules.push(`/ai/skills ${SKILLS_NEW_URL} 301`, `/ai/skills/ ${SKILLS_NEW_URL} 301`);
  return rules.length ? rules.join('\n') + '\n' : null;
}
