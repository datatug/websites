import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, openGrid } from './helpers';

test('theme: light on a first visit even when the OS prefers dark; the toggle switches and the choice persists', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  const toggle = page.locator('[data-theme-toggle]').first();
  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(4, 18, 56)');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.goto('/ru/');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.locator('[data-theme-toggle]').first().click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await ctx.close();
});

test('language: switch to Russian and back; each page declares its language and its alternates', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(/Your data has meaning\./);
  await page.locator('.lang-trigger').first().click();
  await page.locator('.lang-menu a[hreflang="ru"]').first().click();
  await expect(page).toHaveURL(/\/ru\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('h1')).toHaveText(/У ваших данных есть смысл\./);
  for (const l of ['en', 'ru', 'x-default']) await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://datatug.ai/ru/');
  await page.locator('.lang-trigger').first().click();
  await page.locator('.lang-menu a[hreflang="en"]').first().click();
  await expect(page).toHaveURL(/\/$/);
  check();
});

test('status labels agree with the registry everywhere on the page', async ({ page }) => {
  await page.goto('/');
  // every pill that names a feature shows the same status as that feature's entry in the status section
  const ledger = await page.locator('#status [data-status-group]').evaluateAll((groups) =>
    Object.fromEntries(groups.flatMap((g) => [...g.querySelectorAll('li[data-feature]')].map((li) => [(li as HTMLElement).dataset.feature!, (g as HTMLElement).dataset.statusGroup!]))),
  );
  const pills = await page.locator('[data-feature][data-status]').evaluateAll((els) => els.map((e) => [(e as HTMLElement).dataset.feature!, (e as HTMLElement).dataset.status!]));
  expect(pills.length).toBeGreaterThan(25);
  for (const [feature, status] of pills) expect(status, feature).toBe(ledger[feature]);
  expect(ledger['investigation-trace']).toBe('in-development');
  expect(ledger['jev-decisions']).toBe('planned');
  expect(ledger['meaninggraph-integration']).toBe('planned');
});

test.describe('edge (the built site behind Workers Assets, via wrangler dev)', () => {
  test('/en/ redirects permanently to the canonical root', async ({ request }) => {
    const res = await request.get('/en/', { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    expect(new URL(res.headers()['location'], 'http://x').pathname).toBe('/');
  });

  test('a missing page is a 404 in the right language', async ({ page }) => {
    const en = await page.goto('/no-such-page/');
    expect(en?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveText('This page is not here.');
    const ru = await page.goto('/ru/no-such-page/');
    expect(ru?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('h1')).toHaveText('Такой страницы здесь нет.');
    await expect(page.locator('main a').first()).toHaveAttribute('href', '/ru/');
  });

  test('security headers on pages, a long immutable cache on hashed assets, noindex until launch', async ({ page, request }) => {
    const res = await page.goto('/');
    const h = res!.headers();
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(h['strict-transport-security']).toContain('max-age=');
    expect(h['x-robots-tag']).toBe('noindex');
    const asset = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => new URL(e.name).pathname).find((p) => p.startsWith('/_astro/')));
    expect(asset, 'a content-hashed asset').toBeTruthy();
    const a = await request.get(asset!);
    expect(a.headers()['cache-control']).toBe('public, max-age=31536000, immutable');
  });

  test('the page works under its own Content-Security-Policy', async ({ page }) => {
    const violations: string[] = [];
    page.on('console', (m) => /Content Security Policy|Refused to/.test(m.text()) && violations.push(m.text()));
    await page.goto('/');
    await openGrid(page);
    await page.locator('#start').scrollIntoViewIfNeeded();
    expect(violations).toEqual([]);
  });

  test('prototypes are not part of a production build', async ({ request }) => {
    for (const p of ['/directions/h2/', '/img/hero-dawn-1920.webp']) expect((await request.get(p)).status(), p).toBe(404);
    for (const p of ['/sitemap-index.xml', '/robots.txt', '/favicon.svg', '/og/en.png', '/og/ru.png', '/img/p-hero-dawn-1920.avif']) expect((await request.get(p)).status(), p).toBe(200);
  });
});

test('the persistent bar appears after the hero, can be dismissed and stays dismissed', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('[data-bar]');
  await expect(bar).toHaveAttribute('data-visible', 'false');
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 3));
  await expect(bar).toHaveAttribute('data-visible', 'true');
  await bar.locator('[data-bar-dismiss]').click();
  await expect(bar).toBeHidden();
  await page.reload();
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 3));
  await expect(bar).toBeHidden();
});

for (const theme of ['light', 'dark'] as const) {
  for (const path of ['/', '/ru/']) {
    for (const width of [1280, 390]) {
      test(`axe: no serious or critical violations (${path}, ${theme}, ${width}px)`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(path);
        await openGrid(page);
        await page.locator('[data-trace-all]').click();
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        await ctx.close();
      });
    }
  }
}
