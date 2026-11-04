import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { INDEXABLE } from './helpers';

// What the Worker serves, the way production serves it (`wrangler dev`: Workers Assets with dist/_headers and the 404 pages).

test('/ and /en/ are one English home page; /ru/ is the Russian one', async ({ request }) => {
  const [root, en, ru] = await Promise.all(['/', '/en/', '/ru/'].map((p) => request.get(p)));
  for (const r of [root, en, ru]) {
    expect(r.status()).toBe(200);
    expect(r.headers()['content-type']).toContain('text/html');
  }
  expect(await root.text()).toBe(await en.text());
  expect(await ru.text()).toContain('<html lang="ru"');
});

test('/en and /ru redirect to /en/ and /ru/', async ({ request }) => {
  for (const p of ['en', 'ru']) {
    const r = await request.get(`/${p}`, { maxRedirects: 0 });
    expect(r.status()).toBeGreaterThanOrEqual(300);
    expect(r.status()).toBeLessThan(400);
    expect(new URL(r.headers()['location'], 'http://x').pathname).toBe(`/${p}/`);
  }
});

test('indexing: the headers and the meta tag say noindex until a build says otherwise, and robots.txt lets crawlers read it', async ({ request, page }) => {
  for (const p of ['/en/', '/ru/', '/', '/static/datatug-logo.png', '/robots.txt', '/en/no-such-page/']) {
    const robots = (await request.get(p)).headers()['x-robots-tag'] ?? '';
    expect(/noindex/.test(robots), `${p}: X-Robots-Tag "${robots}"`).toBe(!INDEXABLE);
  }
  await page.goto('/en/');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(INDEXABLE ? 0 : 1);
  const robotsTxt = await (await request.get('/robots.txt')).text();
  expect(robotsTxt).toBe('User-agent: *\nAllow: /\n\nSitemap: https://datatug.app/sitemap-index.xml\n');
  const type = (await request.get('/robots.txt')).headers()['content-type'];
  expect(type).toContain('text/plain');
});

