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
    await expect(page.locator('h1')).toContainText('More from your data.');

    // One-line install command
    const installBar = page.locator('.platform-install');
    await expect(installBar).toBeVisible();
    await expect(installBar.locator('code')).toContainText('curl -fsSL https://datatug.app/install/get-cli | sh');

    // Copy button
    const copyButton = installBar.locator('.platform-copy');
    await expect(copyButton).toHaveText('Copy');

    // Documentation and install options links
    await expect(page.locator('.platform-hero a[href="/en/docs/"]')).toBeVisible();
    await expect(page.locator('.platform-cta a[href="/en/install/"]')).toBeVisible();

    // Three interfaces
    const interfacesSection = page.locator('#interfaces');
    await expect(interfacesSection).toBeVisible();
    await expect(interfacesSection.locator('.platform-way')).toHaveCount(3);
    await expect(interfacesSection.locator('a[href="/en/apps/cli/"]')).toBeVisible();
    await expect(interfacesSection.locator('a[href="/en/docs/integrations/mcp"]')).toBeVisible();
    await expect(interfacesSection.locator('a[href="https://datatug.ai/skills/"]')).toBeVisible();
    await expect(interfacesSection.locator('a[href="/en/docs/integrations/skills-claude-code"]')).toBeVisible();
    await expect(interfacesSection.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();

    // Open formats
    const formatsSection = page.locator('#open-formats');
    await expect(formatsSection).toBeVisible();
    const formats = formatsSection.locator('.platform-format');
    await expect(formats).toHaveCount(3);
    await expect(formatsSection).toContainText('Git-native projects');
    await expect(formatsSection).toContainText('TugQL query language');
    await expect(formats.nth(2)).toContainText('MeaningGraph registry');
    await expect(formats.nth(0).locator('a')).toHaveAttribute('href', '/en/docs/quickstart/');
    await expect(formats.nth(1).locator('a')).toHaveAttribute('href', '/en/docs/reference/cli/');
    const registryCard = formats.nth(2);
    await expect(registryCard).toContainText('Publish a DataModel, a meaning, or both.');
    await expect(registryCard).toContainText('ModelSpec remains the supported logical model format');
    await expect(registryCard).toContainText('semantic links are optional');
    await expect(registryCard.locator('a')).toHaveAttribute('href', 'https://meaninggraph.io/');

    // Incidentius
    const incidentSection = page.locator('#built-on');
    await expect(incidentSection).toBeVisible();
    await expect(incidentSection.locator('a[href="https://incidentius.com"]')).toBeVisible();

    // Built with
    const builtWithSection = page.locator('#ecosystem');
    await expect(builtWithSection).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://ingitdb.com/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://dalgo.io/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="https://specscore.md/"]')).toBeVisible();
    await expect(builtWithSection.locator('a[href="/en/built-with/"]')).toBeVisible();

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
