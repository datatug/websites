import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { WIDE_FONT, expectNoClipping, failOnConsoleErrors } from './helpers';
import { demoPageCopy } from '../../src/i18n/demo-page';

// The demo's landing page (founder 2026-10-24): /en/demo/ and /ru/demo/; bare /demo redirects to the English one (dist/_redirects).
const START = 'https://datatug.app/demo/start';
const ARTICLE = '/en/under-the-hood/how-the-demo-works/';

test('bare /demo redirects to the English demo page', async ({ page, request }) => {
  const res = await request.get('/demo', { maxRedirects: 0 });
  expect(res.status()).toBe(302);
  expect(new URL(res.headers()['location'], 'http://x').pathname).toBe('/en/demo/');
  await page.goto('/demo');
  await expect(page).toHaveURL('/en/demo/');
});

for (const lang of ['en', 'ru'] as const) {
  const t = demoPageCopy[lang];
  const path = `/${lang}/demo/`;

  test.describe(`the demo page, ${lang}`, () => {
    test('the button that opens the demo is above the fold on a phone and on a desktop, and leads to /demo/start', async ({ page }) => {
      const check = failOnConsoleErrors(page);
      for (const viewport of [{ width: 375, height: 667 }, { width: 1280, height: 800 }]) {
        await page.setViewportSize(viewport);
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.locator('h1')).toHaveText(t.heading);
        const cta = page.locator('[data-demo-cta]');
        await expect(cta).toHaveAttribute('href', START);
        await expect(cta).toContainText(t.cta);
        const box = (await cta.boundingBox())!;
        expect(box.y + box.height, `the button is above the fold at ${viewport.width}px`).toBeLessThanOrEqual(viewport.height);
        await expectNoClipping(page, `on ${path} at ${viewport.width}px`);
      }
      check();
    });

    test('the article and its video, what is inside and why it may matter', async ({ page }) => {
      await page.goto(path);
      const article = page.locator('.demo-more a').first();
      await expect(article).toHaveAttribute('href', ARTICLE);
      await expect(page.locator('.demo-more a').nth(1)).toHaveAttribute('href', `${ARTICLE}#tour`);
      if (lang === 'ru') {
        await expect(article).toHaveAttribute('hreflang', 'en');
        await expect(article).toHaveAccessibleName(/страница на английском/);
      }
      await expect(page.locator('.demo-grid li')).toHaveCount(t.inside.length);
      await expect(page.locator('.demo-why li')).toHaveCount(t.why.length);
      await page.locator('.demo-more a').nth(1).click();
      await expect(page).toHaveURL(`${ARTICLE}#tour`);
      await expect(page.locator('#tour video')).toBeVisible();
    });

    test('no clipping at narrow widths with a wider font, and no accessibility violations', async ({ page }) => {
      await page.goto(path);
      await page.addStyleTag({ content: WIDE_FONT });
      for (const width of [320, 360, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expectNoClipping(page, `on ${path} at ${width}px with a wider font`);
      }
      const results = await new AxeBuilder({ page }).include('main').analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test('the switcher moves between the two versions and sends every other language to its home page', async ({ page }) => {
  await page.goto('/en/demo/');
  await expect(page.locator('a[href="/ru/demo/"]').first()).toBeAttached();
  await expect(page.locator('a[href="/de/"]').first()).toBeAttached();
  await page.goto('/ru/demo/');
  await expect(page.locator('a[href="/en/demo/"]').first()).toBeAttached();
});
