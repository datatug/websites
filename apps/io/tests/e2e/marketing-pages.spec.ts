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
