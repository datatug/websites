import { expect, test, type Page } from '@playwright/test';
import { LIVE } from './helpers';
import { bannerLayoutTests } from '../../../../packages/site-kit/e2e/banner-layout.ts';

/**
 * Google Analytics behind the consent banner on datatug.ai, in a real browser against the built site served with its real headers
 * (so the Content-Security-Policy is part of what is tested). Every Google host is intercepted and answered with an empty script:
 * these tests never reach Google, and a request to Google is something they COUNT.
 */
const ID = 'G-377JBQKCEJ';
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
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  await expect(banner(page).getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', 'https://datatug.app/en/privacy/#analytics');
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toBe('denied');
  await page.reload();
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => (window as unknown as { dataLayer?: unknown }).dataLayer)).toBeUndefined();
  expect(await page.locator('script[src*="googletagmanager"]').count()).toBe(0);
  expect(hits, 'no request to Google').toEqual([]);
});

test('Accept loads gtag.js for the datatug.ai stream once, in the contract order, with a scrubbed address and referrer; the policy lets it through', async ({ page }) => {
  const hits = await interceptGoogle(page);
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/commands/?utm_source=test#top');
  expect(hits).toEqual([]);
  await banner(page).getByRole('button', { name: 'Accept analytics' }).click();
  await expect(banner(page)).toBeHidden();
  await expect.poll(() => hits).toEqual([GTAG]);
  expect(await stored(page)).toBe('granted');
  const calls = await page.evaluate(() => (window as unknown as { dataLayer: unknown[] }).dataLayer.map((a) => Array.from(a as ArrayLike<unknown>)));
  expect(calls.map((c) => c.slice(0, 2).map((x) => (typeof x === 'string' ? x : '')).join(':'))).toEqual(['consent:default', 'consent:update', 'js:', `config:${ID}`]);
  const config = calls[3][2] as Record<string, unknown>;
  expect(config.allow_google_signals).toBe(false);
  expect(config.allow_ad_personalization_signals).toBe(false);
  expect(config.page_location, 'no query, no fragment').toBe(new URL('/commands/', page.url()).href);
  expect(config.page_referrer).toBe('');
  expect(errors, 'the policy lets the tag through').toEqual([]);
});

