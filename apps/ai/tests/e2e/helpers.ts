import { expect, type Page } from '@playwright/test';

/** Same defaults the site uses (packages/site-kit/src/ask.ts). */
export const APP_URL = (process.env.PUBLIC_DATATUG_APP_URL || 'https://datatug.app').replace(/\/+$/, '');
/** The live hand-off is the default build; PUBLIC_DEMO_LIVE=false is the fallback. */
export const LIVE = !['false', '0'].includes(process.env.PUBLIC_DEMO_LIVE ?? '');

/** The launch configuration: indexable (no noindex header, no robots meta). Off before launch. */
export const INDEXABLE = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');

export const SCENARIOS = [
  { id: 'countries-music-per-capita', q: 'Which countries buy the most music relative to their population?', label: 'Sales per capita' },
  { id: 'jazz-artists', q: 'Which artists are most popular with customers who buy jazz?', label: 'Jazz listeners' },
  { id: 'customer-artist-path', q: 'How is a customer connected to an artist in this data?', label: 'How things connect' },
] as const;

export const demoUrl = (id: string, q: string, lang = 'en') => `${APP_URL}/demo?scenario=${encodeURIComponent(id)}&q=${encodeURIComponent(q)}&lang=${lang}`;

/** Fails the test on any console error or uncaught exception. Call before navigating. */
export function failOnConsoleErrors(page: Page): () => void {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return () => expect(errors, 'console errors').toEqual([]);
}

/**
 * In live mode the call to action leaves for DataTug.app. Intercept that
 * navigation (the app is not part of this test) and return the URL requested.
 */
export async function captureHandoff(page: Page, act: () => Promise<void>): Promise<string> {
  await page.route(`${APP_URL}/**`, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>demo stub</title>' }));
  const req = page.waitForRequest((r) => r.url().startsWith(`${APP_URL}/demo`));
  await act();
  return (await req).url();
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
