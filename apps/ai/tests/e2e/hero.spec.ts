import { expect, test } from '@playwright/test';
import { APP_URL, SCENARIOS, demoUrl } from './helpers';

test.describe('hero composer hand-off', () => {
  test('default question is preselected and the CTA points at the demo', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your data has meaning. Let AI understand it.');
    await expect(page.locator('[data-composer-input]')).toHaveValue(SCENARIOS[0].q);
    await expect(page.locator('[data-composer-cta]')).toHaveAttribute('href', demoUrl(SCENARIOS[0].id, SCENARIOS[0].q));
  });

  for (const s of SCENARIOS) {
    test(`scenario "${s.id}" builds the exact hand-off URL and navigates there`, async ({ page }) => {
      const hits: string[] = [];
      await page.route(`${APP_URL}/**`, (route) => {
        hits.push(route.request().url());
        return route.fulfill({ status: 200, contentType: 'text/html', body: '<title>demo</title>' });
      });
      await page.goto('/');
      await page.getByRole('button', { name: s.label }).click();
      await expect(page.locator('[data-composer-input]')).toHaveValue(s.q);
      await expect(page.getByRole('button', { name: s.label })).toHaveAttribute('aria-pressed', 'true');
      const cta = page.locator('[data-composer-cta]');
      await expect(cta).toHaveAttribute('href', demoUrl(s.id, s.q));
      await cta.click();
      await expect.poll(() => hits.find((h) => h.includes('/demo'))).toBe(demoUrl(s.id, s.q));
    });
  }

  test('editing the question switches to the custom scenario; Enter submits', async ({ page }) => {
    const hits: string[] = [];
    await page.route(`${APP_URL}/**`, (route) => {
      hits.push(route.request().url());
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<title>demo</title>' });
    });
    await page.goto('/');
    const input = page.locator('[data-composer-input]');
    await input.fill('Which genre earns the most per track?');
    await expect(page.locator('[data-composer-cta]')).toHaveAttribute('href', demoUrl('custom', 'Which genre earns the most per track?'));
    await expect(page.locator('[data-composer] .chip[aria-pressed="true"]')).toHaveCount(0);
    await input.press('Enter');
    await expect.poll(() => hits.find((h) => h.includes('/demo'))).toBe(demoUrl('custom', 'Which genre earns the most per track?'));
  });

  test('typing a scenario question verbatim re-selects that scenario', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-composer-input]').fill(SCENARIOS[1].q);
    await expect(page.locator('[data-composer-cta]')).toHaveAttribute('href', demoUrl(SCENARIOS[1].id, SCENARIOS[1].q));
  });

  test('the preview follows the selected scenario', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: SCENARIOS[2].label }).click();
    await expect(page.locator('[data-panel="customer-artist-path"]')).toBeVisible();
    await expect(page.locator('[data-panel="countries-music-per-capita"]')).toBeHidden();
  });

  test('without JS the composer is a plain GET form to the demo', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    const form = page.locator('form[data-composer]');
    await expect(form).toHaveAttribute('method', 'get');
    await expect(form).toHaveAttribute('action', `${APP_URL}/demo`);
    await expect(form.locator('input[name="scenario"]')).toHaveValue(SCENARIOS[0].id);
    await ctx.close();
  });
});
