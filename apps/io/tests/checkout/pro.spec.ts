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

test('legacy paid returns preserve session/mode and discard sensitive or arbitrary parameters', async ({ page }) => {
  await page.goto('/pricing/return/?mode=test&session_id=cs_test_existing&token=must-not-forward&client_secret=must-not-forward&origin=https://evil.invalid');
  await expect(page).toHaveURL('https://datatug.app/pricing/return?mode=test&session_id=cs_test_existing');
  expect(handoffs.get(page)).toEqual(['https://datatug.app/pricing/return?mode=test&session_id=cs_test_existing']);
});

test('"Back to pricing" opens the pricing page on datatug.app, and keeps the explicit TEST selector when the address carries it', async ({ page }) => {
  await page.goto('/subscribe/?plan=business&period=yearly');
  await expect(page.getByRole('link', { name: 'Back to pricing' })).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
  await page.goto('/subscribe/?plan=business&period=yearly&checkout=test');
  await expect(page.getByRole('link', { name: 'Back to pricing' })).toHaveAttribute('href', 'https://datatug.app/en/pricing/?checkout=test');
  await expect(page.getByRole('link', { name: 'Pricing', exact: true }).first()).toHaveAttribute('href', 'https://datatug.app/en/pricing/?checkout=test');
});
