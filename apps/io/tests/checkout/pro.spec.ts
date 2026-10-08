import { test, expect } from '@playwright/test';

const handoffs = new WeakMap<import('@playwright/test').Page, string[]>();
test.beforeEach(async ({ page }) => {
  const seen: string[] = []; handoffs.set(page, seen);
  await page.route('https://datatug.app/**', async (route) => {
    seen.push(route.request().url());
    expect(route.request().headers()['referer']).toBeUndefined();
    await route.fulfill({ contentType: 'text/html', body: '<h1>App checkout handoff fixture</h1>' });
  });
});

test('invalid or Business links do not enter app checkout', async ({ page }) => {
  await page.goto('/subscribe/?plan=business&period=yearly');
  await expect(page.getByText('This checkout link is invalid.')).toBeVisible();
  expect(handoffs.get(page)).toEqual([]);
});

test('explicit TEST pricing links preserve Pro period and keep Business closed', async ({ page }) => {
  await page.goto('/pricing/?checkout=test');
  const pro = page.locator('article[data-plan="pro"]');
  await expect(pro.locator('a[data-subscribe][data-period="monthly"]')).toHaveAttribute('href', 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test');
  await expect(page.locator('article[data-plan="business"] button[data-subscribe="unavailable"][data-period="monthly"]')).toBeDisabled();
  await pro.locator('label[data-switch="yearly"]').click();
  await pro.locator('a[data-subscribe][data-period="yearly"]').click();
  await expect(page).toHaveURL('https://datatug.app/subscribe?plan=pro&period=yearly&checkout=test');
});

test('legacy paid returns preserve session/mode and discard sensitive or arbitrary parameters', async ({ page }) => {
  await page.goto('/pricing/return/?mode=test&session_id=cs_test_existing&token=must-not-forward&client_secret=must-not-forward&origin=https://evil.invalid');
  await expect(page).toHaveURL('https://datatug.app/pricing/return?mode=test&session_id=cs_test_existing');
  expect(handoffs.get(page)).toEqual(['https://datatug.app/pricing/return?mode=test&session_id=cs_test_existing']);
});
