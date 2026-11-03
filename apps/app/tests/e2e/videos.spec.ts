import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

/** The films of each language, by YouTube id: the English ones, and the Russian ones (Unlisted, 2026-10-29). */
const FILMS = {
  en: { intro: 'tjOzdzB_PGA', overview: 'mBKmMAXO3z8', explainer: '_mla67RoPWY', perimeter: 'OEqX2CdP6CQ', meaningGraph: 'FQKSkWI0qDM' },
  ru: { intro: 'vZ269hlOMBs', overview: 'GwjmcaiwXLY', explainer: 'fIPbE_RpZeI', meaningGraph: 'qMVx6FR20GA' },
} as const;

/** The overlay player loads YouTube; the tests look at its address only, so nothing leaves for the network. */
async function blockYouTube(page: Page) {
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com/, (route) => route.abort());
}

test.describe('the Russian films on the Russian pages (founder 2026-10-29)', () => {
  test('/ru/: the hero, the explore section and the MeaningGraph section play the Russian films', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await blockYouTube(page);
    await page.goto('/ru/');
    const thumbs = page.locator('[data-video-thumb] .video-thumb');
    await expect(thumbs).toHaveCount(3);
    await expect(thumbs.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId))).resolves.toEqual([FILMS.ru.intro, FILMS.ru.explainer, FILMS.ru.meaningGraph]);
    // the hero's thumb carries the Russian poster and no «(англ.)»; its "all videos" link opens the Russian videos page, with no English mark
    const hero = page.locator('.intro-thumb');
    await expect(hero.locator('img')).toHaveAttribute('src', /intro-video-poster-ru-1280\.webp/);
    await expect(hero).not.toContainText('(англ.)');
    const all = page.locator('.intro-all');
    await expect(all).toHaveAttribute('href', '/ru/videos/');
    await expect(all.locator('.en-only')).toHaveCount(0);
    // a click opens the overlay player on the Russian film, from the privacy-enhanced domain
    await hero.click();
    await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`youtube-nocookie\\.com/embed/${FILMS.ru.intro}\\b`));
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    check();
  });

  test('/en/ keeps the English films', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('[data-video-thumb] .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId))).resolves.toEqual([FILMS.en.intro, FILMS.en.explainer, FILMS.en.meaningGraph]);
    await expect(page.locator('.intro-all')).toHaveAttribute('href', '/en/videos/');
  });

  test('/ru/videos/: four Russian films, each playable, no English prose, and the switcher leads to /en/videos/', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await blockYouTube(page);
    await page.goto('/ru/videos/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('h1')).toHaveText('Видео о DataTug');
    const ids = await page.locator('.video-card .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId));
    expect(ids).toEqual([FILMS.ru.intro, FILMS.ru.overview, FILMS.ru.explainer, FILMS.ru.meaningGraph]);
    await expect(page.locator('.video-card h2, .video-card h3')).toHaveCount(4);
    await expect(page.locator('.video-links a[href^="https://youtu.be/"]')).toHaveCount(4);
    await expect(page.locator('.video-group')).toHaveText('От MeaningGraph.I/O');
    // the overview card's extra link goes to the training case in the public demo
    await expect(page.getByRole('link', { name: /Решить кейс в публичном демо/ })).toHaveAttribute('href', /walkthrough\/phantom-orders$/);
    // each card opens its own film in the overlay
    for (const id of ids) {
      await page.locator(`.video-thumb[data-youtube-id="${id}"]`).click();
      await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`/embed/${id}\\b`));
      await page.keyboard.press('Escape');
    }
    // no English video label on the Russian page
    await expect(page.locator('main')).not.toContainText('Watch on YouTube');
    // the hreflang cluster, and the switcher's other version
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://datatug.app/en/videos/');
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', 'https://datatug.app/en/videos/');
    await expect(page.locator('header a[href="/en/videos/"]').first()).toBeAttached();
    check();
  });

  test('/en/videos/: the English films, with the Perimeter vision film (English only) before the MeaningGraph one', async ({ page }) => {
    await page.goto('/en/videos/');
    await expect(page.locator('h1')).toHaveText('DataTug videos');
    const ids = await page.locator('.video-card .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId));
    expect(ids).toEqual([FILMS.en.intro, FILMS.en.overview, FILMS.en.explainer, FILMS.en.perimeter, FILMS.en.meaningGraph]);
    await expect(page.locator('link[rel="alternate"][hreflang="ru"]')).toHaveAttribute('href', 'https://datatug.app/ru/videos/');
  });

  for (const [name, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]] as const) {
    test(`/ru/ and /ru/videos/ fit at ${name} width (${width}px), with nothing wider than the page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const url of ['/ru/', '/ru/videos/']) {
        await page.goto(url);
        await page.locator('.video-thumb img').first().scrollIntoViewIfNeeded();
        expect(await overflowX(page), `${url} at ${width}px: horizontal overflow`).toBeLessThanOrEqual(0);
      }
    });
  }

  test('/ru/videos/ has no accessibility violations', async ({ page }) => {
    await page.goto('/ru/videos/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});
