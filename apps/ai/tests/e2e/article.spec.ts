import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { INDEXABLE } from './helpers';

/** The English-only article at /learn/give-your-ai-agent-access-to-data/: what a browser can see and the build tests cannot. */
const PATH = '/learn/give-your-ai-agent-access-to-data/';

test('the article is served once, in English, with one h1 and no console error, noindex unless the build is indexable', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const response = await request.get(PATH);
  expect(response.status()).toBe(200);
  expect((response.headers()['x-robots-tag'] ?? '').includes('noindex')).toBe(!INDEXABLE);
  await page.goto(PATH);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.ai${PATH}`);
  await expect(page.locator('.art-prose')).toContainText('Coming soon:');
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1280]) {
  test(`the article at ${width}px: no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(PATH);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

for (const scheme of ['light', 'dark'] as const) {
  test(`the article passes axe (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(PATH);
    if (scheme === 'dark') await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    const results = await new AxeBuilder({ page }).include('.art-shell').analyze();
    expect(results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
  });
}

test('the article links to datatug.app and datatug.io by absolute address', async ({ page }) => {
  await page.goto(PATH);
  const hrefs = await page.locator('.art-prose a[href^="http"], .art-related a[href^="http"]').evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')!))]);
  expect(hrefs.length).toBeGreaterThan(10);
  expect(hrefs.filter((h) => h.startsWith('https://datatug.app/') || h.startsWith('https://datatug.io/')).length).toBeGreaterThan(8);
});
