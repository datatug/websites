/**
 * Build-time switches for the page, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  where the live hand-off goes (default https://datatug.app)
 *   PUBLIC_DEMO_LIVE        off by default until the DataTug.app /demo route and its claims are verified: the Ask section's
 *                           button is then a plain link to the live demo, DataTug.app/demo/start (PREVIEW_HREF), with no question.
 *                           Set to "true" or "1" only after launch verification; the hand-off then goes to the app as the
 *                           kit builds it. One switch controls status, copy and links.
 *   PUBLIC_DEMO_PROJECT_LIVE  off (unset): the hand-off is `/demo?scenario=…&q=…&lang=…`. "true" or "1": the demo project's
 *                           confirmation page, `/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=…&lang=…`
 *                           (question and language after `#`; the no-JavaScript form sends them in the query instead).
 *                           Only a deploy workflow sets it.
 *   PUBLIC_SITE_INDEXABLE   "true" at launch. Until then every page says noindex (meta tag in layouts/Layout.astro,
 *                           X-Robots-Tag header from astro.config.mjs).
 *
 * The same switches, with the same defaults, drive datatug.io (apps/io/src/lib/demo.ts) and datatug.ai (apps/ai/src/lib/demo.ts).
 */
import { resolveAppUrl, resolveDemoLive, resolveFlag, resolveProjectLive } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, false);
/** The hand-off goes to the demo project's start-chat page on the app, not to /demo. Off unless a deploy sets PUBLIC_DEMO_PROJECT_LIVE to "true" or "1". */
export const PROJECT_LIVE = resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE);
/**
 * Where the call to action goes while the question hand-off is off: the live demo's short opening address, DataTug.app's
 * `/demo/start`, which opens the demo project (founder 2026-10-24; bare `/demo` is now the landing's demo page). A full address, built from APP_URL. The question is not sent: the app cannot
 * answer it yet, and PUBLIC_DEMO_LIVE stays off because it also marks the in-browser AI chat as available.
 */
export const PREVIEW_HREF = `${APP_URL}/demo/start`;
/** Indexing is off until launch; only an explicit "true" or "1" turns it on. */
export const INDEXABLE = resolveFlag(import.meta.env.PUBLIC_SITE_INDEXABLE);
