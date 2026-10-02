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
 *   PUBLIC_SITE_INDEXABLE   "true" at launch. Until then every page says noindex (meta tag
 *                           here, X-Robots-Tag header from astro.config.mjs)
 */
import { resolveAppUrl, resolveDemoLive, resolveFlag } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, true);
/** The mode as the built page names it (`<meta name="datatug:demo">`), so tests read the mode from the output, not from the environment. */
export const DEMO_MODE = DEMO_LIVE ? 'live' : 'fallback';
/** The on-page prototype of the investigation: where calls to action go while the demo is not live. */
export const PREVIEW_HREF = '#trace';
/** Indexing is off until launch; only an explicit "true" or "1" turns it on. */
export const INDEXABLE = resolveFlag(import.meta.env.PUBLIC_SITE_INDEXABLE);
