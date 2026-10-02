/**
 * Build-time switches for the page, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  where the live hand-off goes (default https://datatug.app)
 *   PUBLIC_DEMO_LIVE        on by default: "Ask DataTug" hands off to DataTug.app /demo.
 *                           "false" is the fallback for as long as that route does not
 *                           exist: every call to action opens the on-page prototype and
 *                           the copy says the live demo is in development
 *   PUBLIC_SITE_INDEXABLE   "true" at launch. Until then every page says noindex (meta tag
 *                           here, X-Robots-Tag header from astro.config.mjs)
 */
import { resolveAppUrl, resolveDemoLive, resolveFlag } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE);
/** The on-page prototype of the investigation: where calls to action go while the demo is not live. */
export const PREVIEW_HREF = '#trace';
/** Indexing is off until launch; only an explicit "true" or "1" turns it on. */
export const INDEXABLE = resolveFlag(import.meta.env.PUBLIC_SITE_INDEXABLE);
