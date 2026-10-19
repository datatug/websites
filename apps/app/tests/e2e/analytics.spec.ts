import { expect, test, type Page } from '@playwright/test';

/**
 * Google Analytics behind the consent banner, in a real browser against the built site served with its real headers (so the
 * Content-Security-Policy is part of what is tested). Every Google host is intercepted and answered with an empty script:
 * these tests never reach Google, and a request to Google is something the test COUNTS.
 */
const ID = 'G-DESWRP39RY';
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
const stored = (page: Page) => page.evaluate(() => localStorage.getItem('datatug.analytics-consent.v1'));

test('no choice yet: the banner is shown and nothing is requested from Google; Reject keeps it that way, also after a reload', async ({ page }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/en/');
  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toContainText("We'd like to use Google Analytics to count visits and see which pages help. It sets cookies only if you accept.");
  await expect(banner(page).getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', '/en/privacy/#analytics');
  const [accept, reject] = [banner(page).getByRole('button', { name: 'Accept analytics' }), banner(page).getByRole('button', { name: 'Reject' })];
  const [a, r] = [(await accept.boundingBox())!, (await reject.boundingBox())!];
  expect(Math.abs(a.height - r.height), 'equal weight: the same height').toBeLessThanOrEqual(1);
  expect(a.height).toBeGreaterThanOrEqual(44);
  await reject.focus();
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toBe('denied');
  await page.reload();
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => (window as unknown as { dataLayer?: unknown }).dataLayer)).toBeUndefined();
  expect(await page.locator('script[src*="googletagmanager"]').count()).toBe(0);
  expect(hits, 'no request to Google').toEqual([]);
});

test('Accept loads gtag.js for the datatug.app stream once, in the contract order; later visits load it without asking again', async ({ page }) => {
  const hits = await interceptGoogle(page);
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/en/pricing/?utm_source=test#top');
  expect(hits).toEqual([]);
  await page.getByRole('button', { name: 'Accept analytics' }).click();
  await expect(banner(page)).toBeHidden();
  await expect.poll(() => hits).toEqual([GTAG]);
  expect(await stored(page)).toBe('granted');
  const calls = await page.evaluate(() => (window as unknown as { dataLayer: unknown[] }).dataLayer.map((a) => Array.from(a as ArrayLike<unknown>)));
  expect(calls.map((c) => c.slice(0, 2).map((x) => (typeof x === 'string' ? x : '')).join(':'))).toEqual(['consent:default', 'consent:update', 'js:', `config:${ID}`]);
  expect(calls[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
  const config = calls[3][2] as Record<string, unknown>;
  expect(config.allow_google_signals).toBe(false);
  expect(config.allow_ad_personalization_signals).toBe(false);
  expect(config.page_location, 'no query, no fragment').toBe(new URL('/en/pricing/', page.url()).href);
  expect(await page.locator('script[src*="googletagmanager"]').count()).toBe(1);
  expect(errors, 'the policy lets the tag through').toEqual([]);
  hits.length = 0;
  await page.goto('/ru/');
  await expect(banner(page)).toBeHidden();
  await expect.poll(() => hits).toEqual([GTAG]);
});

test('"Analytics choices" in the footer reopens the banner; Reject then withdraws: tag switched off, _ga cookies deleted', async ({ page, context, baseURL }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/en/');
  await page.getByRole('button', { name: 'Accept analytics' }).click();
  await expect.poll(() => hits.length).toBe(1);
  await context.addCookies([
    { name: '_ga', value: 'GA1.1.1.1', url: baseURL! },
    { name: '_ga_DESWRP39RY', value: 'GS2.1.x', url: baseURL! },
    { name: 'keep', value: '1', url: baseURL! },
  ]);
  await page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' }).click();
  await expect(banner(page)).toBeVisible();
  expect(await stored(page), 'reopening changes nothing by itself').toBe('granted');
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toBe('denied');
  expect((await context.cookies()).map((c) => c.name)).toEqual(['keep']);
  expect(await page.evaluate((id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`], ID)).toBe(true);
  const last = await page.evaluate(() => Array.from((window as unknown as { dataLayer: ArrayLike<unknown>[] }).dataLayer.at(-1)!));
  expect(last).toEqual(['consent', 'update', { analytics_storage: 'denied' }]);
});

test('the privacy notice has section 6 at #analytics with its own button, and a choice made there is the same choice', async ({ page }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/en/privacy/#analytics');
  await expect(page.locator('#analytics')).toHaveText('6. Browser storage, analytics and diagnostics');
  await page.getByRole('main').getByRole('button', { name: 'Analytics choices' }).click();
  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole('button', { name: 'Accept analytics' }).click();
  await expect.poll(() => hits).toEqual([GTAG]);
});

test('a choice made in another tab of the same site is followed here', async ({ page, context }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/en/');
  await expect(banner(page)).toBeVisible();
  const other = await context.newPage();
  await other.goto('/en/');
  await other.getByRole('button', { name: 'Accept analytics' }).click();
  await expect(banner(page)).toBeHidden();
  await expect.poll(() => hits.length).toBeGreaterThan(0);
  expect(hits.every((u) => u === GTAG)).toBe(true);
});

test('the Russian pages speak Russian', async ({ page }) => {
  await interceptGoogle(page);
  await page.goto('/ru/');
  await expect(banner(page)).toContainText('Мы хотели бы использовать Google Analytics, чтобы считать посещения и понимать, какие страницы полезны. Cookie устанавливаются, только если вы согласитесь.');
  await expect(banner(page).getByRole('button', { name: 'Разрешить аналитику' })).toBeVisible();
  await expect(banner(page).getByRole('button', { name: 'Отклонить' })).toBeVisible();
  await expect(page.getByRole('contentinfo').getByRole('button', { name: 'Настройки аналитики' })).toBeVisible();
});

test('at 320px the banner fits with a 16px gutter and does not push the page sideways', async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/en/');
  const box = (await banner(page).boundingBox())!;
  expect(box.x).toBe(0);
  expect(box.width).toBe(320);
  const padding = await banner(page).evaluate((el) => getComputedStyle(el).paddingInline);
  expect(padding).toBe('16px');
  for (const name of ['Accept analytics', 'Reject']) {
    const b = (await banner(page).getByRole('button', { name }).boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(16);
    expect(b.x + b.width).toBeLessThanOrEqual(304);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
