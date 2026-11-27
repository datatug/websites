import AxeBuilder from '@axe-core/playwright';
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
  test(`${english} and ${russian} have localized metadata and an equivalent-page language dropdown`, async ({ page }) => {
    for (const [path, lang, alternate] of [[english, 'en', russian], [russian, 'ru', english]] as const) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.io${path}`);
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang === 'en' ? 'ru' : 'en'}"]`)).toHaveAttribute('href', `https://datatug.io${alternate}`);
      const switcher = page.locator('.site-header .lang');
      const trigger = switcher.locator('.lang-trigger');
      const currentName = lang === 'en' ? 'English' : 'Русский';
      const alternateName = lang === 'en' ? 'Русский' : 'English';
      await expect(trigger).toBeVisible();
      await expect(trigger.locator('.lang-label')).toHaveText(currentName);
      const links = switcher.locator('.lang-menu a');
      await expect(links).toHaveCount(14);
      await expect(switcher.locator(`.lang-item[hreflang="${lang}"]`)).toHaveAttribute('aria-current', 'true');
      await expect(switcher.locator(`.lang-item[hreflang="${lang === 'en' ? 'ru' : 'en'}"]`)).toHaveAttribute('href', alternate);
      await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await switcher.getByRole('menuitem', { name: alternateName }).click();
      await expect(page).toHaveURL(new RegExp(`${alternate.replaceAll('/', '\\/')}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'en' ? 'ru' : 'en');
    }
  });
}

test('language dropdown works with keyboard, closes on outside click and Escape, and keeps accessible contrast', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/install/');
  const dropdown = page.locator('.site-header .lang');
  const trigger = dropdown.locator('.lang-trigger');
  await trigger.focus();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();
  // Escape on the focused trigger leaves keyboard reopen working.
  await page.locator('main h1').click();
  await trigger.focus();
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();

  // Hover-opened, focus elsewhere: Escape still dismisses it.
  await page.locator('main h1').click();
  await trigger.hover();
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();
  // Hover again after a dismissal, then leave: closed, and it says so.
  await page.locator('main h1').hover();
  await trigger.hover();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.locator('main h1').hover();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await trigger.hover();
  await trigger.click();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();
  await trigger.click();
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeVisible();
  await page.locator('main h1').click();

  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.locator('main h1').click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();

  await trigger.focus();
  await page.keyboard.press('Tab');
  await expect(dropdown.locator('.lang-item').first()).toBeFocused();
  await page.locator('main h1').click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeHidden();

  await trigger.click();
  await expect(dropdown.getByRole('menuitem', { name: 'Русский' })).toBeVisible();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.lang-menu')!).opacity === '1');
  const axe = await new AxeBuilder({ page }).include('.site-header .lang').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);

  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/ru/');
  await expect(page.locator('.lang-label')).toBeHidden();
  await expect(page.locator('.lang-badge')).toHaveText('RU');
  await expect(page.locator('.lang-trigger')).toBeVisible();
});

test('the compact language dropdown and menu fit a 320px phone in one header row', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ['/', '/ru/']) {
    await page.goto(path);
    const brand = await page.locator('.site-header .brand').boundingBox();
    const language = await page.locator('.site-header .lang-trigger').boundingBox();
    const menuButton = await page.locator('.mobile-nav summary').boundingBox();
    expect(brand).not.toBeNull();
    expect(language).not.toBeNull();
    expect(menuButton).not.toBeNull();
    expect(brand!.y + brand!.height / 2).toBeCloseTo(language!.y + language!.height / 2, 0);
    expect(language!.y + language!.height / 2).toBeCloseTo(menuButton!.y + menuButton!.height / 2, 0);
    expect(brand!.x + brand!.width).toBeLessThan(language!.x);
    expect(language!.x + language!.width).toBeLessThan(menuButton!.x);
    expect(menuButton!.x + menuButton!.width).toBeLessThanOrEqual(320);
    await page.locator('.lang-trigger').click();
    const popup = await page.locator('.lang-menu').boundingBox();
    expect(popup).not.toBeNull();
    expect(popup!.x).toBeGreaterThanOrEqual(0);
    expect(popup!.x + popup!.width).toBeLessThanOrEqual(320);
  }
});

test('the language control and actions fit across laptop and desktop widths in both locales', async ({ page }) => {
  for (const locale of ['en', 'ru']) {
    for (const width of [1101, 1180, 1280, 1399, 1400, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(locale === 'en' ? '/' : '/ru/');
      await expect(page.locator('.site-header .lang-trigger')).toBeVisible();
      const isWideDesktop = width >= 1400;
      if (isWideDesktop) {
        await expect(page.locator('.site-header .nav')).toBeVisible();
        await expect(page.locator('.header-actions a.header-signin')).toBeVisible();
        await expect(page.locator('.header-actions a.header-cta')).toBeVisible();
        const navFontSize = Number.parseFloat(await page.locator('.site-header .nav').evaluate((nav) => getComputedStyle(nav).fontSize));
        expect(navFontSize).toBeGreaterThanOrEqual(12);
      } else {
        await expect(page.locator('.site-header .nav')).toBeHidden();
        const menuButton = page.locator('.site-header .mobile-nav summary');
        await expect(menuButton).toBeVisible();
        await menuButton.click();
        await expect(page.locator('.mobile-nav nav a').filter({ hasText: locale === 'en' ? 'Sign in' : 'Войти' })).toBeVisible();
        await expect(page.locator('.mobile-nav nav a').filter({ hasText: locale === 'en' ? 'Open app' : 'Открыть приложение' })).toBeVisible();
      }
      const headerParts = isWideDesktop
        ? await page.locator('.site-header .brand, .site-header .nav, .site-header .lang, .site-header .header-actions').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().right))
        : await page.locator('.site-header .brand, .site-header .lang, .site-header .mobile-nav').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().right));
      expect(headerParts.every((right) => right <= width + 1), `${locale} header children fit at ${width}px: ${headerParts.join(', ')}`).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

test('the hero copy stays over the painting only when the whole block fits above the image', async ({ page }) => {
  for (const locale of ['en', 'ru']) {
    for (const width of [721, 768, 900, 1024, 1280]) {
      await page.setViewportSize({ width, height: 768 });
      await page.goto(locale === 'en' ? '/' : '/ru/');
      const positions = await page.evaluate(() => {
        const art = document.querySelector('.platform-hero__art')!.getBoundingClientRect();
        const parts = [...document.querySelectorAll('.platform-hero__copy .platform-kicker, .platform-hero__copy h1, .platform-hero__lede, .platform-hero__actions, .platform-proof')];
        const rects = parts.map((part) => part.getBoundingClientRect());
        return { artTop: art.top, copyTop: Math.min(...rects.map((rect) => rect.top)), copyBottom: Math.max(...rects.map((rect) => rect.bottom)), artBottom: art.bottom };
      });
      if (width < 1024) expect(positions.copyBottom).toBeLessThanOrEqual(positions.artTop);
      else {
        expect(positions.copyTop).toBeGreaterThanOrEqual(positions.artTop);
        expect(positions.copyBottom).toBeLessThanOrEqual(positions.artBottom);
      }
    }
  }
});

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
