/**
 * "Ask DataTug": the scenarios and the hand-off into the demo on DataTug.app.
 * One implementation, shared by the server-rendered links, the client composer
 * and the tests, on datatug.ai and (later) datatug.io.
 *
 * Two modes, chosen at build time by PUBLIC_DEMO_LIVE:
 *
 *   live     (default) the call to action navigates to
 *            ${appUrl}/demo?scenario=<id>&q=<encoded question>&lang=<locale>
 *   preview  (PUBLIC_DEMO_LIVE=false) the fallback while the /demo route does not
 *            exist: the call to action says so and opens a clearly labelled prototype of the investigation
 *            on the page itself (`previewHref`, an in-page anchor).
 */
export const SCENARIO_IDS = ['countries-music-per-capita', 'jazz-artists', 'customer-artist-path'] as const;
export type ScenarioId = (typeof SCENARIO_IDS)[number];

export const DEFAULT_SCENARIO: ScenarioId = 'countries-music-per-capita';

/** Sent when the visitor edits the question: the app then runs the free-form path, not a golden path. */
export const CUSTOM_SCENARIO = 'custom';

/** The longest question the composer accepts (keeps the hand-off URL well under common limits). */
export const MAX_QUESTION = 400;

/** What each golden path exercises. Lets the same table drive regression tests later. */
export const SCENARIO_CONCEPTS: Record<ScenarioId, readonly string[]> = {
  'countries-music-per-capita': ['cross-source', 'meaning', 'mapping', 'derived-metric'],
  'jazz-artists': ['relationship', 'join-paths', 'jev-decisions', 'navigation'],
  'customer-artist-path': ['schema', 'meaning', 'path-explanation'],
};

/** PUBLIC_DATATUG_APP_URL with the production default; local dev uses http://localhost:4200. */
export function resolveAppUrl(env: string | undefined): string {
  return (env && env.trim() ? env.trim() : 'https://datatug.app').replace(/\/+$/, '');
}

/**
 * PUBLIC_DEMO_LIVE. The live hand-off is the DEFAULT (the sites are designed for a
 * working demo); only an explicit "false" or "0" selects the fallback, which opens
 * the on-page prototype and says the live demo is in development. A build with the
 * default must not be published before DataTug.app serves /demo: the datatug.ai
 * deploy workflow refuses to run without that confirmation.
 */
export function resolveDemoLive(env: string | boolean | undefined): boolean {
  return !(env === false || env === 'false' || env === '0');
}

/** For flags that are OFF unless explicitly turned on ("true" or "1"), such as PUBLIC_SITE_INDEXABLE. */
export function resolveFlag(env: string | boolean | undefined): boolean {
  return env === true || env === 'true' || env === '1';
}

export function buildDemoUrl(appUrl: string, scenario: string, question: string, locale?: string): string {
  const base = appUrl.replace(/\/+$/, '');
  const lang = locale ? `&lang=${encodeURIComponent(locale)}` : '';
  return `${base}/demo?scenario=${encodeURIComponent(scenario)}&q=${encodeURIComponent(question.trim())}${lang}`;
}

export interface AskTarget {
  /** Where the call to action goes; null when there is nothing to ask (empty question in live mode). */
  href: string | null;
  /** true when the href leaves the site for DataTug.app. */
  external: boolean;
}

/** The single decision behind every "Ask DataTug" control. */
export function askTarget(o: { live: boolean; appUrl: string; scenario: string; question: string; locale?: string; previewHref: string }): AskTarget {
  if (!o.live) return { href: o.previewHref, external: false };
  if (!o.question.trim()) return { href: null, external: true };
  return { href: buildDemoUrl(o.appUrl, o.scenario, o.question, o.locale), external: true };
}

/** Which scenario a question belongs to: a curated one when the text matches exactly, otherwise custom. */
export function scenarioOf(question: string, questions: Record<string, string>): string {
  const q = question.trim();
  return Object.entries(questions).find(([, text]) => text === q)?.[0] ?? CUSTOM_SCENARIO;
}
