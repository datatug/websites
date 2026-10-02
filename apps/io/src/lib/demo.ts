/**
 * Build-time switches for the "Ask it in plain words" section, read once.
 *
 *   PUBLIC_DATATUG_APP_URL  where the hand-off goes (default https://datatug.app)
 *   PUBLIC_DEMO_LIVE        on by default: the founder ruled (2026-10-02) that datatug.io
 *                           describes the demo at DataTug.app /demo as live, so "Ask DataTug"
 *                           hands the question off to it. "false" or "0" is the honest
 *                           fallback (the section then links to the prototype on datatug.ai and
 *                           says the live demo is in development).
 *
 * The same switches, with the same defaults, drive datatug.ai (apps/ai/src/lib/demo.ts).
 */
import { resolveAppUrl, resolveDemoLive } from '@datatug/site-kit/ask';

export const APP_URL = resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL);
export const DEMO_LIVE = resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE, true);
/** Where the call to action goes while the demo is not live: the labelled prototype on datatug.ai. */
export const PREVIEW_HREF = 'https://datatug.ai/#trace';
