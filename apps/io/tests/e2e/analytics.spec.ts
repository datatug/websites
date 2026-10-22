import { expect, test, type Page } from '@playwright/test';
import { bannerLayoutTests } from '../../../../packages/site-kit/e2e/banner-layout.ts';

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

// ---- the banner never gets in the way: an open menu, the end of the page, the keyboard, no JavaScript ----------------------

/** Every link of the open mobile menu that is NOT what the browser finds at the link's centre (under the banner or anything else). */
async function menuLinksCovered(page: Page): Promise<string[]> {
  const links = page.locator('.mobile-nav nav a');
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
    await page.locator('.mobile-nav summary').click();
    await expect(page.locator('.mobile-nav')).toHaveAttribute('open', '');
    expect(await page.locator('.mobile-nav nav a').count()).toBeGreaterThanOrEqual(8);
    expect(await menuLinksCovered(page), 'menu items covered by something else').toEqual([]);
    await page.locator('.mobile-nav summary').click();
    await expect(banner(page)).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('datatug.analytics-consent.v1'))).toBeNull();
  });
}

test('positive control: the hit test does find menu items under the banner when the banner is not stepping aside', async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 320, height: 420 });
  await page.goto('/ru/');
  await page.locator('.mobile-nav summary').click();
  await page.addStyleTag({ content: '.dt-consent { visibility: visible !important; }' });
  expect((await menuLinksCovered(page)).length, 'with the banner in the way the detector reports covered items').toBeGreaterThan(0);
});

test("the docs' own mobile menu (a popover above the page) is not covered by the banner either", async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/en/docs/quickstart/');
  await expect(banner(page)).toBeVisible();
  await page.locator('button.sl-menu-button').click();
  await expect(page.locator('#starlight__sidebar')).toBeVisible();
  const covered = await page.evaluate(() => {
    const shown = [...document.querySelectorAll<HTMLAnchorElement>('#starlight__sidebar a')].filter((a) => {
      const r = a.getBoundingClientRect();
      return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight;
    });
    return { shown: shown.length, covered: shown.filter((a) => { const r = a.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('a') !== a; }).map((a) => a.textContent?.trim()) };
  });
  expect(covered.shown).toBeGreaterThan(3);
  expect(covered.covered).toEqual([]);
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
    const credit = page.getByRole('contentinfo').getByRole('link', { name: /DALgo/ }).last();
    for (const [name, el] of [['Analytics choices', choices], ['the DALgo link', credit]] as const) {
      const box = (await el.boundingBox())!;
      expect(box.y + box.height, `${name} ends above the banner (banner top ${bannerTop})`).toBeLessThanOrEqual(bannerTop);
    }
    const reserved = await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom));
    expect(reserved).toBeGreaterThanOrEqual((await banner(page).boundingBox())!.height);
  });
}

test('keyboard: the banner is among the first Tab stops, on a marketing page and in the docs, and a choice leaves focus in the page', async ({ page }) => {
  await interceptGoogle(page);
  for (const path of ['/', '/en/docs/quickstart/']) {
    await page.goto(path);
    await expect(banner(page)).toBeVisible();
    let presses = 0;
    while (presses < 6 && !(await page.evaluate(() => document.activeElement?.hasAttribute('data-consent-accept')))) {
      await page.keyboard.press('Tab');
      presses++;
    }
    expect(presses, `${path}: Tab presses to reach "Accept analytics"`).toBeLessThanOrEqual(3);
  }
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
  await page.locator('.mobile-nav summary').click();
  await expect(page.locator('.mobile-nav')).toHaveAttribute('open', '');
  await expect(banner(page)).toBeHidden();
  await page.setViewportSize({ width: 1600, height: 900 });
  await expect(banner(page), 'the menu is no longer displayed, so the banner is back (and nothing was chosen)').toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('datatug.analytics-consent.v1'))).toBeNull();
  // and back at phone width the menu is still open and the banner steps aside again
  await page.setViewportSize({ width: 375, height: 667 });
  await expect(banner(page)).toBeHidden();
});

test("with the docs' mobile menu open, the banner's controls are out of the tab order too (Shift+Tab cannot reach them under the menu)", async ({ page }) => {
  await interceptGoogle(page);
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/en/docs/quickstart/');
  await expect(banner(page)).toBeVisible();
  await page.locator('button.sl-menu-button').click();
  await expect(page.locator('#starlight__sidebar')).toBeVisible();
  await expect(page.locator('[data-analytics-consent]')).toHaveCSS('visibility', 'hidden');
  await page.getByRole('button', { name: 'Accept analytics' }).focus({ timeout: 500 }).catch(() => undefined);
  expect(await page.evaluate(() => document.activeElement?.closest('[data-analytics-consent]') !== null), 'focus cannot be put in the hidden banner').toBe(false);
  await page.keyboard.press('Shift+Tab');
  expect(await page.evaluate(() => document.activeElement?.closest('[data-analytics-consent]') !== null)).toBe(false);
  // closing the menu brings the banner back; nothing was chosen
  await page.keyboard.press('Escape');
  await expect(banner(page)).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('datatug.analytics-consent.v1'))).toBeNull();
});
// The banner's layout contract (corner card, phone bar, focus never under the banner, presses near its edge, no scroll on a choice).
bannerLayoutTests({
  test,
  expect,
  pages: ['/', '/ru/', '/en/docs/quickstart/'],
  ru: '/ru/',
  long: '/',
  near: [
    ['/', (page) => page.locator('main a[href]:visible').first()],
    ['/', (page) => page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' })],
    ['/', (page) => page.locator('main button:visible, main input:visible').first()],
  ],
});
