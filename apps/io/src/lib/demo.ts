/**
 * Build-time switches for the "Ask it in plain words" section, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  the app's origin (default https://datatug.app): where the hand-off goes, and the origin of the links
 *                           that open the app (`<origin>/home`, `<origin>/login`). Footer and terms links, and the checkout
 *                           pages, stay on production.
 *   PUBLIC_DEMO_LIVE        off by default until the DataTug.app /demo route and its claims are verified.
 *                           Set to "true" or "1" only after launch verification. "false" or "0" selects the
 *                           labelled on-site AI prototype. One switch controls status, copy and links.
 *
 *   PUBLIC_DEMO_PROJECT_LIVE  off (unset): the hand-off is today's `/demo?scenario=…&q=…&lang=…`. "true" or "1":
 *                           the demo project's confirmation page, `/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=…&lang=…`
 *                           (question and language after `#`; the no-JavaScript form sends them in the query instead).
 *                           Only a deploy workflow sets it.
 *
 * The same switches, with the same defaults, drive datatug.ai (apps/ai/src/lib/demo.ts).
 */
import { resolveAppUrl, resolveDemoLive, resolveProjectLive } from '@datatug/site-kit/ask';
import { appHomeUrl, appSignInUrl } from '@datatug/site-kit/ecosystem';

/** The app's origin: what the hand-off addresses (`/demo`, `/project/...`) are built from. */
export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
/** Where "Get started" and "Open the app" go: the app's start page on that origin. */
export const APP_HOME_HREF = appHomeUrl(APP_URL);
/** Where "Sign in" goes: the app's sign-in page on that origin. */
export const APP_SIGN_IN_HREF = appSignInUrl(APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, false);
/** The hand-off goes to the demo project's start-chat page on the app, not to /demo. Off unless a deploy sets PUBLIC_DEMO_PROJECT_LIVE to "true" or "1" (G-S1, then S-ON). */
export const PROJECT_LIVE = resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE);
/** Where the call to action goes while the demo is not live: the on-site AI prototype page. */
export const PREVIEW_HREF = '/ai/';
