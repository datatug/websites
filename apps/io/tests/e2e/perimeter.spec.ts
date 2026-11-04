import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { failOnConsoleErrors } from './helpers';

/**
 * The Perimeter section (the kit's PerimeterSection; founder 2026-11-04: "Perimeter is a key and killer feature of DataTug. It should be
 * on homepages of all DataTug websites (.app, .ai, .io) as a dedicated section"): the vision film right after the section before it,
 * nothing loaded from YouTube before the click, and the privacy-enhanced player after it. The player's requests are aborted here, so
 * nothing leaves for the network; the test looks at the addresses only.
 */
const FILM = 'yFHTLnss21w';
/** The AI-agents film, next to it (founder 2026-11-04). */
const AGENTS = 'tBG6JXYezoE';
const BEFORE = 'interfaces';
const YOUTUBE = /youtube(-nocookie)?\.com|ytimg\.com|googlevideo\.com/;

for (const url of ['/', '/ru/', '/ja/']) {
  test(`${url}: the Perimeter film after #${BEFORE}, nothing from YouTube before the click, the youtube-nocookie.com player after it`, async ({ page }) => {
    const check = failOnConsoleErrors(page);
    const youtube: string[] = [];
    page.on('request', (request) => { if (YOUTUBE.test(request.url())) youtube.push(request.url()); });
    await page.route(YOUTUBE, (route) => route.abort());
    await page.goto(url);
    await expect(page.locator(`section#${BEFORE} + section#perimeter`)).toHaveCount(1);
    const section = page.locator('section#perimeter');
    const thumb = section.locator('[data-film="vision"] .video-thumb');
    await expect(section.locator('[data-film="agents"] .video-thumb')).toHaveAttribute('data-youtube-id', AGENTS);
    await expect(thumb).toHaveAttribute('data-youtube-id', FILM);
    await expect(thumb).toHaveAttribute('href', `https://youtu.be/${FILM}`);
    await expect(section.locator('[data-feature="perimeter"]')).toHaveAttribute('data-status', 'in-development');
    await expect(section.locator('.dt-perimeter__videos')).toHaveAttribute('href', 'https://datatug.app/en/videos/');
    await thumb.scrollIntoViewIfNeeded();
    await expect(section.locator('[data-film="vision"] .video-thumb img')).toHaveJSProperty('complete', true);
    expect(youtube, 'nothing from YouTube before the click').toEqual([]);
    await thumb.click();
    await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${FILM}\\b`));
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    check();
  });
}

test('the Perimeter section has no accessibility violations and fits a 375px phone with its side gutter', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const section = page.locator('section#perimeter');
  await section.scrollIntoViewIfNeeded();
  for (const film of ['vision', 'agents']) {
    const box = await section.locator(`[data-film="${film}"] .video-thumb`).boundingBox();
    expect(box, film).not.toBeNull();
    expect(box!.x, `${film}: the left gutter`).toBeGreaterThanOrEqual(15);
    expect(box!.x + box!.width, `${film}: the right gutter`).toBeLessThanOrEqual(375 - 15);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 'no sideways scroll').toBeLessThanOrEqual(0);
  const results = await new AxeBuilder({ page }).include('section#perimeter').analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
