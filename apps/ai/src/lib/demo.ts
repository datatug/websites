/**
 * Build-time switches for the page, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  the app's origin (default https://datatug.app): where the live hand-off goes, and the origin of the links
 *                           that open the app (`<origin>/home`: the header's App door, the platform strip, "Open DataTug"). The footer
 *                           entry that names datatug.app stays the origin.
 *   PUBLIC_DEMO_LIVE        off by default until the DataTug.app /demo route and its claims are verified.
 *                           The fallback opens the AI prototype page and labels the live demo as in development.
 *                           Set to "true" or "1" only after launch verification. One switch drives status, copy and links.
 *   PUBLIC_DEMO_PROJECT_LIVE  off (unset): the hand-off is today's `/demo?scenario=…&q=…&lang=…`. "true" or "1":
 *                           the demo project's confirmation page, `/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=…&lang=…`
 *                           (question and language after `#`; the no-JavaScript form sends them in the query instead).
 *                           Only a deploy workflow sets it.
 *   PUBLIC_SITE_INDEXABLE   on by default. Every page is indexable unless this is "false" or "0"
 *                           (meta tag here, X-Robots-Tag header from astro.config.mjs).
 */
import { resolveAppUrl, resolveDemoLive, resolveProjectLive } from '@datatug/site-kit/ask';
import { appHomeUrl } from '@datatug/site-kit/ecosystem';

/** The app's origin: what the hand-off addresses (`/demo`, `/project/...`) are built from. */
export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
/** Where "Open DataTug" goes: the app's start page on that origin. (The header's "App" door and the platform strip derive theirs from `APP_URL` in the kit.) */
export const APP_HOME_HREF = appHomeUrl(APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, false);
/** The hand-off goes to the demo project's start-chat page on the app, not to /demo. Off unless a deploy sets PUBLIC_DEMO_PROJECT_LIVE to "true" or "1" (G-S1, then S-ON). */
export const PROJECT_LIVE = resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE);
/** The mode as the built page names it (`<meta name="datatug:demo">`), so tests read the mode from the output, not from the environment. */
export const DEMO_MODE = DEMO_LIVE ? 'live' : 'fallback';
/** The on-page prototype of the investigation: where calls to action go while the demo is not live. */
export const PREVIEW_HREF = '#trace';
/** Indexing is on unless PUBLIC_SITE_INDEXABLE is explicitly "false" or "0". */
export const INDEXABLE = !(import.meta.env.PUBLIC_SITE_INDEXABLE === false || import.meta.env.PUBLIC_SITE_INDEXABLE === 'false' || import.meta.env.PUBLIC_SITE_INDEXABLE === '0');
