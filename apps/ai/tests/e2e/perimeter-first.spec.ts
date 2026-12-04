import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

/**
 * Perimeter first (founder strategy 2026-11-06, Workstream B): the copy-to-agent call to action, the header, the Perimeter
 * page, the two raw Markdown guides, the hero's painting on ultrawide screens and the "Ask in plain words" row.
 */
const SKILLS_GUIDE = 'https://datatug.ai/install-skills.md';
const PERIMETER_GUIDE = 'https://datatug.ai/install-perimeter.md';
const SKILLS_PROMPT = `Set up DataTug using ${SKILLS_GUIDE}\nAsk before changing shell settings or anything outside this setup.`;

test('copy install instructions: copies both lines of the setup prompt and announces success', async ({ browser }) => {
  const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  const box = page.locator('#get-started');
  const btn = box.locator('[data-copy-btn]');
  await expect(btn).toHaveAccessibleName('Copy install instructions');
  await expect(btn.locator('[data-copy-label]')).toHaveText('Copy install instructions');
  await expect(btn).toHaveAttribute('type', 'button');
  expect((await box.locator('[data-copy-text]').innerText()).trim()).toBe(SKILLS_PROMPT);
  await btn.focus();
  await page.keyboard.press('Enter');
  await expect(box.locator('[data-copy-status]')).toHaveText('Copied. Paste it into your AI agent.');
  await expect(box.locator('[data-copy-status]')).toHaveAttribute('aria-live', 'polite');
  await expect(btn.locator('[data-copy-label]')).toHaveText('Copied');
  // the accessible name does not change: only the live region speaks
  await expect(btn).toHaveAccessibleName('Copy install instructions');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(SKILLS_PROMPT);
  // the secondary call to action opens the Perimeter page
  await expect(box.locator('[data-perimeter-cta]')).toHaveText('Set perimeter for your agents');
  await expect(box.locator('[data-perimeter-cta]')).toHaveAttribute('href', '/perimeter/');
  check();
  await ctx.close();
});

test('copy install instructions: where the clipboard is refused, both lines are selected and the live region says how to copy them', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) } }));
  await page.goto('/');
  await page.locator('#get-started [data-copy-btn]').click();
  await expect(page.locator('#get-started [data-copy-status]')).toContainText('Ctrl+C');
  expect(await page.evaluate(() => window.getSelection()?.toString().trim())).toBe(SKILLS_PROMPT);
});

test('without JavaScript there is no dead button: the prompt and the guide link are there to read and copy', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const [path, guide] of [['/', SKILLS_GUIDE], ['/perimeter/', PERIMETER_GUIDE], ['/skills/', SKILLS_GUIDE]] as const) {
    await page.goto(path);
    const box = page.locator('[data-copy-prompt]').first();
    await expect(box.locator('[data-copy-btn]')).toBeHidden();
    await expect(box.locator('[data-copy-text]')).toBeVisible();
    await expect(box.locator('[data-copy-text]')).toContainText(guide);
    await expect(box.locator('[data-guide-link]')).toHaveAttribute('href', new URL(guide).pathname);
  }
  await ctx.close();
});

test('the skills page has the same copy-to-agent call to action', async ({ page }) => {
  await page.goto('/skills/');
  await expect(page.locator('#skills-copy [data-copy-btn]')).toBeVisible();
  expect((await page.locator('#skills-copy [data-copy-text]').innerText()).trim()).toBe(SKILLS_PROMPT);
});

for (const { locale, home, labels } of [
  { locale: 'en', home: '/', labels: ['Perimeter', 'Skills', 'ETL', 'App', 'Pricing', 'Get started'] },
  { locale: 'ru', home: '/ru/', labels: ['Perimeter', 'Навыки', 'ETL', 'Приложение', 'Цены', 'Начать'] },
]) {
  test(`header (${locale}): Perimeter, Skills, ETL, App, Pricing, Get started; no Platform or Docs; docs in the footer`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(home);
    const nav = page.locator('nav.dt-doors');
    await expect(nav.locator('a')).toHaveText(labels);
    await expect(nav.locator('a[data-door="pricing"]')).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
    await expect(nav.locator('a[data-door="app"]')).toHaveAttribute('href', /\/home$/);
    await expect(nav.locator('a[data-door="get-started"]')).toHaveAttribute('href', `${home}#get-started`);
    await expect(nav.locator('a[data-door="get-started"]')).toHaveClass(/dt-doors__cta/);
    await expect(page.locator('.dt-brand').first()).toHaveAttribute('href', home);
    await expect(page.locator('footer a[href="https://datatug.io/docs/"]')).toHaveCount(1);
    await expect(page.locator(`footer a[href="${home}perimeter/"]`)).toHaveCount(1);
    // the Perimeter item opens the Perimeter page, where it is the current page
    await nav.locator('a[data-door="perimeter"]').click();
    await expect(page).toHaveURL(new RegExp(`${home}perimeter/$`));
    await expect(page.locator('nav.dt-doors a[aria-current="page"]')).toHaveText(labels[0]);
  });
}

