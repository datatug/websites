import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

/** /pricing: the monthly and yearly switch works with a keyboard, the pay buttons are inert while no link is set, and the page fits and passes axe. */

test('pricing: monthly is shown first; the keyboard moves the switch to yearly and back, and the prices follow', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/pricing/');
  await expect(page.locator('h1')).toContainText('Free to start');
  const pro = page.locator('article[data-plan="pro"]');
  await expect(pro.locator('[data-price="founding"][data-period="monthly"]')).toBeVisible();
  await expect(pro.locator('[data-price="founding"][data-period="yearly"]')).toBeHidden();
  await expect(page.locator('#billing-monthly')).toBeChecked();

  // Tab to the switch, then the arrow key: a radio group's own keyboard behaviour
  await page.locator('#billing-monthly').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#billing-yearly')).toBeChecked();
  await expect(pro.locator('[data-price="founding"][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-price="founding"][data-period="yearly"]')).toHaveText(/€95/);
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toHaveText(/€190/);
  await expect(pro.locator('[data-price="founding"][data-period="monthly"]')).toBeHidden();
  await expect(page.locator('label[data-switch="yearly"]')).toContainText('2 months free');
  // the button of the shown period is the only one shown
  await expect(pro.locator('[data-pay][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-pay][data-period="monthly"]')).toBeHidden();

  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#billing-monthly')).toBeChecked();
  await expect(pro.locator('[data-price="founding"][data-period="monthly"]')).toHaveText(/€9\.50/);
  check();
});

test('pricing: a pay button with no link does nothing: it is disabled, says "Available at launch", and the page stays put', async ({ page }) => {
  await page.goto('/pricing/');
  const buttons = page.locator('[data-pay="unavailable"]:visible');
  await expect(buttons).toHaveCount(5);
  for (const b of await buttons.all()) {
    await expect(b).toBeDisabled();
    await expect(b).toContainText('available at launch', { ignoreCase: true });
  }
  await buttons.first().click({ force: true });
  await expect(page).toHaveURL(/\/pricing\/$/);
  expect(await page.locator('a[href*="stripe.com"]').count()).toBe(0);
});

for (const width of [360, 390, 768, 1280]) {
  for (const period of ['monthly', 'yearly'] as const) {
    test(`pricing: no horizontal overflow (${width}px, ${period})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto('/pricing/');
      if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      await ctx.close();
    });
  }
}

for (const width of [1280, 390]) {
  test(`pricing: axe finds no serious or critical violation (${width}px, yearly)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/pricing/');
    await page.locator('label[data-switch="yearly"]').click();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    await ctx.close();
  });
}