test('"Analytics choices" in the footer reopens the banner; Reject then withdraws: tag switched off, _ga cookies deleted', async ({ page, context, baseURL }) => {
  const hits = await interceptGoogle(page);
  await page.goto('/');
  await banner(page).getByRole('button', { name: 'Accept analytics' }).click();
  await expect.poll(() => hits.length).toBe(1);
  await context.addCookies([{ name: '_ga', value: 'GA1.1.1.1', url: baseURL! }, { name: 'keep', value: '1', url: baseURL! }]);
  await page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' }).click();
  await expect(banner(page)).toBeVisible();
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  expect((await context.cookies()).map((c) => c.name)).toEqual(['keep']);
  expect(await page.evaluate((id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`], ID)).toBe(true);
});

test('the Russian pages speak Russian, and the link to the English-only notice says so', async ({ page }) => {
  await interceptGoogle(page);
  await page.goto('/ru/');
  await expect(banner(page)).toContainText('Мы хотели бы использовать Google Analytics');
  await expect(banner(page).getByRole('button', { name: 'Разрешить аналитику' })).toBeVisible();
  await expect(banner(page).getByRole('link', { name: /Уведомление о конфиденциальности/ })).toContainText('(на английском)');
  await expect(page.getByRole('contentinfo').getByRole('button', { name: 'Настройки аналитики' })).toBeVisible();
});

// ---- the banner never gets in the way: an open menu, the bottom bar, the end of the page, the keyboard, no JavaScript ----------

async function menuLinksCovered(page: Page): Promise<string[]> {
  const links = page.locator('.dt-mobile-menu a');
  const count = await links.count();
  const covered: string[] = [];
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    await link.scrollIntoViewIfNeeded();
    const hit = await link.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return !!top && top.closest('a') === el;
    });
    if (!hit) covered.push((await link.innerText()).trim());
  }
  return covered;
}

for (const [path, viewport] of [
  ['/', { width: 320, height: 568 }],
  ['/', { width: 375, height: 667 }],
  ['/ru/', { width: 320, height: 568 }],
  ['/ru/', { width: 375, height: 667 }],
] as const) {
  test(`${path} at ${viewport.width}x${viewport.height}: with the banner showing, every item of the open mobile menu can be reached (none is under the banner)`, async ({ page }) => {
    await interceptGoogle(page);
    await page.setViewportSize(viewport);
    await page.goto(path);
    await expect(banner(page)).toBeVisible();
    await page.locator('[data-menu-btn]').click();
    await expect(page.locator('.dt-mobile-menu')).toHaveAttribute('data-open', 'true');
    expect(await page.locator('.dt-mobile-menu a').count()).toBeGreaterThanOrEqual(4);
    expect(await menuLinksCovered(page), 'menu items covered by something else').toEqual([]);
    await page.locator('[data-menu-btn]').click();
    await expect(banner(page)).toBeVisible();
    expect(await stored(page)).toBeNull();
  });
}

test('positive control: the hit test does find menu items under the banner when the banner is not stepping aside', async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 320, height: 420 });
  await page.goto('/ru/');
  await page.locator('[data-menu-btn]').click();
  await page.addStyleTag({ content: '.dt-consent { visibility: visible !important; }' });
  // the Russian banner is about 330px high at 320px: it reaches the menu's items
  expect((await menuLinksCovered(page)).length, 'with the banner in the way the detector reports covered items').toBeGreaterThan(0);
});

test('the bottom call-to-action bar rises above the banner instead of sitting under it (wider than a phone)', async ({ page }) => {
  await interceptGoogle(page);
  // at 480px and below the bar steps aside while the banner is open (the next test)
  await page.setViewportSize({ width: 560, height: 667 });
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  const bar = page.locator('[data-bar]');
  // the bar rises after the first screen and steps aside near the composer and the footer: scroll until it shows
  for (let y = 700; y < 8000 && (await bar.getAttribute('data-visible')) !== 'true'; y += 250) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(150);
  }
  await expect(bar).toHaveAttribute('data-visible', 'true');
  await page.waitForTimeout(600); // its rise is a transition
  const [b, a] = [(await bar.boundingBox())!, (await banner(page).boundingBox())!];
  expect(b.y + b.height, 'the bar ends above the banner').toBeLessThanOrEqual(a.y);
  const hit = await bar.locator('[data-bar-cta]').evaluate((el) => {
    const r = el.getBoundingClientRect();
    return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('a') === el;
  });
  expect(hit, "the bar's call to action can be clicked").toBe(true);
});

test('on a phone the bottom bar steps aside while the banner is open, and comes back after a choice (design review 2026-11-06)', async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  const bar = page.locator('[data-bar]');
  for (let y = 700; y < 8000 && (await bar.getAttribute('data-visible')) !== 'true'; y += 250) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(150);
  }
  await expect(bar).toHaveAttribute('data-visible', 'true');
  await expect(bar).toBeHidden();
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  await expect(bar).toBeVisible();
});

for (const path of ['/', '/ru/']) {
  test(`${path} at 320px: the end of the page scrolls clear of the banner, whatever height the text wraps to`, async ({ page }) => {
    await interceptGoogle(page);
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(path);
    await expect(banner(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const bannerTop = (await banner(page).boundingBox())!.y;
    const choices = page.getByRole('contentinfo').locator('[data-analytics-reopen]');
    const box = (await choices.boundingBox())!;
    expect(box.y + box.height, `"Analytics choices" ends above the banner (banner top ${bannerTop})`).toBeLessThanOrEqual(bannerTop);
    const reserved = await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom));
    expect(reserved).toBeGreaterThanOrEqual((await banner(page).boundingBox())!.height);
  });
}

test('keyboard: the banner is among the first Tab stops, and a choice leaves focus in the page', async ({ page }) => {
  await interceptGoogle(page);
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  let presses = 0;
  while (presses < 6 && !(await page.evaluate(() => document.activeElement?.hasAttribute('data-consent-accept')))) {
    await page.keyboard.press('Tab');
    presses++;
  }
  expect(presses, 'Tab presses to reach "Accept analytics"').toBeLessThanOrEqual(3);
  await page.keyboard.press('Tab'); // Reject
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => document.activeElement?.tagName), 'focus moves to <main>').toBe('MAIN');
});

test('without JavaScript there is no banner and no "Analytics choices" control that would do nothing', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  const hits = await interceptGoogle(page);
  await page.goto('/');
  await expect(banner(page)).toBeHidden();
  await expect(page.locator('[data-analytics-reopen]').first()).toBeHidden();
  expect(hits).toEqual([]);
  await context.close();
});

test('a menu left open while the window grows past the menu\'s breakpoint does not keep the banner hidden', async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  await expect(banner(page)).toBeVisible();
  await page.locator('[data-menu-btn]').click();
  await expect(page.locator('.dt-mobile-menu')).toHaveAttribute('data-open', 'true');
  await expect(banner(page)).toBeHidden();
  await page.setViewportSize({ width: 1400, height: 900 });
  await expect(banner(page), 'the menu is no longer displayed, so the banner is back (and nothing was chosen)').toBeVisible();
  expect(await stored(page)).toBeNull();
  // and back at phone width the menu is still open and the banner steps aside again
  await page.setViewportSize({ width: 375, height: 667 });
  await expect(banner(page)).toBeHidden();
});
for (const [w, h] of [
  [1280, 800],
  [560, 667],
] as const) {
  test(`Tabbing into the bottom bar's own controls scrolls nothing and keeps focus on them at ${w}x${h}`, async ({ page }) => {
    await interceptGoogle(page);
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
    const bar = page.locator('.dt-bar');
    await expect(bar).toHaveAttribute('data-visible', 'true');
    await expect(bar).toBeVisible();
    const controls = bar.locator('a, button');
    const before = await settledY(page);
    await controls.first().focus();
    for (let i = 0; i < (await controls.count()); i++) {
      expect(await settledY(page), `the page did not move for bar control ${i + 1}`).toBe(before);
      await expect(controls.nth(i)).toBeFocused();
      await page.keyboard.press('Tab');
    }
  });
}

test("Enter on 'See how DataTug answers' lands where it does with no banner open: the helper leaves the page's own smooth scroll alone", async ({ page }) => {
  test.skip(LIVE, 'in the live-demo build the link hands off to the app instead of scrolling');
  await interceptGoogle(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  const landed: number[] = [];
  for (const granted of [false, true]) {
    await page.goto('/');
    await page.evaluate((v) => (v ? localStorage.setItem('datatug.analytics-consent.v1', 'denied') : localStorage.removeItem('datatug.analytics-consent.v1')), granted);
    await page.reload();
    if (!granted) await expect(banner(page)).toBeVisible();
    await page.locator('.dt-ask__cta').focus();
    await page.keyboard.press('Enter');
    landed.push(await settledY(page));
  }
  expect(Math.abs(landed[0] - landed[1]), `with the banner ${landed[0]}, without ${landed[1]}`).toBeLessThanOrEqual(2);
  expect(landed[0]).toBeGreaterThan(500);
});

async function settledY(page: Page): Promise<number> {
  let last = -1;
  let still = 0;
  for (let i = 0; i < 80 && still < 6; i++) {
    const y = await page.evaluate(() => Math.round(window.scrollY));
    still = y === last ? still + 1 : 0;
    last = y;
    await page.waitForTimeout(60);
  }
  return last;
}

// The banner's layout contract (corner card, phone bar, focus never under the banner, presses near its edge, no scroll on a choice).
bannerLayoutTests({
  test,
  expect,
  pages: ['/', '/ru/'],
  ru: '/ru/',
  long: '/',
  near: [
    ['/', (page) => page.locator('main a[href]:visible').first()],
    ['/', (page) => page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' })],
    ['/', (page) => page.locator('main button:visible, main input:visible').first()],
  ],
});
