/**
 * Build-time switches for the page, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  where the live hand-off goes (default https://datatug.app)
 *   PUBLIC_DEMO_LIVE        on by default: this site is designed for a working demo, so the
 *                           page describes the world in which DataTug.app /demo is live and
 *                           "Ask DataTug" hands off to it. The demo and what it delivers are then
 *                           "Available" everywhere on the page. "false" is the fallback for as
 *                           long as that route does not exist: every call to action opens the
 *                           on-page prototype and every label and sentence says the live demo is
 *                           in development. One switch drives the registry statuses, the copy and
 *                           the links, so the two modes cannot contradict themselves.
 *   PUBLIC_DEMO_PROJECT_LIVE  off (unset): the hand-off is today's `/demo?scenario=…&q=…&lang=…`. "true" or "1":
 *                           the demo project's confirmation page, `/project/github.com/datatug/chinook-demo/start-chat#msg=…&lang=…`
 *                           (question and language after `#`; the no-JavaScript form sends them in the query instead).
 *                           Only a deploy workflow sets it.
 *   PUBLIC_SITE_INDEXABLE   "true" at launch. Until then every page says noindex (meta tag
 *                           here, X-Robots-Tag header from astro.config.mjs)
 */
import { resolveAppUrl, resolveDemoLive, resolveProjectLive, resolveFlag } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, true);
/** The hand-off goes to the demo project's start-chat page on the app, not to /demo. Off unless a deploy sets PUBLIC_DEMO_PROJECT_LIVE to "true" or "1" (G-S1, then S-ON). */
export const PROJECT_LIVE = resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE);
/** The mode as the built page names it (`<meta name="datatug:demo">`), so tests read the mode from the output, not from the environment. */
export const DEMO_MODE = DEMO_LIVE ? 'live' : 'fallback';
/** The on-page prototype of the investigation: where calls to action go while the demo is not live. */
export const PREVIEW_HREF = '#trace';
/** Indexing is off until launch; only an explicit "true" or "1" turns it on. */
export const INDEXABLE = resolveFlag(import.meta.env.PUBLIC_SITE_INDEXABLE);
