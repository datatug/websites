import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { WIDE_FONT, expectNoClipping, failOnConsoleErrors, scrollThrough } from './helpers';

const SECTION = '/en/under-the-hood/';
const ARTICLE = `${SECTION}ovdb-session-storage/`;

test('read from the home page, open the article, refresh, and return to the section', async ({ page, request }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/en/');
  await page.locator(`.site-footer a[href="${SECTION}"]`).click();
  await expect(page).toHaveURL(SECTION);
  await expect(page.locator('h1')).toHaveText('The choices behind the product.');
  await page.getByRole('link', { name: 'Read the article', exact: false }).click();
  await expect(page).toHaveURL(ARTICLE);
  await page.reload();
  await expect(page).toHaveTitle('Why DataTug uses OVDB for working context — DataTug');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${ARTICLE}`);
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
  await expect(page.getByRole('complementary', { name: 'Availability' })).toContainText('under development');
  await expect(page.locator('figure')).toContainText('no automatic sync');
  for (const href of await page.locator('article a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    expect(await response.text(), href).not.toContain('sneat-datatug-root');
  }
  await page.getByRole('link', { name: 'All Under the hood articles' }).click();
  await expect(page).toHaveURL(SECTION);
  check();
});

for (const path of [SECTION, ARTICLE]) {
  test(`${path}: readable at narrow widths and with a wider font`, async ({ page }) => {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      if (width < 400) await page.addStyleTag({ content: WIDE_FONT });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      await expectNoClipping(page, `${path} at ${width}px`);
    }
  });

  test(`${path}: accessible headings, links, and architecture diagram`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('the Russian home page labels the English destination', async ({ page }) => {
  await page.goto('/ru/');
  const link = page.locator(`.site-footer a[href="${SECTION}"]`);
  await expect(link).toHaveAttribute('hreflang', 'en');
  await expect(link).toHaveAccessibleName('Под капотом (страница на английском)');
  await link.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.site-header .lang-menu a[href="/ru/"]')).toHaveCount(1);
});
