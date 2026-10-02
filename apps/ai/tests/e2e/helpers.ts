import type { Page } from '@playwright/test';

/** Same default the site uses when PUBLIC_DATATUG_APP_URL is unset. */
export const APP_URL = (process.env.PUBLIC_DATATUG_APP_URL || 'https://datatug.app').replace(/\/+$/, '');

export const SCENARIOS = [
  { id: 'countries-music-per-capita', q: 'Which countries buy the most music relative to their population?', label: 'Sales per capita' },
  { id: 'jazz-artists', q: 'Which artists are most popular with customers who buy jazz?', label: 'Jazz listeners' },
  { id: 'customer-artist-path', q: 'How is a customer connected to an artist in this data?', label: 'How things connect' },
] as const;

export const demoUrl = (id: string, q: string) => `${APP_URL}/demo?scenario=${encodeURIComponent(id)}&q=${encodeURIComponent(q)}`;

/** Scroll the grid island into view and wait until AG Grid has rendered. */
export async function openGrid(page: Page) {
  await page.locator('[data-result]').scrollIntoViewIfNeeded();
  await page.locator('[data-result][data-grid-ready="true"]').waitFor();
  await page.locator('.dt-grid .ag-row').first().waitFor();
}
