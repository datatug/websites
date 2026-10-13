import { expect, test } from '@playwright/test';

const MARKETING_PAIRS = [
  ['/', '/ru/'],
  ['/en/ai/', '/ru/ai/'],
  ['/en/ai/skills/', '/ru/ai/skills/'],
  ['/en/apps/cli/', '/ru/apps/cli/'],
  ['/en/install/', '/ru/install/'],
  ['/en/built-with/', '/ru/built-with/'],
  ['/en/blog/', '/ru/blog/'],
  ['/en/agent-instructions/install/', '/ru/agent-instructions/install/'],
] as const;

for (const [english, russian] of MARKETING_PAIRS) {
  test(`${english} and ${russian} have localized metadata and equivalent language links`, async ({ page }) => {
    for (const [path, lang, alternate] of [[english, 'en', russian], [russian, 'ru', english]] as const) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.io${path}`);
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang === 'en' ? 'ru' : 'en'}"]`)).toHaveAttribute('href', `https://datatug.io${alternate}`);
      const switcher = page.locator('.header-language');
      await expect(switcher).toHaveAttribute('href', alternate);
      await expect(switcher).toBeVisible();
    }
  });
}

test('Starlight docs are localized under both language prefixes and retain the page correspondence', async ({ page }) => {
  for (const [path, lang] of [['/en/docs/quickstart/', 'en'], ['/ru/docs/quickstart/', 'ru']] as const) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.io${path}`);
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang === 'en' ? 'ru' : 'en'}"]`)).toHaveAttribute('href', `https://datatug.io${lang === 'en' ? '/ru/docs/quickstart/' : '/en/docs/quickstart/'}`);
    const alternatePath = lang === 'en' ? '/ru/docs/quickstart/' : '/en/docs/quickstart/';
    const languageSelect = page.getByRole('banner').locator('select').filter({ has: page.locator(`option[value="${alternatePath}"]`) });
    await expect(languageSelect).toHaveValue(path);
    await languageSelect.selectOption(alternatePath);
    await expect(page).toHaveURL(new RegExp(`${alternatePath.replaceAll('/', '\\/')}$`));
  }
});
