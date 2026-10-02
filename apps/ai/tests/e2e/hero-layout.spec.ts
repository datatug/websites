import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, intersects, overflowX } from './helpers';

const box = async (page: import('@playwright/test').Page, sel: string) => (await page.locator(sel).boundingBox())!;

for (const path of ['/', '/ru/']) {
  for (const width of [900, 1024, 1100, 1280, 1440, 1600, 1920]) {
    test(`nothing covers the ship or the tug at ${width}px (${path})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(path);
      const vessels = await box(page, '[data-hero-subject]');
      const phrase = await box(page, '.hero__note-text');
      const arrow = await box(page, '.hero__note-arrow');
      const lede = await box(page, '.hero__lede');
      const ask = await box(page, '#ask .dt-ask__form');
      for (const [name, b] of [['phrase', phrase], ['arrow', arrow]] as const) {
        expect(intersects(b, vessels), `the note's ${name} covers the vessels`).toBe(false);
        expect(intersects(b, lede), `the note's ${name} collides with the lede`).toBe(false);
      }
      expect(intersects(ask, vessels), 'the composer covers the vessels').toBe(false);
      expect(intersects(lede, vessels), 'the lede covers the vessels').toBe(false);
      // the arrow is pinned: its tip (bottom-left of its box) lands on the composer's top edge, above the label
      // (the scenario tabs occupy the top right of the box, so the tip must stay clear of them)
      expect(Math.abs(arrow.y + arrow.height - ask.y), 'arrow tip meets the top edge').toBeLessThanOrEqual(6);
      const tip = arrow.x - ask.x;
      expect(tip, 'arrow tip is inside the box, past the corner').toBeGreaterThan(60);
      expect(tip, 'arrow tip is above the label').toBeLessThan(140);
      const tabs = await box(page, '#ask [data-ask-tabs]');
      const tabsOnTopLine = tabs.y - ask.y < 8;
      if (tabsOnTopLine) expect(arrow.x + 6, 'the arrow points into the tabs').toBeLessThan(tabs.x);
      expect(intersects(arrow, tabs), 'the arrow collides with the tab row').toBe(false);
      // the phrase sits above the arrow, centred on the arrow's tail
      expect(phrase.y + phrase.height).toBeLessThanOrEqual(arrow.y + 10);
      const tail = arrow.x + arrow.width - 4;
      expect(tail).toBeGreaterThan(phrase.x);
      expect(tail).toBeLessThan(phrase.x + phrase.width + 2);
      expect(Math.abs(phrase.x + phrase.width / 2 - tail), 'arrow leaves from the middle of the phrase').toBeLessThanOrEqual(14);
      expect(phrase.x, 'the phrase stays on screen').toBeGreaterThanOrEqual(0);
      await ctx.close();
    });
  }

  test(`phones: the note is dropped and the painting has its own band above the composer (${path})`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(path);
    await expect(page.locator('.hero__note')).toBeHidden();
    const scene = await box(page, '.hero__scene');
    const ask = await box(page, '#ask .dt-ask__form');
    expect(scene.y + scene.height).toBeLessThanOrEqual(ask.y + 1);
    await ctx.close();
  });

  for (const width of [390, 768, 1280, 1600]) {
    test(`no horizontal overflow and no clipped question at ${width}px (${path})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto(path);
      expect(await overflowX(page)).toBeLessThanOrEqual(0);
      const clipped = await page.locator('#ask [data-ask-input]').evaluate((t: HTMLTextAreaElement) => t.scrollHeight - t.clientHeight);
      expect(clipped, 'the question must wrap, never be cut off').toBeLessThanOrEqual(1);
      check();
      await ctx.close();
    });
  }
}

test('desktop: three views of one answer, none covering another card\'s text, each inviting a next step', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const cards = page.locator('[data-views] [data-view]');
  await expect(cards).toHaveCount(3);
  // reduced motion is the calm end state: flat cards, so their boxes can be compared exactly
  await expect(page.locator('[data-views-track]')).toHaveCSS('transform', 'none');
  const text = async (v: string) => (await page.locator(`[data-view="${v}"] :is(table, .view__steps, .view__bars, .view__insight, .view__next)`).evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })));
  for (const [a, b] of [['grid', 'trace'], ['grid', 'chart'], ['trace', 'chart']] as const) {
    const cardB = (await page.locator(`[data-view="${b}"]`).boundingBox())!;
    const cardA = (await page.locator(`[data-view="${a}"]`).boundingBox())!;
    for (const t of await text(a)) expect(intersects(t, cardB), `${b} covers text of ${a}`).toBe(false);
    for (const t of await text(b)) expect(intersects(t, cardA), `${a} covers text of ${b}`).toBe(false);
  }
  await expect(page.locator('[data-view="grid"] .view__next')).toHaveAttribute('href', '#result');
  await expect(page.locator('[data-view="trace"] .view__next')).toHaveAttribute('href', '#trace');
  await expect(page.locator('[data-view="chart"] .view__next')).toHaveAttribute('href', '#result-follow');
  await expect(page.locator('#result-follow')).toHaveCount(1);
  await expect(page.locator('.views__dots')).toBeHidden();
  await ctx.close();
});

test('desktop: focusing a card brings it forward', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator('[data-views]').scrollIntoViewIfNeeded();
  await page.locator('[data-view="grid"] .view__next').focus();
  await expect(page.locator('[data-view="grid"]')).toHaveCSS('z-index', '3');
  await ctx.close();
});

for (const path of ['/', '/ru/']) {
  test(`phones: the chain leads into a swipeable carousel, chart first (${path})`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto(path);
    // the chain: five stops, the Meaning stop carries its status, the last stop is the answer
    const stops = page.locator('.flow__node');
    await expect(stops).toHaveCount(5);
    await expect(stops.nth(1).locator('[data-status="planned"]')).toBeVisible();
    await expect(page.locator('.flow__node--answer')).toBeVisible();
    const track = page.locator('[data-views-track]');
    await expect(track).toHaveCSS('scroll-snap-type', /x mandatory/);
    await expect(track).toHaveAttribute('aria-roledescription', 'carousel');
    const cards = track.locator('[data-view]');
    expect(await cards.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.view))).toEqual(['chart', 'grid', 'trace']);
    for (const c of await cards.all()) {
      await expect(c).toHaveAttribute('role', 'group');
      expect((await c.getAttribute('aria-label'))?.length).toBeGreaterThan(2);
    }
    // first card in view, the next one peeking
    const vw = 390;
    const first = (await cards.nth(0).boundingBox())!;
    const second = (await cards.nth(1).boundingBox())!;
    expect(first.x).toBeGreaterThanOrEqual(0);
    expect(first.x + first.width).toBeLessThanOrEqual(vw);
    expect(second.x, 'the next card must peek into view').toBeLessThan(vw - 12);
    // dots are real buttons with names; the second brings the grid into view
    const dots = page.locator('[data-views-dot]');
    await expect(dots).toHaveCount(3);
    await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
    expect((await dots.nth(1).getAttribute('aria-label'))?.length).toBeGreaterThan(4);
    const dotBox = (await dots.nth(1).boundingBox())!;
    expect(Math.min(dotBox.width, dotBox.height)).toBeGreaterThanOrEqual(24);
    await dots.nth(1).click();
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
    await expect.poll(async () => (await cards.nth(1).boundingBox())!.x).toBeLessThan(40);
    // arrow keys move between cards when the carousel has focus
    await track.focus();
    await page.keyboard.press('ArrowRight');
    await expect(dots.nth(2)).toHaveAttribute('aria-current', 'true');
    await page.keyboard.press('ArrowLeft');
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await ctx.close();
  });
}

test('the carousel works without JavaScript: all three cards are there to scroll to, and no dead dots', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('[data-views-track] [data-view]')).toHaveCount(3);
  await expect(page.locator('.views__dots')).toBeHidden();
  await expect(page.locator('.views__hint')).toBeVisible();
  const scrollable = await page.locator('[data-views-track]').evaluate((t) => t.scrollWidth > t.clientWidth + 100);
  expect(scrollable).toBe(true);
  await ctx.close();
});

test('tablet portrait (768px) uses the chain and the carousel, with two cards in view', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('.flow__node--answer')).toBeVisible();
  await expect(page.locator('.views__dots')).toBeVisible();
  const second = (await page.locator('[data-view="grid"]').boundingBox())!;
  expect(second.x).toBeLessThan(768 - 200);
  await ctx.close();
});
