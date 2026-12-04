import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const path = '/en/learn/ai/give-your-ai-agent-access-to-data/';

test('agent data access article: one h1, working links, no overflow, accessible, coming-soon labels', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(path);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('How to give your AI agent access to data safely');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://datatug.app${path}`);
  await expect(page.locator('.learn-shell')).toContainText('Coming soon:');
  const hrefs = await page.locator('.learn-shell a[href^="/"]').evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')!.split('#')[0]))]);
  for (const href of hrefs) expect((await request.get(href)).ok(), href).toBeTruthy();
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}`).toBeLessThanOrEqual(1);
  }
  const violations = (await new AxeBuilder({ page }).include('.learn-shell').analyze()).violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});