test('files: every kind of file under /static/ is served with its own type, never as HTML; the favicons are images', async ({ request, page }) => {
  await page.goto('/en/');
  const css = await page.locator('link[rel="stylesheet"]').first().getAttribute('href');
  expect(css).toMatch(/^\/static\/_astro\/.+\.css$/);
  const types: Record<string, RegExp> = { [css!]: /text\/css/, '/static/datatug-logo.png': /image\/png/, '/static/illustrations/tug-210.webp': /image\/webp/, '/favicon.svg': /image\/svg/, '/favicon.ico': /image\//, };
  for (const [p, type] of Object.entries(types)) {
    const r = await request.get(p);
    expect(r.status(), p).toBe(200);
    expect(r.headers()['content-type'], p).toMatch(type);
  }
  const hashed = await request.get(css!);
  expect(hashed.headers()['cache-control']).toContain('immutable');
});

test('a page that does not exist is a real 404, in the language of the folder it is under', async ({ request, page }) => {
  for (const [path, lang] of [['/en/no-such-page/', 'en'], ['/ru/no-such-page/', 'ru'], ['/static/nothing.png', 'en']]) {
    const r = await request.get(path);
    expect(r.status(), path).toBe(404);
    expect(await r.text(), path).toContain(`<html lang="${lang}"`);
  }
  await page.goto('/ru/no-such-page/');
  await expect(page.locator('h1')).toHaveText('Такой страницы здесь нет.');
  await expect(page.locator('.not-found .home-button.primary')).toHaveAttribute('href', '/ru/');
  await expect(page.locator('.not-found .home-button.secondary')).toHaveAttribute('href', 'https://datatug.app/home');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await page.goto('/en/no-such-page/');
  await expect(page.locator('h1')).toHaveText('This page is not here.');
});

test('the not-found pages have the site\'s look: the header and footer, and no horizontal overflow', async ({ browser }) => {
  for (const path of ['/en/404/', '/ru/404/']) for (const width of [360, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(path);
    await expect(page.locator('.site-header')).toBeVisible();
    await expect(page.locator('.site-footer')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await ctx.close();
  }
});

test('the landing does not serve the app\'s own paths: /home and /login are not here (on datatug.app they fall through to the app)', async ({ request }) => {
  for (const p of ['/home', '/login', '/my']) expect((await request.get(p)).status(), p).toBe(404);
});

test('sitemap: index and page list exist, and old sitemap.xml is 404', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  for (const p of ['/sitemap-index.xml', '/sitemap-0.xml']) {
    const res = await request.get(p);
    expect(res.status(), p).toBe(200);
    expect(res.headers()['content-type'], p).toContain('xml');
  }
});

test('referrer: a same-origin visit (the app, on datatug.app) carries the landing\'s address; another origin gets nothing', async ({ page }) => {
  // the app is not part of this test: its address is answered by a stand-in, and what it was sent is read from the request
  const sent: Record<string, string | undefined> = {};
  await page.route(/^https:\/\/(datatug\.app|datatug\.io)\/.*/, (route) => {
    sent[new URL(route.request().url()).host] = route.request().headers()['referer'];
    return route.fulfill({ status: 200, contentType: 'text/html', body: '<title>stub</title>' });
  });
  // a same-origin navigation (the language switcher): document.referrer is the page it came from
  for (const [from, to] of [['/en/', '/ru/'], ['/ru/', '/']] as const) {
    await page.goto(from);
    const here = page.url();
    await page.locator('.site-header .lang-trigger').click();
    await page.locator(`.site-header .lang-menu a[href="${to}"]`).click();
    await expect(page).toHaveURL((u) => u.pathname === to);
    expect(await page.evaluate(() => document.referrer), `${from} to ${to}`).toBe(here);
  }
  // Here the landing is on localhost, so datatug.app is another origin and, like datatug.io, gets nothing. On datatug.app itself the app's
  // pages are the same origin as the landing, and the same policy sends them the full address (the same-origin navigation above is that case).
  await page.goto('/en/');
  await page.locator('.header-cta').click();
  await page.waitForURL('https://datatug.app/home');
  expect(sent['datatug.app']).toBeUndefined();
  // to another site
  await page.goto('/en/');
  await page.locator('.site-footer a[href="https://datatug.io/docs/"]').click();
  await page.waitForURL('https://datatug.io/docs/');
  expect(sent['datatug.io']).toBeUndefined();
});

test('the CLI scripts are served at the root as plain text, byte for byte, with no redirect, no HTML wrapper and no page headers', async ({ request }) => {
  for (const name of ['get-cli', 'get-cli.ps1', 'run-cli', 'run-cli.ps1']) {
    const r = await request.get(`/${name}`, { maxRedirects: 0 });
    expect(r.status(), name).toBe(200);
    const h = r.headers();
    expect(h['content-type']).toBe('text/plain; charset=utf-8');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-robots-tag']).toContain('noindex');
    expect(h['cache-control']).toBe('public, max-age=0, must-revalidate');
    expect(h['content-security-policy']).toBeUndefined();
    expect(h['content-disposition']).toBeUndefined();
    expect(Buffer.from(await r.body()).equals(readFileSync(new URL(`../../public/${name}`, import.meta.url)))).toBe(true);
  }
});

test('the installers\' previous addresses /install/get-cli and get-cli.ps1 are ONE permanent redirect each to the root address, query string kept', async ({ request }) => {
  for (const name of ['get-cli', 'get-cli.ps1']) {
    for (const query of ['', '?ref=e2e']) {
      const r = await request.get(`/install/${name}${query}`, { maxRedirects: 0 });
      expect(r.status(), name + query).toBe(301);
      expect(new URL(r.headers()['location'], 'https://datatug.app').href).toBe(`https://datatug.app/${name}${query}`);
    }
    // followed, it is the script itself
    const followed = await request.get(`/install/${name}`);
    expect(followed.status()).toBe(200);
    expect(Buffer.from(await followed.body()).equals(readFileSync(new URL(`../../public/${name}`, import.meta.url)))).toBe(true);
  }
});

test('a miss under /install/ is a plain-text 404, not the HTML 404 page, and nothing under /install/ is indexable', async ({ request }) => {
  for (const path of ['/install/no-such-script', '/install/get-cli.sh', '/install/deeper/still']) {
    const r = await request.get(path, { maxRedirects: 0 });
    expect(r.status(), path).toBe(404);
    expect(r.headers()['content-type'], path).toBe('text/plain; charset=utf-8');
    expect(r.headers()['x-robots-tag']).toContain('noindex');
    expect(r.headers()['content-security-policy']).toBeUndefined();
    const body = await r.text();
    expect(body, path).toMatch(/^datatug install: not found\./);
    expect(body, path).not.toMatch(/<\/?html|<!doctype/i);
    expect(body.length, path).toBeLessThan(400);
  }
});
