/**
 * "Ask DataTug": the scenarios and the hand-off into the demo on DataTug.app.
 * One implementation, shared by the server-rendered links, the client composer
 * and the tests, on datatug.ai and (later) datatug.io.
 *
 * Two modes, chosen at build time by PUBLIC_DEMO_LIVE:
 *
 *   live     the call to action navigates to
 *            ${appUrl}/demo?scenario=<id>&q=<encoded question>&lang=<locale>
 *            (or, once PUBLIC_DEMO_PROJECT_LIVE is set, to the demo project's start-chat page: see below)
 *   preview  (PUBLIC_DEMO_LIVE=false) the fallback while the /demo route does not
 *            exist: the call to action says so and opens a clearly labelled prototype of the investigation
 *            on the page itself (`previewHref`, an in-page anchor).
 *
 * A second, independent build variable moves the live hand-off to the demo project's start-chat page:
 *
 *   PUBLIC_DEMO_PROJECT_LIVE  ("true" or "1"; unset by default, and only a deploy workflow sets it)
 *            ${appUrl}/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=<encoded question>&lang=<locale>
 *            The question and the language are in the FRAGMENT (founder ruling 2026-10-03): they never reach the
 *            app's server, its logs or a referrer. `start-chat` is the app's confirmation page: it shows the
 *            question and runs it only when the visitor presses Start. Without JavaScript the composer's form
 *            submits the same fields in the QUERY (`…/start-chat?msg=…&lang=…`, a form cannot fill a fragment);
 *            the app accepts both and strips them before analytics.
 *            No `scenario`: the question is the only field (design: demo-as-github-project.md, 3.1-3.2, 7.1-7.2).
 *            Unset, every built page is byte-for-byte what it was before this variable existed:
 *            the `/demo` address, the textarea named `q`, the same client script.
 *
 * THE HAND-OFF CONTRACT with the /demo route on DataTug.app (the default while the variable is unset):
 *
 *   q         the question, always present and non-empty
 *   lang      the page's locale (en, ru)
 *   scenario  present when JavaScript sent the visitor (the composer knows whether the
 *             text is a curated question or edited); `custom` for an edited question.
 *             ABSENT when the browser submitted the plain GET form (no JavaScript): a form
 *             cannot know that the text was edited. The receiving side must then infer
 *             the scenario itself: the curated scenario whose question (in `lang`) equals
 *             `q` exactly after trimming, otherwise custom. `scenarioOf` below is that
 *             rule; the demo route can share it. A hand-off with `scenario=custom` and
 *             the text of a curated question is not an error.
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
 * PUBLIC_DEMO_LIVE. An explicit "false" or "0" is the fallback (the on-page
 * prototype, "the live demo is in development" everywhere); any other value is
 * the live demo. When the variable is unset or blank the host's `whenUnset`
 * decides, and it defaults to the HONEST fallback: a host that forgets the
 * variable must not advertise a demo it has not checked. datatug.ai is designed
 * for a working demo and passes `true`; its deploy workflow refuses to publish
 * that build until someone confirms the claims it makes (apps/ai/README.md).
 */
export function resolveDemoLive(env: string | boolean | undefined, whenUnset = false): boolean {
  if (env === undefined || (typeof env === 'string' && !env.trim())) return whenUnset;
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

/** The demo project on GitHub, as it appears after `datatug.app/project/` (one constant for both apps). */
export const DEMO_PROJECT = 'github.com/datatug/datatug-demo-project/demo-project-1';

/** The path of the demo project's confirmation page on the app: it shows the question and runs it on Start. */
export const DEMO_PROJECT_START_CHAT_PATH = `/project/${DEMO_PROJECT}/start-chat`;

/**
 * PUBLIC_DEMO_PROJECT_LIVE: on only for "true" or "1" (unset, blank and anything else are off), so the
 * default build is the one that has always shipped. Same rule as `resolveFlag`; the client script
 * (scripts/ask-composer.ts) repeats it inline as a compile-time constant so an off build ships no new code.
 */
export const resolveProjectLive = resolveFlag;

/**
 * The project hand-off: `${appUrl}/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=<question>&lang=<locale>`.
 * The question and the language are written with URLSearchParams, the way the app reads them (a space is `+`, a literal
 * `+`, `&`, `#`, `%` and non-ASCII text are percent-encoded), and sit after `#` so they are never sent to a server.
 * The no-JavaScript form (textarea `msg`, hidden `lang`) submits the same two fields in the query instead:
 * `…/start-chat?msg=…&lang=…`, written by the browser with the same encoder.
 */
export function buildAskUrl(appUrl: string, question: string, locale?: string): string {
  const base = appUrl.replace(/\/+$/, '');
  const params = new URLSearchParams({ msg: question.trim() });
  if (locale) params.set('lang', locale);
  return `${base}${DEMO_PROJECT_START_CHAT_PATH}#${params.toString()}`;
}

/** The project counterpart of the live branch of `askTarget`: nothing to ask, no address. */
export function projectAskTarget(o: { appUrl: string; question: string; locale?: string }): AskTarget {
  if (!o.question.trim()) return { href: null, external: true };
  return { href: buildAskUrl(o.appUrl, o.question, o.locale), external: true };
}

/**
 * What the server-rendered pages call: `askTarget` while `projectLive` is off (the default; identical to
 * before), the project's start-chat page when it is on. The preview mode ignores `projectLive`: it hands nothing off.
 */
export function handoffTarget(o: Parameters<typeof askTarget>[0] & { projectLive?: boolean }): AskTarget {
  if (o.live && o.projectLive) return projectAskTarget(o);
  return askTarget(o);
}
