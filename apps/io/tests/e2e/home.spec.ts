import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { APP_URL, failOnConsoleErrors, overflowX } from './helpers';

// Header navigation: "Sign in" and "Get started" are reachable at every width
test('header: "Sign in" and "Get started" are reachable at every width, in the bar or in the menu, by keyboard, with no sideways scroll', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const width of [320, 360, 390, 600, 768, 850, 851, 859, 860, 900, 1000, 1024, 1099, 1100, 1101, 1180, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await overflowX(page), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    for (const [name, href] of [['Sign in', `${APP_URL}/login`], ['Get started', `${APP_URL}/home`]] as const) {
      const bar = page.locator(`.header-actions a[href="${href}"]`);
      const menu = page.locator(`.mobile-nav nav a[href="${href}"]`);
      let link = bar;
      if (await bar.isVisible()) {
        await expect(bar, `${name} in the bar at ${width}px`).toContainText(name);
      } else {
        const summary = page.locator('.mobile-nav summary');
        await expect(summary, `neither "${name}" in the bar nor a menu to find it in at ${width}px`).toBeVisible();
        await summary.focus();
        await page.keyboard.press('Enter'); // opens the <details>
        await expect(menu, `${name} in the menu at ${width}px`).toBeVisible();
        await expect(menu).toContainText(name);
        expect(await overflowX(page), `sideways scroll with the menu open at ${width}px`).toBeLessThanOrEqual(0);
        link = menu;
      }
      await page.locator('.site-header .brand').focus();
      let reached = false;
      for (let i = 0; i < 20 && !reached; i++) {
        await page.keyboard.press('Tab');
        reached = await link.evaluate((el) => el === document.activeElement);
      }
      expect(reached, `${name} cannot be reached by keyboard at ${width}px`).toBe(true);
      if (link === menu) await page.locator('.mobile-nav summary').click();
    }
  }
  await ctx.close();
});

test('platform hero: title, one-line install command with copy button, docs links, and product referral', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');

  // Title and lede
  await expect(page).toHaveTitle(/DataTug Platform/);
  await expect(page.locator('h1')).toContainText('Open data tooling.');
  await expect(page.locator('h1')).toContainText('For developers, engineers, and AI agents.');
  await expect(page.locator('.platform-hero__lede')).toContainText('DataTug is the platform for exploring, connecting, and automating data');

  // Install bar
  const installBar = page.locator('.platform-install-bar');
  await expect(installBar).toBeVisible();
  await expect(installBar.locator('code')).toContainText('curl -fsSL https://datatug.io/install/get-cli | sh');
  const copyBtn = installBar.locator('.copy-button');
  await expect(copyBtn).toHaveText('Copy');

  // Docs and install links
  await expect(page.locator('.platform-hero__actions a[href="/docs"]')).toContainText('Explore documentation');
  await expect(page.locator('.platform-hero__actions a[href="/install/"]')).toContainText('CLI install options');

  // Product referral banner
  const banner = page.locator('.platform-product-banner');
  await expect(banner).toBeVisible();
  await expect(banner.locator('a')).toHaveAttribute('href', `${APP_URL}/home`);
  check();
});

test('interfaces section: four ways into your data', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#interfaces');
  await expect(section).toBeVisible();
  await expect(section.locator('.platform-card')).toHaveCount(4);

  // Terminal UI & CLI
  await expect(section.locator('a[href="/apps/cli/"]')).toBeVisible();
  await expect(section.locator('a[href="/docs/reference/cli"]')).toBeVisible();

  // MCP Server
  await expect(section.locator('a[href="/docs/integrations/mcp"]')).toBeVisible();
  await expect(section.locator('a[href="/docs/reference/agent-api"]')).toBeVisible();

  // Claude Code & AI Skills
  await expect(section.locator('a[href="https://datatug.ai/skills/"]')).toBeVisible();
  await expect(section.locator('a[href="/docs/integrations/skills-claude-code"]')).toBeVisible();

  // DataTug.app (Web)
  await expect(section.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();
});

test('open formats section: Git-native, TugQL, ModelSpec, MeaningGraph', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#open-formats');
  await expect(section).toBeVisible();
  await expect(section.locator('.format-card')).toHaveCount(4);
  await expect(section).toContainText('Git-Native Projects');
  await expect(section).toContainText('TugQL Query Language');
  await expect(section).toContainText('ModelSpec Data Models');
  await expect(section).toContainText('MeaningGraph Semantics');
});

test('incidentius section: real-world adoption and status', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#built-on');
  await expect(section).toBeVisible();
  await expect(section.locator('a[href="https://incidentius.com"]')).toBeVisible();
  await expect(section).toContainText('Where Incidentius Stands');
  await expect(section).toContainText('Incidentius landing page');
});

test('built with substrate: inGitDB, DALgo, SpecScore', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#built-with');
  await expect(section).toBeVisible();
  await expect(section.locator('a[href="https://ingitdb.com/"]')).toBeVisible();
  await expect(section.locator('a[href="https://dalgo.io/"]')).toBeVisible();
  await expect(section.locator('a[href="https://specscore.md/"]')).toBeVisible();
  await expect(section.locator('a[href="/built-with/"]')).toBeVisible();
});

test('closing CTA: documentation, install options, and web app', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('.platform-cta');
  await expect(cta).toBeVisible();
  await expect(cta.locator('a[href="/docs"]')).toBeVisible();
  await expect(cta.locator('a[href="/install/"]')).toBeVisible();
  await expect(cta.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();
});

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    test(`no horizontal overflow at ${width}px (${scheme})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto('/');
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      check();
      await ctx.close();
    });
  }

  for (const width of [1280, 390]) {
    test(`axe: no serious or critical violations (${scheme}, ${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto('/');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}

test('production surface: no review pages, a real 404, the sitemap and the installers intact', async ({ request }) => {
  expect((await request.get('/directions/current/')).status()).toBe(404);
  expect((await request.get('/directions/platform/')).status()).toBe(404);
  const home = await (await request.get('/')).text();
  expect(home).not.toMatch(/name="robots"/);
  expect(home).not.toContain('preview-switcher');
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('<loc>https://datatug.io/</loc>');
  expect(xml).not.toContain('/directions/');
  expect(xml).not.toContain('/ways-to-use/');
  expect(xml).not.toContain('/knowledge-graph/');
  const installer = await request.get('/install/get-cli');
  expect(installer.status()).toBe(200);
  expect(await installer.text()).toMatch(/^#!\/bin\/sh/);
  const psInstaller = await request.get('/install/get-cli.ps1');
  expect(psInstaller.status()).toBe(200);
  expect(await psInstaller.text()).toMatch(/^\$ErrorActionPreference/);
});
