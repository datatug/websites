import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * The ETL landing (/en/etl/ and /ru/etl/; founder 2026-12-03). What a browser can see and the build tests cannot: nothing sticks out of a narrow
 * screen, the diagram shown is the one drawn for that width, the page passes axe in each theme the site has, and it runs no script of its own.
 */
const PAGES = ['/en/etl/', '/ru/etl/'];
const WIDTHS = [320, 390, 768, 1280];

for (const path of PAGES) {
  for (const width of WIDTHS) {
    test(`${path} at ${width}px: no horizontal overflow, and one diagram is shown`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      // no block of the landing is wider than the screen (code samples wrap, they do not scroll the page)
      const widest = await page.evaluate(() => Math.max(...[...document.querySelectorAll('.dt-etl *')].map((el) => el.getBoundingClientRect().right)));
      expect(widest).toBeLessThanOrEqual(width + 1);
      const shown = await page.locator('.dt-etl svg[role="img"]').evaluateAll((svgs) => svgs.filter((s) => getComputedStyle(s).display !== 'none').length);
      expect(shown).toBe(1);
    });
  }

  for (const scheme of ['light', 'dark'] as const) {
    test(`${path} passes axe (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(path);
      if (scheme === 'dark') await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
      const results = await new AxeBuilder({ page }).include('.dt-etl').analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    });
  }

  test(`${path}: one h1, the status chips are the registry's, and the ecosystem strip links five other pages`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.dt-etl [data-feature="etl-pipelines"][data-status="in-development"]').first()).toBeVisible();
    await expect(page.locator('.dt-etl [data-feature="pipeline-designer"][data-status="in-development"]').first()).toBeVisible();
    await expect(page.locator('#etl-ecosystem a.dt-etl__place')).toHaveCount(5);
    await expect(page.locator('#etl-ecosystem [aria-current="page"]')).toHaveCount(1);
    await expect(page.locator('.dt-etl script')).toHaveCount(0);
  });
}