for (const width of [1250, 1280, 1440]) {
  test(`header at ${width}px: the six items fit on one row before the tools, in Russian too`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/ru/']) {
      await page.goto(path);
      const boxes = await page.locator('nav.dt-doors a').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => ({ y: Math.round(r.y), right: r.right })));
      expect(new Set(boxes.map((b) => b.y)).size, 'one row').toBe(1);
      const tools = (await page.locator('.dt-header__tools').boundingBox())!.x;
      expect(Math.max(...boxes.map((b) => b.right))).toBeLessThanOrEqual(tools);
      expect(await overflowX(page)).toBeLessThanOrEqual(0);
    }
  });
}

for (const path of ['/perimeter/', '/ru/perimeter/']) {
  test(`${path}: three pillars, the labelled illustrative scenario, the honest trust section and the Perimeter install call to action`, async ({ browser }) => {
    const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    const check = failOnConsoleErrors(page);
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('[data-pillar]')).toHaveCount(3);
    await expect(page.locator('[data-pillar="mask"] [data-status="planned"]')).toBeVisible();
    await expect(page.locator('[data-pillar="approve"] [data-status="planned"]')).toBeVisible();
    await expect(page.locator('#perimeter-story [data-status="concept"]').first()).toBeVisible();
    await expect(page.locator('#perimeter-story .pp-step')).toHaveCount(7);
    await expect(page.locator('[data-trust]')).toHaveCount(4);
    await expect(page.locator('[data-docs-link="policies"]')).toHaveAttribute('href', 'https://datatug.io/en/docs/concepts/access-policies');
    await expect(page.locator('[data-pricing-link]')).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
    const box = page.locator('#perimeter-install');
    // the label does not say it copies, so its description does
    await expect(box.locator('[data-copy-btn]')).toHaveAccessibleDescription(/^(Copies instructions for your AI agent\.|Копирует инструкцию для вашего ИИ-агента\.)/);
    const text = (await box.locator('[data-copy-text]').innerText()).trim();
    expect(text).toContain(PERIMETER_GUIDE);
    await box.locator('[data-copy-btn]').click();
    await expect(box.locator('[data-copy-status]')).not.toBeEmpty();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
    check();
    await ctx.close();
  });
}

