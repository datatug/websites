/**
 * Build-time switches for the "Ask it in plain words" section, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  where the hand-off goes (default https://datatug.app)
 *   PUBLIC_DEMO_LIVE        on by default: the founder ruled (2026-10-02) that datatug.io
 *                           describes the demo at DataTug.app /demo as live, so "Ask DataTug"
 *                           hands the question off to it. "false" or "0" is the honest
 *                           fallback (the section then links to the AI page on datatug.io and
 *                           says the live demo is in development).
 *
 *   PUBLIC_DEMO_PROJECT_LIVE  off (unset): the hand-off is today's `/demo?scenario=…&q=…&lang=…`. "true" or "1":
 *                           the demo project's confirmation page, `/project/github.com/datatug/chinook-demo/start-chat#msg=…&lang=…`
 *                           (question and language after `#`; the no-JavaScript form sends them in the query instead).
 *                           Only a deploy workflow sets it.
 *
 * The same switches, with the same defaults, drive datatug.ai (apps/ai/src/lib/demo.ts).
 */
import { resolveAppUrl, resolveDemoLive, resolveProjectLive } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, true);
/** The hand-off goes to the demo project's start-chat page on the app, not to /demo. Off unless a deploy sets PUBLIC_DEMO_PROJECT_LIVE to "true" or "1" (G-S1, then S-ON). */
export const PROJECT_LIVE = resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE);
/** Where the call to action goes while the demo is not live: a page of this site that is built (datatug.ai has no address yet). */
export const PREVIEW_HREF = '/ai/';
