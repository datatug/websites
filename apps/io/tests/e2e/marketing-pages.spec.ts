import { expect, test } from '@playwright/test';
import { overflowX, failOnConsoleErrors } from './helpers';

test('new marketing navigation, ways-to-use and AI handoff are reachable', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Ways to use' })).toHaveAttribute('href', '/ways-to-use/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Knowledge graph' })).toHaveAttribute('href', '/knowledge-graph/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'GitHub ↗' })).toHaveAttribute('href', 'https://github.com/datatug/');
  await expect(page.getByRole('heading', { name: /AI that can work with your data/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore DataTug\.ai/i })).toHaveAttribute('href', 'https://datatug.ai/');
  await expect(page.locator('.dt-price-summary__copy > div span')).toHaveCount(4);

  await page.goto('/ways-to-use/');
  await expect(page.getByRole('heading', { name: /Choose where to begin/i })).toBeVisible();
  await expect(page.locator('.entry-card')).toHaveCount(4);
  await expect(page.locator('.entry-card:nth-child(3) [data-feature="skills-plugin"]')).toHaveAttribute('data-status', 'available');
  await expect(page.locator('.status-list [data-feature="mcp-server"]')).toHaveAttribute('data-status', 'planned');
  check();
});

test('knowledge graph shows the planned integration and its example evidence panel responds to node selection', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/knowledge-graph/');
  await expect(page.getByRole('heading', { name: /Help people and AI make sense of data/i })).toBeVisible();
  await expect(page.locator('.kg-status [data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'planned');
  await page.getByRole('button', { name: /Country MeaningGraph concept/ }).click();
  await expect(page.locator('#evidence-title')).toHaveText('A shared concept');
  await expect(page.locator('#evidence-copy')).toContainText('MeaningGraph can attach');
  check();
});

test('retired marketing routes return permanent redirects through Workers Assets', async ({ request }) => {
  const routes = [
    ['/apps/', '/ways-to-use/'],
    ['/integrations/', '/ways-to-use/#integrations'],
    ['/knowledge-base/', '/knowledge-graph/'],
    ['/platform/', '/'],
  ];
  for (const [from, to] of routes) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
  expect((await request.get('/apps/cli/')).status()).toBe(200);
});

for (const width of [320, 390, 1280]) {
  test(`new page layouts stay inside the viewport at ${width}px`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.goto('/ways-to-use/');
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await page.goto('/knowledge-graph/');
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await context.close();
  });
}

for (const width of [320, 390, 859, 1280]) {
  test(`AI invitation keeps its destination and arrow together at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const destination = page.locator('.ai-invite-destination');
    await expect(destination).toHaveText('DataTug.ai ↗');
    expect(await destination.evaluate((element) => element.getClientRects().length)).toBe(1);
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
  });
}

test('knowledge graph exposes each ecosystem project and its registry separately', async ({ page }) => {
  await page.goto('/knowledge-graph/');
  const links = page.locator('.kg-ecosystem-links');
  for (const [name, href] of [
    ['OVDB (OpenVaultDB) ↗', 'https://openvaultdb.com/'],
    ['OVDB Directory ↗', 'https://directory.openvaultdb.com/'],
    ['MeaningGraph ↗', 'https://meaninggraph.io/'],
    ['MeaningGraph Registry ↗', 'https://meaninggraph.io/graphs/'],
    ['ModelSpec ↗', 'https://modelspec.org/'],
    ['ModelSpec Registry ↗', 'https://modelspec.org/registry/'],
  ]) {
    const link = links.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
  }
});

test('blue marketing CTAs retain readable text during hover and focus', async ({ page }) => {
    for (const [path, selector] of [['/knowledge-graph/', '.kg-button'], ['/ways-to-use/', '.ways-button']]) {
      await page.goto(path);
      for (const button of await page.locator(selector).all()) {
        await button.hover();
        await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
        await page.mouse.move(0, 0);
        await button.focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        await expect(button).toBeFocused();
        await expect(button).toHaveCSS('outline-style', 'solid');
        await expect(button).toHaveCSS('outline-width', '3px');
        await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
        const contrast = await button.evaluate((element) => {
          const style = getComputedStyle(element);
          const luminance = (color: string) => {
            const rgb = color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
            const channels = rgb.map((value) => {
              const channel = value / 255;
              return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            });
            return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
          };
          const text = luminance(style.color);
          const background = luminance(style.backgroundColor);
          return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05);
        });
        expect(contrast).toBeGreaterThanOrEqual(4.5);
      }
    }
});
