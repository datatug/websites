import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { WIDE_FONT, expectNoClipping, failOnConsoleErrors, scrollThrough } from './helpers';

const SECTION = '/en/under-the-hood/';
const ARTICLE = `${SECTION}ovdb-session-storage/`;
const TOOLS = `${SECTION}tools-we-built/`;
const DEMO = `${SECTION}how-the-demo-works/`;

test('the home page introduces the article and marks its English destination in Russian', async ({ page }) => {
  await page.goto('/#under-the-hood');
  const featured = page.locator('.under-hood-home');
  await expect(page).toHaveURL('/#under-the-hood');
  await expect(featured.getByRole('heading', { name: 'Under the hood' })).toBeVisible();
  await expect(featured.locator('article')).toHaveCount(2);
  await expect(featured.locator('article img')).toHaveCount(2);
  await expect(featured.locator(`h3 a[href="${TOOLS}"]`)).toBeVisible();
  const sectionTop = (await featured.boundingBox())!.y;
  const headerBottom = await page.locator('.site-header').evaluate((header) => header.getBoundingClientRect().bottom);
  expect(sectionTop, 'the homepage fragment leaves the section heading below the sticky header').toBeGreaterThanOrEqual(headerBottom);
  await expect(featured.locator(`a[href="${ARTICLE}"]`).first()).toHaveAttribute('href', ARTICLE);
  await expect(featured.locator(`a[href="${SECTION}"]`).first()).toHaveAttribute('href', SECTION);
  await featured.locator(`.under-hood-home__read[href="${TOOLS}"]`).click();
  await expect(page).toHaveURL(TOOLS);
  await page.goBack();
  await featured.locator(`.under-hood-home__read[href="${ARTICLE}"]`).click();
  await expect(page).toHaveURL(ARTICLE);

  await page.goto('/ru/');
  const russian = page.locator('.under-hood-home');
  const articleLink = russian.locator(`a[href="${ARTICLE}"]`).first();
  await expect(articleLink).toHaveAttribute('hreflang', 'en');
  await expect(articleLink).toHaveAccessibleName(/страница на английском/);
  await expect(russian.locator(`h3 a[href="${TOOLS}"]`)).toHaveAttribute('hreflang', 'en');
  await expect(russian.locator(`h3 a[href="${TOOLS}"]`)).toHaveAccessibleName(/страница на английском/);
});

test('illustrated homepage cards fit desktop and mobile and remain accessible', async ({ page }) => {
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#under-the-hood');
    const cards = page.locator('.under-hood-home__card');
    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate((img: HTMLImageElement) => img.decode());
      const box = (await card.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    const first = (await cards.nth(0).boundingBox())!;
    const second = (await cards.nth(1).boundingBox())!;
    if (width > 760) expect(second.x).toBeGreaterThan(first.x);
    else expect(second.y).toBeGreaterThan(first.y);
  }
  const results = await new AxeBuilder({ page }).include('.under-hood-home').analyze();
  expect(results.violations).toEqual([]);
});

test('read from the home page, open the article, refresh, and return to the section', async ({ page, request }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/en/');
  await page.locator(`.site-footer a[href="${SECTION}"]`).click();
  await expect(page).toHaveURL(SECTION);
  await expect(page.locator('h1')).toHaveText('The choices behind the product.');
  await page.getByRole('link', { name: 'Read the article', exact: false }).click();
  await expect(page).toHaveURL(ARTICLE);
  await page.reload();
  await expect(page).toHaveTitle('Why DataTug uses OVDB for working context — DataTug');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${ARTICLE}`);
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
  await expect(page.getByRole('complementary', { name: 'Availability' })).toContainText('under development');
  await expect(page.locator('.hood-diagram')).toContainText('no automatic sync');
  for (const href of await page.locator('article a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    expect(await response.text(), href).not.toContain('sneat-datatug-root');
  }
  await page.getByRole('link', { name: 'All Under the hood articles' }).click();
  await expect(page).toHaveURL(SECTION);
  check();
});

test('the developer story is reachable, refreshable, and links to open sources', async ({ page }) => {
  await page.goto(SECTION);
  await page.getByRole('link', { name: 'The tools we built to build DataTug' }).click();
  await expect(page).toHaveURL(TOOLS);
  await page.reload();
  await expect(page.locator('h1')).toHaveText('The tools we built to build DataTug.');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${TOOLS}`);
  await expect(page.getByRole('link', { name: 'Open specification' })).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'WB source' })).toHaveAttribute('href', 'https://github.com/sneat-dev/wb');
  await page.getByRole('link', { name: 'All Under the hood articles' }).click();
  await expect(page).toHaveURL(SECTION);
});

test('the demo article embeds its own video and shows the screens it describes', async ({ page, request }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(SECTION);
  await page.getByRole('link', { name: 'How the DataTug demo works' }).click();
  await expect(page).toHaveURL(DEMO);
  await page.reload();
  await expect(page).toHaveTitle('How the DataTug demo works — DataTug');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${DEMO}`);
  const video = page.locator('figure.hood-video video');
  await expect(video).toHaveAttribute('poster', '/static/video/datatug-demo-tour-poster.webp');
  for (const src of ['/static/video/datatug-demo-tour-720p.mp4', '/static/video/datatug-demo-tour.en.vtt', '/static/video/datatug-demo-tour-poster.webp']) {
    const response = await request.get(src);
    expect(response.status(), src).toBe(200);
  }
  await expect(video.locator('source')).toHaveAttribute('type', 'video/mp4');
  await expect(video.locator('track[kind="captions"]')).toHaveAttribute('srclang', 'en');
  const shots = page.locator('article figure.hood-art img');
  await expect(shots).toHaveCount(10);
  for (const img of await shots.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
  await page.getByRole('link', { name: 'All Under the hood articles' }).click();
  await expect(page).toHaveURL(SECTION);
  check();
});

for (const path of [SECTION, ARTICLE, TOOLS, DEMO]) {
  test(`${path}: readable at narrow widths and with a wider font`, async ({ page }) => {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      if (width < 400) await page.addStyleTag({ content: WIDE_FONT });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      await expectNoClipping(page, `${path} at ${width}px`);
    }
  });

  test(`${path}: accessible headings, links, and architecture diagram`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('the Russian home page labels the English destination', async ({ page }) => {
  await page.goto('/ru/');
  const link = page.locator(`.site-footer a[href="${SECTION}"]`);
  await expect(link).toHaveAttribute('hreflang', 'en');
  await expect(link).toHaveAccessibleName('Под капотом (страница на английском)');
  await link.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.site-header .lang-menu a[href="/ru/"]')).toHaveCount(1);
});
