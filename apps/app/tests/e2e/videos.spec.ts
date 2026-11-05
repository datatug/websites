import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

/** The films of each language, by YouTube id: the English ones, and the Russian ones (Unlisted, 2026-10-29). */
const FILMS = {
  en: { in30: 'Dkq1uoMZa5E', intro: 'tjOzdzB_PGA', overview: 'mBKmMAXO3z8', explainer: '_mla67RoPWY', short: 'ZJP1K90OXNU', perimeter: 'N_fNJ_aqU5k', agents: 'zzQGBU-f_54', everyStack: 'v4j5kItqBLQ', meaningGraph: 'FQKSkWI0qDM', pricing: 'dBDtiRy7xWU' },
  ru: { intro: 'vZ269hlOMBs', overview: 'GwjmcaiwXLY', explainer: 'fIPbE_RpZeI', short: 'EnOi5RYyDuM', meaningGraph: 'qMVx6FR20GA', pricing: 'qDCWGd8x07Q' },
} as const;

/** The overlay player loads YouTube; the tests look at its address only, so nothing leaves for the network. */
async function blockYouTube(page: Page) {
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com/, (route) => route.abort());
}

test.describe('the Russian films on the Russian pages (founder 2026-10-29)', () => {
  test('/ru/: the hero, the explore section and the MeaningGraph section play the Russian films; the Perimeter section the Russian short film and the two English Perimeter films; the data-sources section the English "every stack" film', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await blockYouTube(page);
    await page.goto('/ru/');
    const thumbs = page.locator('[data-video-thumb] .video-thumb');
    await expect(thumbs).toHaveCount(7);
    await expect(thumbs.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId))).resolves.toEqual([FILMS.ru.intro, FILMS.ru.short, FILMS.en.perimeter, FILMS.en.agents, FILMS.en.everyStack, FILMS.ru.explainer, FILMS.ru.meaningGraph]);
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

  test('/en/ keeps the English films, with the introduction in the hero', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('[data-video-thumb] .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId))).resolves.toEqual([FILMS.en.intro, FILMS.en.short, FILMS.en.perimeter, FILMS.en.agents, FILMS.en.everyStack, FILMS.en.explainer, FILMS.en.meaningGraph]);
    await expect(page.locator('.intro-all')).toHaveAttribute('href', '/en/videos/');
  });

  test('/ru/videos/: six Russian films, each playable, no English prose, and the switcher leads to /en/videos/', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await blockYouTube(page);
    await page.goto('/ru/videos/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('h1')).toHaveText('Видео о DataTug');
    const ids = await page.locator('.video-card .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId));
    expect(ids).toEqual([FILMS.ru.intro, FILMS.ru.overview, FILMS.ru.explainer, FILMS.ru.pricing, FILMS.ru.short, FILMS.ru.meaningGraph]);
    await expect(page.locator('.video-card h2, .video-card h3')).toHaveCount(6);
    await expect(page.locator('.video-links a[href^="https://youtu.be/"]')).toHaveCount(6);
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

  test('/en/videos/: the English films, "DataTug in 30" first, then the pricing film and the 1-minute introduction, with the three Perimeter films before the MeaningGraph one', async ({ page }) => {
    await page.goto('/en/videos/');
    await expect(page.locator('h1')).toHaveText('DataTug videos');
    const ids = await page.locator('.video-card .video-thumb').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.youtubeId));
    expect(ids).toEqual([FILMS.en.in30, FILMS.en.pricing, FILMS.en.intro, FILMS.en.overview, FILMS.en.explainer, FILMS.en.short, FILMS.en.perimeter, FILMS.en.agents, FILMS.en.everyStack, FILMS.en.meaningGraph]);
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

test.describe('"DataTug in 30" as the shorter version above the hero (founder 2026-11-05: "Do not change hero video on DataTug.app yet. Add new video as a shorter version")', () => {
  for (const url of ['/', '/de/']) {
    test(`${url}: the hero keeps the introduction; the "Short on time?" link opens the 30-second film from youtube-nocookie.com`, async ({ page }) => {
      const check = failOnConsoleErrors(page);
      await blockYouTube(page);
      await page.goto(url);
      await expect(page.locator('.intro-thumb')).toHaveAttribute('data-youtube-id', FILMS.en.intro);
      const short = page.locator('.intro-short');
      await expect(short).toHaveAttribute('data-youtube-id', FILMS.en.in30);
      await expect(short).toHaveAttribute('href', `https://youtu.be/${FILMS.en.in30}`);
      await expect(short.locator('.en-only')).toHaveCount(url === '/' ? 0 : 1);
      // an English film on another language's page says so (hreflang), as the page's other links to English do
      if (url === '/') await expect(short).not.toHaveAttribute('hreflang');
      else await expect(short).toHaveAttribute('hreflang', 'en');
      await short.click();
      await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${FILMS.en.in30}\\b`));
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      check();
    });
  }

  test('/ru/: no short film until its Russian cut exists', async ({ page }) => {
    await page.goto('/ru/');
    await expect(page.locator('.intro-short')).toHaveCount(0);
    await expect(page.locator('.intro-all')).toBeVisible();
  });

  for (const [name, width, height] of [['desktop', 1440, 900], ['narrowest two-column', 881, 900], ['phone', 390, 844]] as const) {
    test(`/ and /de/: the short film's link sits just above the hero thumb, inside its column, at ${name} width (${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const url of ['/', '/de/']) {
        await page.goto(url);
        const thumb = (await page.locator('.intro-thumb').boundingBox())!;
        const short = (await page.locator('.intro-short-row').boundingBox())!;
        expect(short.y + short.height, `${url}: above the thumb`).toBeLessThanOrEqual(thumb.y);
        expect(thumb.y - (short.y + short.height), `${url}: right above it`).toBeLessThanOrEqual(12);
        expect(short.x + short.width, `${url}: inside the thumb's column`).toBeLessThanOrEqual(thumb.x + thumb.width + 3);
        // the English page only: /de/ already scrolls sideways at these widths for reasons outside the hero (its header at 390px, an
        // EnOnly mark at 881px), as datatug.app did before this link
        if (url === '/') expect(await overflowX(page), `${url}: horizontal overflow`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test.describe('the Perimeter section on the home page (founder 2026-11-04: "a key and killer feature")', () => {
  for (const url of ['/', '/ru/', '/de/']) {
    test(`${url}: the three Perimeter films (the short film first) right after the platform strip, nothing from YouTube before the click, the player from youtube-nocookie.com after it`, async ({ page }) => {
      const check = failOnConsoleErrors(page);
      const youtube: string[] = [];
      page.on('request', (request) => { if (/youtube(-nocookie)?\.com|ytimg\.com|googlevideo\.com/.test(request.url())) youtube.push(request.url()); });
      await blockYouTube(page);
      await page.goto(url);
      const section = page.locator('section#perimeter');
      await expect(section).toBeVisible();
      // the dedicated section follows the platform strip
      await expect(page.locator('section#platform + section#perimeter')).toHaveCount(1);
      // the short film first, in the page's language (Russian on /ru/)
      const shortId = url === '/ru/' ? FILMS.ru.short : FILMS.en.short;
      await expect(section.locator('[data-film]')).toHaveCount(3);
      await expect(section.locator('[data-film]').first()).toHaveAttribute('data-film', 'short');
      await expect(section.locator('[data-film="short"] .video-thumb')).toHaveAttribute('data-youtube-id', shortId);
      const thumb = section.locator('[data-film="vision"] .video-thumb');
      await expect(section.locator('[data-film="agents"] .video-thumb')).toHaveAttribute('data-youtube-id', FILMS.en.agents);
      await expect(thumb).toHaveAttribute('data-youtube-id', FILMS.en.perimeter);
      await expect(thumb).toHaveAttribute('href', `https://youtu.be/${FILMS.en.perimeter}`);
      await expect(section.locator('[data-feature="perimeter"]')).toHaveAttribute('data-status', 'in-development');
      await expect(section.locator('.dt-perimeter__videos')).toHaveAttribute('href', '/en/videos/');
      await thumb.scrollIntoViewIfNeeded();
      await expect(section.locator('[data-film="vision"] .video-thumb img')).toHaveJSProperty('complete', true);
      expect(youtube, 'nothing from YouTube before the click').toEqual([]);
      await thumb.click();
      await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${FILMS.en.perimeter}\\b`));
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      // the short film plays its own film
      await section.locator('[data-film="short"] .video-thumb').click();
      await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${shortId}\\b`));
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      // the AI-agents film plays its own film
      await section.locator('[data-film="agents"] .video-thumb').click();
      await expect(page.locator('dialog[open] iframe')).toHaveAttribute('src', new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${FILMS.en.agents}\\b`));
      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      check();
    });
  }

  // three films: in one row on a wide screen, one above the other on a phone, never wider than the page
  for (const [name, width, height, sideBySide] of [['desktop', 1440, 900, true], ['phone', 390, 844, false]] as const) {
    test(`/: the three Perimeter films ${sideBySide ? 'side by side' : 'stacked'} at ${name} width (${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const section = page.locator('section#perimeter');
      await section.scrollIntoViewIfNeeded();
      const vision = await section.locator('[data-film="vision"] .video-thumb').boundingBox();
      const agents = await section.locator('[data-film="agents"] .video-thumb').boundingBox();
      const short = await section.locator('[data-film="short"] .video-thumb').boundingBox();
      expect(vision && agents && short, 'the three films').toBeTruthy();
      if (sideBySide) {
        expect(Math.abs(short!.y - vision!.y), 'the short film in the same row').toBeLessThan(2);
        expect(vision!.x, 'the vision film right of the short film').toBeGreaterThan(short!.x + short!.width);
      } else expect(vision!.y, 'the vision film below the short film').toBeGreaterThan(short!.y + short!.height);
      if (sideBySide) {
        expect(Math.abs(vision!.y - agents!.y), 'the same row').toBeLessThan(2);
        expect(agents!.x, 'the AI-agents film to the right').toBeGreaterThan(vision!.x + vision!.width);
      } else {
        expect(agents!.y, 'the AI-agents film below').toBeGreaterThan(vision!.y + vision!.height);
        expect(agents!.x + agents!.width, 'inside the page').toBeLessThanOrEqual(width);
      }
      expect(await overflowX(page), 'horizontal overflow').toBeLessThanOrEqual(0);
    });
  }
});