test('/perimeter/ has no accessibility violations', async ({ page }) => {
  await page.goto('/perimeter/');
  const results = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('the home hero and the three problems have no accessibility violations', async ({ page }) => {
  await page.goto('/');
  for (const sel of ['.hero__inner', '#ai-problems']) {
    const results = await new AxeBuilder({ page }).include(sel).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${sel} ${v.id}: ${v.nodes.length}`)).toEqual([]);
  }
});

test('the three AI problems follow the hero: Perimeter, meaning, investigation, each with its status and a link on', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#ask + section#ai-problems')).toHaveCount(1);
  // then the Perimeter band, and the investigation demo only further down (design review 2026-11-06)
  await expect(page.locator('section#ai-problems + section#perimeter')).toHaveCount(1);
  await expect(page.locator('section#ask section#demo, section#ask .hero__band')).toHaveCount(0);
  const cards = page.locator('#ai-problems [data-problem]');
  expect(await cards.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.problem))).toEqual(['access', 'meaning', 'investigate']);
  await expect(cards.nth(0).locator('[data-feature="perimeter"]')).toBeVisible();
  await expect(cards.nth(1).locator('[data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'planned');
  await expect(cards.nth(2).locator('[data-feature="detective-cases"]')).toHaveAttribute('data-status', 'in-development');
  await expect(cards.nth(0).locator('[data-problem-link]')).toHaveAttribute('href', '/perimeter/');
  for (const id of ['meaning', 'investigate']) await expect(page.locator(`section#${id}`)).toHaveCount(1);
});

for (const guide of ['/install-skills.md', '/install-perimeter.md']) {
  test(`${guide} is raw Markdown with a Markdown content type, not an HTML page`, async ({ request }) => {
    const res = await request.get(guide);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toBe('text/markdown; charset=utf-8');
    const body = await res.text();
    expect(body.startsWith('# ')).toBe(true);
    expect(body).not.toMatch(/<html|<!doctype/i);
    expect(body).toContain('/plugin install datatug@datatug');
    expect(body).toContain(guide === '/install-skills.md' ? 'Ask before shell or other configuration changes' : 'Ask before every change');
  });
}

for (const width of [375, 1440, 1920, 2560]) {
  test(`no horizontal overflow at ${width}px on the home, Perimeter and skills pages`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const path of ['/', '/ru/', '/perimeter/', '/ru/perimeter/', '/skills/']) {
      await page.goto(path);
      expect(await overflowX(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
    await ctx.close();
  });
}

for (const width of [1440, 1920, 2560]) {
  test(`the hero painting stays inside the content container at ${width}px (no drift to the right on wide screens)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 1000 } });
    const page = await ctx.newPage();
    await page.goto('/');
    const inner = (await page.locator('.hero__inner').boundingBox())!;
    const art = (await page.locator('.hero__art-frame').boundingBox())!;
    const vessels = (await page.locator('[data-hero-subject]').boundingBox())!;
    const title = (await page.locator('.hero__title').boundingBox())!;
    // the container is centred, and the painting ends at its right edge
    expect(Math.abs(inner.x - (width - (inner.x + inner.width))), 'container centred').toBeLessThanOrEqual(1);
    expect(art.x + art.width, 'painting ends at the container edge').toBeLessThanOrEqual(inner.x + inner.width + 1);
    expect(vessels.x, 'the vessels start right of the headline').toBeGreaterThanOrEqual(title.x + 200);
    for (const sel of ['.hero__title', '.hero__sub', '#get-started .cp__actions']) {
      const b = (await page.locator(sel).boundingBox())!;
      expect(b.x + b.width <= vessels.x || b.y >= vessels.y + vessels.height || b.y + b.height <= vessels.y, `${sel} covers the vessels`).toBe(true);
    }
    await ctx.close();
  });
}

test('"Ask in plain words" and its film: one row on desktop, stacked on a phone', async ({ browser }) => {
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await desk.newPage();
  await page.goto('/');
  let ask = (await page.locator('#ask .dt-ask__form').boundingBox())!;
  let film = (await page.locator('.hero__film').boundingBox())!;
  expect(film.x, 'film to the right of the composer').toBeGreaterThan(ask.x + ask.width);
  expect(film.y < ask.y + ask.height && ask.y < film.y + film.height, 'same row').toBe(true);
  await desk.close();
  const phone = await browser.newContext({ viewport: { width: 375, height: 812 } });
  page = await phone.newPage();
  await page.goto('/');
  ask = (await page.locator('#ask .dt-ask__form').boundingBox())!;
  film = (await page.locator('.hero__film').boundingBox())!;
  expect(film.y, 'film below the composer').toBeGreaterThanOrEqual(ask.y + ask.height);
  await phone.close();
});

test('/perimeter/ hero: the Perimeter short film beside the headline on desktop, under the call to action on a phone, no sideways scroll', async ({ browser }) => {
  for (const [width, beside] of [[1440, true], [375, false]] as const) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/perimeter/');
    const film = page.locator('[data-perimeter-hero-film]');
    await expect(film.locator('img')).toHaveAttribute('src', '/img/p-perimeter-short-poster-1280.webp');
    await expect(film.locator('a[data-youtube-id]')).toHaveAttribute('data-youtube-id', 'xk2UbbesqXU');
    const title = await page.locator('#perimeter-intro-title').boundingBox();
    const box = await film.boundingBox();
    expect(title && box).toBeTruthy();
    if (beside) expect(box!.x).toBeGreaterThan(title!.x + title!.width / 2);
    else expect(box!.y).toBeGreaterThan(title!.y + title!.height);
    expect(await overflowX(page)).toBe(0);
    await ctx.close();
  }
});

test('/ru/perimeter/ hero: the Russian cut of the short film, with its Russian poster', async ({ page }) => {
  await page.goto('/ru/perimeter/');
  const film = page.locator('[data-perimeter-hero-film]');
  await expect(film.locator('img')).toHaveAttribute('src', '/img/p-perimeter-short-poster-ru-1280.webp');
  await expect(film.locator('a[data-youtube-id]')).toHaveAttribute('data-youtube-id', 'cD6vlmXxbM0');
});

test('/perimeter/: the vision film sits in the scenario section, under its steps', async ({ page }) => {
  await page.goto('/perimeter/');
  const film = page.locator('#perimeter-story [data-perimeter-vision-film]');
  await expect(film).toHaveCount(1);
  await expect(film.locator('img')).toHaveAttribute('src', '/img/p-perimeter-hero-1920.webp');
  await expect(film.locator('a[data-youtube-id]')).toHaveAttribute('data-youtube-id', 'D_9IuvXuvSs');
  const steps = (await page.locator('#perimeter-story .pp-story').boundingBox())!;
  expect((await film.boundingBox())!.y).toBeGreaterThanOrEqual(steps.y + steps.height);
});

/** Every painting of the new sections has a text alternative and actually loads (a decoded, non-zero image). */
async function expectPaintings(page: import('@playwright/test').Page, sel: string, count: number) {
  const imgs = page.locator(`${sel} picture[data-art] img`);
  await expect(imgs).toHaveCount(count);
  for (let i = 0; i < count; i++) {
    const img = imgs.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute('alt', /\S/);
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
  }
}

for (const prefix of ['', '/ru']) {
  test(`${prefix || '/'} and ${prefix}/perimeter/: the pillar, scenario and problem paintings have alt text and load`, async ({ page }) => {
    await page.goto(`${prefix}/perimeter/`);
    await expectPaintings(page, '#perimeter-pillars [data-pillar]', 3);
    await expectPaintings(page, '#perimeter-story', 1);
    await page.goto(`${prefix}/`);
    await expectPaintings(page, '#ai-problems [data-problem]', 3);
  });
}
