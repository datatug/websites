import { expect, test, type Page } from '@playwright/test';

/**
 * Google Analytics behind the consent banner on datatug.io, in a real browser against the built site. Every Google host is
 * intercepted and answered with an empty script: these tests never reach Google, and a request to Google is something they COUNT.
 */
const ID = 'G-KG408HDWJX';
const GTAG = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
const GOOGLE = (url: URL) => /(^|\.)(googletagmanager\.com|google-analytics\.com|analytics\.google\.com)$/.test(url.hostname);

async function interceptGoogle(page: Page): Promise<string[]> {
  const hits: string[] = [];
  await page.route(GOOGLE, async (route) => {
    hits.push(route.request().url());
    await route.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.__gtagStub = (window.__gtagStub || 0) + 1;' });
  });
  return hits;
}
const banner = (page: Page) => page.getByRole('region', { name: /Analytics choice|Выбор по аналитике/ });

test('Reject: the banner shows, nothing is requested from Google, and the choice is kept across a reload', async ({ page }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  await page.reload();
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('datatug.analytics-consent.v1'))).toBe('denied');
  expect(hits, 'no request to Google').toEqual([]);
});

test('Accept loads gtag.js for the datatug.io stream; the footer reopens the banner and Reject withdraws', async ({ page, context, baseURL }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/');
  await expect(banner(page).getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', 'https://datatug.app/en/privacy/#analytics');
  await banner(page).getByRole('button', { name: 'Accept analytics' }).click();
  await expect.poll(() => hits).toEqual([GTAG]);
  await context.addCookies([{ name: '_ga', value: 'GA1.1.1.1', url: baseURL! }]);
  await page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' }).click();
  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  expect((await context.cookies()).filter((c) => c.name.startsWith('_ga'))).toEqual([]);
  expect(await page.evaluate((id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`], ID)).toBe(true);
});

test('the docs pages carry the banner too, and the checkout hand-off pages never do', async ({ page }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/en/docs/quickstart/');
  await expect(banner(page)).toBeVisible();
  await page.goto('/subscribe/');
  await expect(page.locator('[data-analytics-consent]')).toHaveCount(0);
  expect(hits).toEqual([]);
});

test('the Russian pages speak Russian, and the link to the English-only notice says so', async ({ page }) => {
  await interceptGoogle(page);
  await page.goto('/ru/');
  await expect(banner(page)).toContainText('Мы хотели бы использовать Google Analytics');
  await expect(banner(page).getByRole('button', { name: 'Разрешить аналитику' })).toBeVisible();
  await expect(banner(page).getByRole('link', { name: /Уведомление о конфиденциальности/ })).toContainText('(на английском)');
});
