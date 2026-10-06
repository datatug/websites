import { expect, type Page } from '@playwright/test';

/** Same defaults the site uses (packages/site-kit/src/ask.ts). */
export const APP_URL = (process.env.PUBLIC_DATATUG_APP_URL || 'https://datatug.app').replace(/\/+$/, '');
/** The fallback is default until the live app demo is verified; set true/1 for the launch mode. */
export const LIVE = ['true', '1'].includes(process.env.PUBLIC_DEMO_LIVE ?? '');

/** The launch configuration: indexable (no noindex header, no robots meta). Off before launch. */
export const INDEXABLE = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');

export const SCENARIOS = [
  { id: 'countries-music-per-capita', q: 'Which countries buy the most music relative to their population?', label: 'Sales per capita' },
  { id: 'jazz-artists', q: 'Which artists are most popular with customers who buy jazz?', label: 'Jazz listeners' },
  { id: 'customer-artist-path', q: 'How is a customer connected to an artist in this data?', label: 'How things connect' },
] as const;

export const demoUrl = (id: string, q: string, lang = 'en') => `${APP_URL}/demo?scenario=${encodeURIComponent(id)}&q=${encodeURIComponent(q)}&lang=${lang}`;

/**
 * PUBLIC_DEMO_PROJECT_LIVE: the hand-off goes to the demo project's start-chat page instead of /demo. Off unless the build
 * was made with "true" or "1" (the rule of the kit's resolveProjectLive); the suite asserts whichever address was built.
 */
export const PROJECT_LIVE = ['true', '1'].includes(process.env.PUBLIC_DEMO_PROJECT_LIVE ?? '');
export const START_CHAT_PATH = '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat';
/** Where the hand-off lands, without its query or fragment. */
export const HANDOFF_PATH = PROJECT_LIVE ? START_CHAT_PATH : '/demo';
/** The name of the question field of the form and of the address: `msg` in the project hand-off, `q` on /demo. */
export const QUESTION_PARAM = PROJECT_LIVE ? 'msg' : 'q';
/** The parameters of a hand-off, in the order the kit writes them: `scenario` exists only on /demo. */
export const HANDOFF_PARAMS = PROJECT_LIVE ? ['msg', 'lang'] : ['scenario', 'q', 'lang'];
/**
 * The address the hand-off must produce for a tab (`custom` for edited text): the project hand-off has no scenario, and
 * its question and language sit AFTER `#` (founder ruling 2026-10-03), written like URLSearchParams (a space is `+`).
 */
export const handoffUrl = (id: string, q: string, lang = 'en') =>
  PROJECT_LIVE ? `${APP_URL}${START_CHAT_PATH}#${new URLSearchParams({ msg: q, lang })}` : demoUrl(id, q, lang);

/**
 * Where the parameters of a captured hand-off are written. In the project build the script and the links put them after
 * `#`; the no-JavaScript form (`via: 'form'`) cannot fill a fragment, so it puts them in the query, as /demo always does.
 */
export const handoffRaw = (url: URL, via: 'script' | 'form' = 'script') => (PROJECT_LIVE && via === 'script' ? url.hash : url.search).slice(1);
export const handoffParams = (url: URL, via: 'script' | 'form' = 'script') => new URLSearchParams(handoffRaw(url, via));

/** Fails the test on any console error or uncaught exception. Call before navigating. */
export function failOnConsoleErrors(page: Page): () => void {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return () => expect(errors, 'console errors').toEqual([]);
}

/**
 * In live mode the call to action leaves for DataTug.app. Intercept that
 * navigation (the app is not part of this test) and return the address it ended on, fragment included.
 */
export async function captureHandoff(page: Page, act: () => Promise<void>): Promise<string> {
  await page.route(`${APP_URL}/**`, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>demo stub</title>' }));
  const req = page.waitForRequest((r) => r.url().startsWith(`${APP_URL}${HANDOFF_PATH}`));
  await act();
  await req;
  // the address bar, not the request: a fragment is never part of a request, and the project hand-off lives in it
  await page.waitForURL((u) => u.href.startsWith(`${APP_URL}${HANDOFF_PATH}`));
  return page.url();
}

/** Scroll the result island into view and wait until AG Grid has rendered. */
export async function openGrid(page: Page) {
  await page.locator('[data-result]').scrollIntoViewIfNeeded();
  await page.locator('[data-result][data-grid-ready="true"]').waitFor();
  await page.locator('.dt-grid .ag-row').first().waitFor();
}

export const overflowX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

type Box = { x: number; y: number; width: number; height: number };
export const intersects = (a: Box, b: Box) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
