import { expect, test } from '@playwright/test';
import { overflowX } from './helpers';

for (const locale of ['en', 'ru'] as const) for (const width of [320, 1440]) {
  test(`MCP guide: developer scope, privacy and runnable contributor commands (${locale}, ${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`/${locale}/docs/integrations/mcp/`);
    const main = page.locator('main');
    await expect(main).toContainText('DATATUG_MCP_TEST_BINARY');
    await expect(main).toContainText('GOPRIVATE=github.com/datatug/datatug-core');
    await expect(main).toContainText('test:browser');
    await expect(main).toContainText('text/html;profile=mcp-app');
    await expect(main).toContainText('_meta');
    await expect(main).toContainText(locale === 'en' ? 'developer preview' : 'для разработчиков');
    await expect(main).toContainText(locale === 'en' ? 'must be trusted' : 'нужно доверять');
    await expect(main).toContainText(locale === 'en' ? 'model supplied itself' : 'сама модель');
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await expect(page.getByRole('link', { name: locale === 'en' ? /official MCP Apps host information/ : /официальной информации MCP Apps/ })).toHaveAttribute('href', 'https://apps.extensions.modelcontextprotocol.io/');
  });
}
