import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { APP_URL, failOnConsoleErrors, overflowX } from './helpers';

test.describe('platform home preview (/directions/platform/)', () => {
  test.skip(process.env.PREVIEW_ROUTES !== '1', 'needs PREVIEW_ROUTES=1');

  test('preview loads with 200, carries all required platform sections, and copy button works', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await page.goto('/directions/platform/');

    // Meta and headline
    await expect(page).toHaveTitle(/DataTug Platform/);
    await expect(page.locator('h1')).toContainText('Open data tooling.');

    // One-line install command
    const installBar = page.locator('.platform-install-bar');
    await expect(installBar).toBeVisible();
    await expect(installBar.locator('code')).toContainText('curl -fsSL https://datatug.io/install/get-cli | sh');

    // Copy button
    const copyButton = installBar.locator('.copy-button');
    await expect(copyButton).toHaveText('Copy');

    // Documentation and install options links
    await expect(page.locator('.platform-hero a[href="/docs"]')).toBeVisible();
    await expect(page.locator('.platform-hero a[href="/install/"]')).toBeVisible();

    // Product referral banner
    const banner = page.locator('.platform-product-banner');
    await expect(banner).toBeVisible();
    await expect(banner.locator('a')).toHaveAttribute('href', `${APP_URL}/home`);

    // Four interfaces
    const interfacesSection = page.locator('#interfaces');
    await expect(interfacesSection).toBeVisible();
    await expect(interfacesSection.locator('.platform-card')).toHaveCount(4);
    await expect(interfacesSection.locator('a[href="/apps/cli/"]')).toBeVisible();
    await expect(interfacesSection.locator('a[href="/docs/integrations/mcp"]')).toBeVisible();
    await expect(interfacesSection.locator('a[href="https://datatug.ai/skills/"]')).toBeVisible();
    await expect(interfacesSection.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();

    // Open formats
    const formatsSection = page.locator('#open-formats');
    await expect(formatsSection).toBeVisible();
    await expect(formatsSection.locator('.format-card')).toHaveCount(4);
    await expect(formatsSection).toContainText('Git-Native Projects');
    await expect(formatsSection).toContainText('TugQL Query Language');
    await expect(formatsSection).toContainText('ModelSpec Data Models');
    await expect(formatsSection).toContainText('MeaningGraph Semantics');

    // Incidentius
    const incidentSection = page.locator('#built-on');
    await expect(incidentSection).toBeVisible();
    await expect(incidentSection.locator('a[href="https://incidentius.com"]')).toBeVisible();

    // Built with
    const builtWithSection = page.locator('#built-with');
    await expect(builtWithSection).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://ingitdb.com/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://dalgo.io/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://specscore.md/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="/built-with/"]')).toBeVisible();

    // Preview switcher
    await expect(page.locator('.preview-switcher')).toBeVisible();
    await expect(page.locator('.preview-switcher a[aria-current="page"]')).toHaveText('Platform preview');

    check();
  });

  for (const width of [360, 390, 768, 1024, 1280]) {
    test(`responsive: no horizontal overflow (${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto('/directions/platform/');
      expect(await overflowX(page)).toBeLessThanOrEqual(0);
      await ctx.close();
    });
  }

  for (const width of [390, 1280]) {
    test(`axe clean: no serious or critical accessibility violations (${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto('/directions/platform/');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
});
