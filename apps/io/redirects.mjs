import { DOORS, PRICING_URL } from '@datatug/site-kit/ecosystem';

const APP = DOORS.app;

/** The skills information remains on DataTug.io; visitors also find its complete directory on DataTug.ai. */
export const SKILLS_MOVED_TO_AI = false;
export const SKILLS_NEW_URL = 'https://datatug.ai/skills/';
/** Permanent route migrations for legacy marketing pages. Static sources are removed so Workers Assets can apply these first. */
export const STRUCTURAL_REDIRECTS = [
  ['/apps', '/'], ['/apps/', '/'],
  ['/integrations', '/'], ['/integrations/', '/'],
  ['/knowledge-base', `${APP}/en/knowledge-graph/`], ['/knowledge-base/', `${APP}/en/knowledge-graph/`],
  ['/platform', '/'], ['/platform/', '/'],
];
/** Preserve addresses that became locale-prefixed when marketing pages moved to the bilingual route tree. */
export const LOCALE_REDIRECTS = [
  ['/ai', '/en/ai/'], ['/ai/', '/en/ai/'],
  ['/ai/skills', '/en/ai/skills/'], ['/ai/skills/', '/en/ai/skills/'],
  ['/apps/cli', '/en/apps/cli/'], ['/apps/cli/', '/en/apps/cli/'],
  ['/blog', '/en/blog/'], ['/blog/', '/en/blog/'],
  ['/built-with', '/en/built-with/'], ['/built-with/', '/en/built-with/'],
  ['/install', '/en/install/'], ['/install/', '/en/install/'],
  ['/agent-instructions/install', '/en/agent-instructions/install/'], ['/agent-instructions/install/', '/en/agent-instructions/install/'],
  ['/docs', '/en/docs/'], ['/docs/', '/en/docs/'], ['/docs/:splat', '/en/docs/:splat'],
  ['/en', '/'], ['/en/', '/'],
];
/**
 * Permanent (301) moves to datatug.app: the pricing page lives at datatug.app/en/pricing/ (the kit's PRICING_URL),
 * along with moved marketing/legal pages and retired coming-soon app pages (plan datatug-app-landing, Task 15).
 * The `_redirects` file of Workers Assets has no rule syntax for a query string, but it does not drop
 * one: a request to `/pricing/?checkout=test` is answered with `Location: https://datatug.app/en/pricing/?checkout=test` (apps/io/test/redirects.test.mjs pins
 * that against `wrangler dev`'s own router). `/subscribe` and `/pricing/return` are NOT here: they stay hand-off pages of this site, with a closed allowlist
 * of parameters (src/pages/subscribe, src/pages/pricing/return.astro).
 */
export const MOVED_REDIRECTS = [
  ['/pricing', PRICING_URL], ['/pricing/', PRICING_URL],
  ['/compare', `${APP}/en/compare/`], ['/compare/', `${APP}/en/compare/`],
  ['/ways-to-use', `${APP}/en/ways-to-use/`], ['/ways-to-use/', `${APP}/en/ways-to-use/`],
  ['/knowledge-graph', `${APP}/en/knowledge-graph/`], ['/knowledge-graph/', `${APP}/en/knowledge-graph/`],
  ['/terms', `${APP}/en/terms/`], ['/terms/', `${APP}/en/terms/`],
  ['/privacy', `${APP}/en/privacy/`], ['/privacy/', `${APP}/en/privacy/`],
  ['/apps/web', `${APP}/`], ['/apps/web/', `${APP}/`],
  ['/apps/ios', `${APP}/`], ['/apps/ios/', `${APP}/`],
  ['/apps/android', `${APP}/`], ['/apps/android/', `${APP}/`],
];
/** Kept for backwards compatibility with tests / callers. Empty now that all moved redirects are permanent. */
export const TEMPORARY_REDIRECTS = [];

export function redirectRules() {
  const rules = [
    ...STRUCTURAL_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...LOCALE_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...MOVED_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...TEMPORARY_REDIRECTS.map(([from, to]) => `${from} ${to} 302`),
  ];
  return rules.length ? rules.join('\n') + '\n' : null;
}
