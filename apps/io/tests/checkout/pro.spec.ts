import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

async function capture(page: import('@playwright/test').Page, name: string) {
  const dir = process.env.PRICE03_SCREENSHOT_DIR;
  if (!dir) return;
  await mkdir(dir, { recursive: true });
  await page.screenshot({ path: join(dir, `${name}.png`), fullPage: true });
}
const blocked = new WeakMap<import('@playwright/test').Page, string[]>();

test.beforeEach(async ({ page }) => {
  const forbidden: string[] = [];
  blocked.set(page, forbidden);
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === 'http://127.0.0.1:4473') return route.continue();
    // The existing marketing pricing page includes analytics. Abort it without
    // treating it as checkout traffic; all auth/provider/API requests still fail.
    if (new URL(route.request().url()).hostname === 'www.googletagmanager.com' && new URL(route.request().frame().url()).pathname === '/pricing/') return route.abort();
    forbidden.push(route.request().url());
    return route.abort();
  });
});
test.afterEach(async ({ page }) => { expect(blocked.get(page)).toEqual([]); });

test('cold invalid or higher-plan links never start checkout', async ({ page }) => {
  await page.goto('/subscribe/?plan=team&period=yearly');
  await expect(page.getByText('Only Pro monthly or yearly checkout is available')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeHidden();
  await page.goto('/subscribe/?plan=pro&period=monthly&mode=live');
  await expect(page.getByText('Only Pro monthly or yearly checkout is available')).toBeVisible();
});

test('only Pro pricing links arm, and selected billing period reaches its checkout', async ({ page }) => {
  await page.goto('/pricing/');
  const pro = page.locator('article[data-plan="pro"]');
  const team = page.locator('article[data-plan="team"]');
  await expect(pro.locator('a[data-subscribe][data-period="monthly"]')).toHaveAttribute('href', '/subscribe/?plan=pro&period=monthly');
  await expect(team.locator('button[data-subscribe="unavailable"][data-period="monthly"]')).toBeDisabled();
  await pro.locator('label[data-switch="yearly"]').click();
  await pro.locator('a[data-subscribe][data-period="yearly"]').click();
  await expect(page).toHaveURL(/\/subscribe\/\?plan=pro&period=yearly/);
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('€95.00')).toBeVisible();
  await page.getByRole('link', { name: 'Back to pricing' }).click();
  await expect(page).toHaveURL(/\/pricing\/\?period=yearly/);
  await expect(pro.locator('input[data-billing="yearly"]')).toBeChecked();
});

test('Pro yearly quote, acknowledgement, fake embedded payment and authenticated return', async ({ page }) => {
  await page.goto('/subscribe/?plan=pro&period=yearly');
  await expect(page.getByText('Local fake checkout fixture')).toBeVisible();
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('€95.00')).toBeVisible();
  await expect(page.getByText(/50% invitation discount for 12 months; then 30% launch discount/)).toBeVisible();
  expect(await page.locator('html').innerHTML()).not.toContain('cs_live_fixture_secret');
  expect(await page.evaluate(() => JSON.stringify({ local: { ...localStorage }, session: { ...sessionStorage } }))).not.toContain('cs_live_fixture_secret');
  await capture(page, 'yearly-quote');
  await expect(page.getByRole('button', { name: 'Continue to payment' })).toBeDisabled();
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await expect(page.getByRole('button', { name: /Simulate completed payment/ })).toBeVisible();
  await page.evaluate(() => scrollTo(0, 0));
  await capture(page, 'payment-fixture');
  await page.getByRole('button', { name: /Simulate completed payment/ }).click();
  await expect(page).toHaveURL(/\/pricing\/return\/\?mode=live&session_id=cs_live_fixture/);
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('Your personal Pro plan is active.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open DataTug' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Check again' })).toBeHidden();
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await capture(page, 'return-mobile');
});

test('monthly quote and return deep-link refresh require authentication', async ({ page }) => {
  await page.goto('/subscribe/?plan=pro&period=monthly');
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('€9.50')).toBeVisible();
  await capture(page, 'monthly-quote');
  await page.goto('/pricing/return/?mode=live&session_id=cs_live_fixture');
  await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible();
});

test('sign-out while provider mount is pending removes old buyer details and form', async ({ page }) => {
  await page.goto('/subscribe/?plan=pro&period=monthly');
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  await expect(page.getByText('€9.50')).toBeVisible();
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await page.getByRole('button', { name: 'Use another account' }).click();
  await expect(page.getByRole('button', { name: 'Sign in with Google' })).toBeVisible();
  await page.waitForTimeout(300);
  await expect(page.getByRole('button', { name: /Simulate completed payment/ })).toHaveCount(0);
  await expect(page.locator('[data-account]')).toHaveText('');
  await expect(page.locator('[data-due]')).toHaveText('');
});
