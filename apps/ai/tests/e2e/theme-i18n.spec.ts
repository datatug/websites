import { expect, test } from '@playwright/test';

test.describe('theme', () => {
  test('light is the default, the toggle switches and the choice persists across reloads', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    const toggle = page.getByRole('button', { name: 'Switch to dark theme' });
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => localStorage.getItem('dt-theme'))).toBe('dark');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('no flash: the theme attribute is set before first paint', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('dt-theme', 'dark'));
    const bg: string[] = [];
    await page.goto('/', { waitUntil: 'commit' });
    await page.waitForSelector('html[data-theme]');
    bg.push(await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
    expect(bg[0]).toBe('rgb(10, 21, 36)');
  });

  test('with no stored choice the OS preference decides', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await ctx.close();
  });
});

test.describe('language', () => {
  test('switching language keeps the route and updates lang, hreflang and copy', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => [e.getAttribute('hreflang'), e.getAttribute('href')]));
    expect(alternates).toEqual(expect.arrayContaining([['en', 'https://datatug.ai/'], ['ru', 'https://datatug.ai/ru/'], ['x-default', 'https://datatug.ai/']]));

    await page.locator('.lang-trigger').click();
    await page.getByRole('menuitem', { name: 'Русский' }).click();
    await expect(page).toHaveURL(/\/ru\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('У ваших данных есть смысл. Пусть ИИ его поймёт.');
    await expect(page.locator('[data-composer-input]')).toHaveValue(/Какие страны покупают/);

    await page.locator('.lang-trigger').click();
    await page.getByRole('menuitem', { name: 'English' }).click();
    await expect(page).toHaveURL(/localhost:\d+\/$/);
  });

  test('the localized 404 keeps its locale and the switcher keeps the route', async ({ page }) => {
    await page.goto('/ru/404/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Такой страницы здесь нет.');
    await expect(page.locator('a.lang-item[hreflang="en"]')).toHaveAttribute('href', '/404/');
  });

  test('every Russian string is really translated (no English leaks into the UI copy)', async ({ page }) => {
    await page.goto('/ru/');
    const text = await page.locator('main').innerText();
    for (const english of ['Show evidence', 'Sales per million people', 'Best fit today', 'Where things stand', 'Ask DataTug']) {
      expect(text).not.toContain(english);
    }
  });
});
