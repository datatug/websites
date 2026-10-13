import { expect, test } from '@playwright/test';
import { overflowX } from './helpers';

/** The "Powered by DALgo" credit: in the footer of every page (marketing pages and docs), pointing at dalgo.io. */
const PAGES = ['/', '/en/ai/', '/en/built-with/', '/en/docs/'];

for (const path of PAGES) {
  test(`${path}: the footer credits DALgo and links to https://dalgo.io`, async ({ page }) => {
    await page.goto(path);
    const credit = page.locator('footer [data-powered-by="dalgo"]');
    await expect(credit).toHaveCount(1);
    await expect(credit).toBeVisible();
    await expect(credit).toHaveAttribute('href', 'https://dalgo.io');
    await expect(credit).toHaveText(/Powered by\s+DALgo/);
    await expect(credit).toHaveAttribute('aria-label', 'Powered by DALgo, the database abstraction layer for Go');
    await expect(page.getByRole('link', { name: /Powered by DALgo/ })).toHaveAttribute('href', 'https://dalgo.io');
  });
}

test('the marketing footer lists DALgo under Ecosystem', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer .footer-grid').getByRole('link', { name: /^DALgo/ })).toHaveAttribute('href', 'https://dalgo.io');
});

test('/built-with/: DALgo is among what DataTug is built on, linking to dalgo.io', async ({ page }) => {
  await page.goto('/en/built-with/');
  const card = page.locator('a.card', { hasText: 'DALgo' });
  await expect(card).toHaveCount(1);
  await expect(card).toHaveAttribute('href', 'https://dalgo.io/');
});

for (const path of ['/', '/en/ai/', '/en/docs/']) {
  for (const width of [360, 768, 1440]) {
    test(`${path}: the footer credit fits, no horizontal overflow (${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(path);
      const credit = page.locator('footer [data-powered-by="dalgo"]');
      await credit.scrollIntoViewIfNeeded();
      const box = (await credit.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(await overflowX(page)).toBeLessThanOrEqual(0);
      await ctx.close();
    });
  }
}
