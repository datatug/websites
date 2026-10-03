import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

test('/ai/skills/: still the install page, with a line at the top that sends you to datatug.ai/skills/', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  const res = await page.goto('/ai/skills/');
  // not redirected yet: the 301 is prepared in redirects.mjs and off
  expect(res?.status()).toBe(200);
  await expect(page).toHaveURL(/\/ai\/skills\/$/);
  await expect(page.locator('h1')).toHaveText('Install DataTug as a skills plugin');
  const notice = page.locator('[data-moved-notice]');
  await expect(notice).toContainText('This page now lives on DataTug.ai');
  await expect(notice.locator('a')).toHaveAttribute('href', 'https://datatug.ai/skills/');
  // the notice is the first thing after the heading
  const order = await page.evaluate(() => {
    const y = (sel: string) => document.querySelector(sel)!.getBoundingClientRect().top;
    return [y('h1'), y('[data-moved-notice]'), y('main h2')];
  });
  expect(order[0]).toBeLessThan(order[1]);
  expect(order[1]).toBeLessThan(order[2]);
  // the install commands are unchanged, and the install skill's command is the one the plugin has
  await expect(page.locator('pre.code').first()).toContainText('/plugin install datatug@sneat-co');
  await expect(page.locator('main')).toContainText('/datatug:datatug-install');
  check();
});

for (const width of [360, 390, 1280]) {
  test(`/ai/skills/: no horizontal overflow with the notice (${width}px)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/ai/skills/');
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await ctx.close();
  });
}
