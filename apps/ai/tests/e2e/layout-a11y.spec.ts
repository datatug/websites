import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { openGrid } from './helpers';

for (const path of ['/', '/ru/']) {
  test(`no horizontal overflow at 390px (${path})`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(path);
    await openGrid(page);
    await page.locator('[data-trace-all]').click();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
    // nothing inside <main> pokes past the viewport either
    const wide = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && !e.closest('.ag-root-wrapper, pre, [data-graph]')).map((e) => e.className.toString().slice(0, 40)).slice(0, 5));
    expect(wide).toEqual([]);
    await ctx.close();
  });
}

for (const theme of ['light', 'dark'] as const) {
  for (const path of ['/', '/ru/']) {
    test(`axe: no serious or critical violations (${path}, ${theme})`, async ({ browser }) => {
      const ctx = await browser.newContext({ colorScheme: theme });
      const page = await ctx.newPage();
      await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
      await page.goto(path);
      await openGrid(page);
      await page.locator('[data-trace-all]').click();
      await page.waitForTimeout(400);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}

test('the persistent bar appears after scrolling, can be dismissed and stays dismissed', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('[data-bar]');
  await expect(bar).toHaveAttribute('data-visible', 'false');
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2.5));
  await expect(bar).toHaveAttribute('data-visible', 'true');
  await expect(bar.getByRole('link', { name: 'Ask DataTug →' })).toBeVisible();
  await bar.getByRole('button', { name: 'Dismiss' }).click();
  await expect(bar).toBeHidden();
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2.5));
  await expect(bar).toBeHidden();
});
