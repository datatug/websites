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
/**
 * The CLI install scripts moved to datatug.app (founder decision, 2026-10-15), and there to the root (founder decision, 2026-11-04):
 * datatug.app/get-cli and get-cli.ps1 are their canonical, only advertised addresses, served by apps/app. These redirects point straight
 * at the root addresses, one hop (datatug.app/install/get-cli(.ps1) is itself only a redirect now). These two datatug.io addresses are in the CLI's older READMEs, in blog
 * posts and in shell history, so they stay for ever as PERMANENT redirects, and nothing may ever be served from them again.
 *
 * Why 301 and not 308: these are GET requests, where the two mean the same, but Windows PowerShell 5.1's `irm`/`iwr` (.NET Framework)
 * follows 301/302/303/307 and does not follow 308, and old wget/curl versions are likewise safer with 301. curl follows either, but only
 * with -L: the documented `curl -fsSL` has it, a bare `curl URL | sh` receives an empty redirect body and installs nothing (and is not
 * an error to `sh`). The rule keeps a query string (the same behaviour as the redirects above) and gives an empty body, never HTML.
 */
export const INSTALL_REDIRECTS = [
  ['/install/get-cli', `${APP}/get-cli`],
  ['/install/get-cli.ps1', `${APP}/get-cli.ps1`],
];
/** Kept for backwards compatibility with tests / callers. Empty now that all moved redirects are permanent. */
export const TEMPORARY_REDIRECTS = [];

export function redirectRules() {
  const rules = [
    ...STRUCTURAL_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...LOCALE_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...MOVED_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...INSTALL_REDIRECTS.map(([from, to]) => `${from} ${to} 301`),
    ...TEMPORARY_REDIRECTS.map(([from, to]) => `${from} ${to} 302`),
  ];
  return rules.length ? rules.join('\n') + '\n' : null;
}
