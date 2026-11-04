import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const APP_PUBLIC = join(__dirname, '../../public');

/**
 * Task 14: Walk the whole user journey and every "done when" criterion on the live production domains.
 *
 * Covers:
 *   1. Step 1: Root variants (bare root, query string, www) show product landing; no sign-in required.
 *   2. Step 2: Russian language version at /ru/ with Cyrillic text and lang="ru".
 *   3. Step 3: Ask section button opens DataTug.ai while live demo is in fallback mode.
 *   4. Step 4: Pricing page shows prices on datatug.app; Subscribe link targets /subscribe (guarded by mock).
 *   5. Step 5 & 6: landing entry links reach the app; signed-out /home survives reload.
 *   6. Step 7: DataTug.io platform home renders; its old install addresses redirect to datatug.app, whose get-cli and get-cli.ps1 match repository bytes.
 *   7. Step 8: Moved DataTug.io pages redirect to DataTug.app in exactly one hop; zone redirects on datatug.app.
 *   8. Step 9: Legacy CLI link datatug.app/#project=... forwards to datatug.app/home#project=...
 *   9. Step 10: app.incidentius.com checks (root, /robots.txt, /en/, /home) are answered by the app.
 *  10. Indexing & sitemap: no noindex on datatug.app, sitemap-index.xml and sitemap-0.xml list pages.
 */

test.describe('Live Production Journey (Task 14)', () => {
  test('Step 1: datatug.app, with and without query parameters and via www, shows the product landing', async ({ page, request }) => {
    // 1a: Bare root
    await page.goto('https://datatug.app/');
    await expect(page).toHaveURL('https://datatug.app/');
    await expect(page.locator('h1')).toContainText(/Query multiple[\s\S]*databases[\s\S]*at once\./);
    await expect(page.locator('sneat-datatug-root')).toHaveCount(0);

    // 1b: Root with tracking parameters (rewritten by zone rule to landing)
    await page.goto('https://datatug.app/?utm_source=live_journey_test');
    expect(page.url()).toContain('utm_source=live_journey_test');
    await expect(page.locator('h1')).toContainText(/Query multiple[\s\S]*databases[\s\S]*at once\./);
    await expect(page.locator('sneat-datatug-root')).toHaveCount(0);

    // 1c: www.datatug.app redirects to bare apex (permanent 301)
    const wwwRes = await request.get('https://www.datatug.app/', { maxRedirects: 0 });
    expect(wwwRes.status()).toBe(301);
    expect(wwwRes.headers()['location']).toBe('https://datatug.app/');

    // 1d: www.datatug.app/home?utm_source=x redirects to bare domain keeping path and query (permanent 301)
    const wwwHomeRes = await request.get('https://www.datatug.app/home?utm_source=smoke', { maxRedirects: 0 });
    expect(wwwHomeRes.status()).toBe(301);
    expect(wwwHomeRes.headers()['location']).toBe('https://datatug.app/home?utm_source=smoke');
  });

  test('Step 2: Language switcher opens the Russian landing at /ru/', async ({ page }) => {
    await page.goto('https://datatug.app/');
    await page.locator('.lang-trigger').first().click();
    await page.locator('.lang-menu a[hreflang="ru"]').first().click();
    await expect(page).toHaveURL(/https:\/\/datatug\.app\/ru\/?/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('body')).toContainText(/Любые данные|вопросы|ответы/i);
  });

  test('Step 3: Ask section button opens the live demo, DataTug.app/demo/start, while the question hand-off is off', async ({ page }) => {
    await page.goto('https://datatug.app/');
    const askButton = page.locator('#ask [data-ask-cta]').first();
    await expect(askButton).toBeVisible();
    await expect(askButton).toHaveAttribute('href', 'https://datatug.app/demo/start');
  });

  test('Step 4: Pricing is on datatug.app/en/pricing/; Subscribe link targets /subscribe without leak', async ({ page }) => {
    // Intercept any navigation to /subscribe so NO actual payment or checkout is started
    await page.route('**/subscribe**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>subscribe mock</title>' }));

    await page.goto('https://datatug.app/en/pricing/');
    await expect(page).toHaveTitle('Pricing — DataTug');
    await expect(page.locator('h1')).toContainText(/Start free|Pricing/i);

    // Verify all 4 plans are visible
    for (const plan of ['Free', 'Pro', 'Business', 'Enterprise']) {
      await expect(page.locator(`[data-plan="${plan.toLowerCase()}"]`).first()).toBeVisible();
    }

    // Armed Pro checkout link (monthly is visible by default, yearly is in DOM)
    const proSubscribe = page.locator('a[data-plan="pro"][data-period="monthly"]').first();
    await expect(proSubscribe).toBeVisible();
    const href = await proSubscribe.getAttribute('href');
    expect(href).toBe('https://datatug.app/subscribe?plan=pro&period=monthly');
    await expect(proSubscribe).toHaveAttribute('rel', 'noreferrer');

    const proYearly = page.locator('a[data-plan="pro"][data-period="yearly"]').first();
    expect(await proYearly.getAttribute('href')).toBe('https://datatug.app/subscribe?plan=pro&period=yearly');
    await expect(proYearly).toHaveAttribute('rel', 'noreferrer');

    // Test rail (?checkout=test)
    await page.goto('https://datatug.app/en/pricing/?checkout=test');
    const testProSubscribe = page.locator('a[data-plan="pro"][data-period="monthly"]').first();
    const testHref = await testProSubscribe.getAttribute('href');
    expect(testHref).toBe('https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test');

    const testProYearly = page.locator('a[data-plan="pro"][data-period="yearly"]').first();
    expect(await testProYearly.getAttribute('href')).toBe('https://datatug.app/subscribe?plan=pro&period=yearly&checkout=test');
  });

  test('Step 5 & 6: landing app entry and sign-in links are correct; signed-out /home reloads cleanly', async ({ page }) => {
    // The app landing opens /home; authentication is offered inside the app.
    await page.goto('https://datatug.app/');
    await expect(page.locator('.site-header a[href*="/login"]')).toHaveCount(0);
    await expect(page.locator('.site-header a[href="https://datatug.app/home"]').first()).toBeVisible();

    // Sign in from datatug.io
    await page.goto('https://datatug.io/');
    const ioSignIn = page.locator('.site-header a[href*="/login"]').first();
    await expect(ioSignIn).toHaveAttribute('href', 'https://datatug.app/login');

    // Door to the app from datatug.ai points to https://datatug.app/home
    await page.goto('https://datatug.ai/');
    const aiAppDoor = page.locator('.dt-doors a[data-door="app"]').first();
    await expect(aiAppDoor).toHaveAttribute('href', 'https://datatug.app/home');

    // Open app links target https://datatug.app/home
    await expect(page.locator('a[href="https://datatug.app/home"]').first()).toBeVisible();

    // Direct visit to https://datatug.app/home renders the app (<sneat-datatug-root>)
    await page.goto('https://datatug.app/home');
    await expect(page.locator('sneat-datatug-root')).toBeAttached();

    // Reloading /home keeps the app on /home
    await page.reload();
    await expect(page).toHaveURL('https://datatug.app/home');
    await expect(page.locator('sneat-datatug-root')).toBeAttached();
  });

  test('Step 7: DataTug.io platform home; install scripts on datatug.app match repository bytes and datatug.io redirects to them', async ({ page, request }) => {
    await page.goto('https://datatug.io/');
    await expect(page.locator('h1')).toContainText(/open data tooling/i);
    await expect(page.locator('#install-cmd')).toHaveText('curl -fsSL https://datatug.app/get-cli | sh');

    // Verify key platform sections
    await expect(page.locator('#interfaces')).toBeVisible();
    await expect(page.locator('#open-formats')).toBeVisible();
    await expect(page.locator('#built-on')).toBeVisible();
    await expect(page.locator('#built-with')).toBeVisible();

    // The scripts are served by datatug.app (apps/app/public/install is their one source), byte for byte
    for (const name of ['get-cli', 'get-cli.ps1']) {
      const live = await (await request.get(`https://datatug.app/${name}`)).text();
      expect(live).toBe(readFileSync(join(APP_PUBLIC, name), 'utf8'));
      // the previous datatug.app/install/ address is a permanent redirect to the root one
      const previous = await request.get(`https://datatug.app/install/${name}`, { maxRedirects: 0 });
      expect(previous.status()).toBe(301);
      expect(new URL(previous.headers()['location'], 'https://datatug.app').href).toBe(`https://datatug.app/${name}`);
      // and the old datatug.io addresses stay a permanent redirect to them, query string kept
      for (const query of ['', '?ref=journey']) {
        const old = await request.get(`https://datatug.io/install/${name}${query}`, { maxRedirects: 0 });
        expect(old.status()).toBe(301);
        expect(old.headers()['location']).toBe(`https://datatug.app/${name}${query}`);
      }
    }
  });

  test('Step 8: Moved marketing pages redirect to datatug.app in a single hop', async ({ request }) => {
    const moved = [
      ['/pricing', 'https://datatug.app/en/pricing/'],
      ['/pricing/', 'https://datatug.app/en/pricing/'],
      ['/pricing/?checkout=test', 'https://datatug.app/en/pricing/?checkout=test'],
      ['/compare', 'https://datatug.app/en/compare/'],
      ['/compare/', 'https://datatug.app/en/compare/'],
      ['/ways-to-use', 'https://datatug.app/en/ways-to-use/'],
      ['/ways-to-use/', 'https://datatug.app/en/ways-to-use/'],
      ['/knowledge-graph', 'https://datatug.app/en/knowledge-graph/'],
      ['/knowledge-graph/', 'https://datatug.app/en/knowledge-graph/'],
      ['/terms', 'https://datatug.app/en/terms/'],
      ['/terms/', 'https://datatug.app/en/terms/'],
      ['/privacy', 'https://datatug.app/en/privacy/'],
      ['/privacy/', 'https://datatug.app/en/privacy/'],
      ['/apps/web', 'https://datatug.app/'],
      ['/apps/ios', 'https://datatug.app/'],
      ['/apps/android', 'https://datatug.app/'],
    ];

    for (const [from, to] of moved) {
      const res = await request.get(`https://datatug.io${from}`, { maxRedirects: 0 });
      expect([301, 302], `Redirect status for ${from}`).toContain(res.status());
      expect(res.headers()['location'], `Redirect target for ${from}`).toBe(to);
    }

    // Zone redirects on datatug.app (permanent 301)
    for (const path of ['pricing', 'compare', 'terms', 'privacy']) {
      const res = await request.get(`https://datatug.app/${path}`, { maxRedirects: 0 });
      expect(res.status(), `Zone redirect status for /${path}`).toBe(301);
      expect(new URL(res.headers()['location']!, 'https://datatug.app').pathname, `Zone redirect target for /${path}`).toBe(`/en/${path}/`);
    }

    for (const locale of ['en', 'ru']) {
      const res = await request.get(`https://datatug.app/${locale}`, { maxRedirects: 0 });
      expect(res.status(), `Locale slash redirect status for /${locale}`).toBe(301);
      expect(new URL(res.headers()['location']!, 'https://datatug.app').pathname, `Locale slash redirect target for /${locale}`).toBe(`/${locale}/`);
    }
  });

  test('Step 9: Legacy CLI README link datatug.app/#project=... forwards to the app', async ({ page }) => {
    const fragment = '#project=github.com/datatug/datatug-demo-project/demo-project-1';
    await page.goto(`https://datatug.app/${fragment}`);
    await page.waitForURL(`https://datatug.app/home${fragment}`);
    expect(page.url()).toBe(`https://datatug.app/home${fragment}`);
    await expect(page.locator('sneat-datatug-root')).toBeAttached();
  });

  test('Step 10: app.incidentius.com endpoints remain served by the app', async ({ page, request }) => {
    await page.goto('https://app.incidentius.com/');
    await expect(page.locator('sneat-datatug-root')).toBeAttached();

    // Incidentius serves app on /robots.txt, /en/, /home (not the landing)
    for (const p of ['/robots.txt', '/en/', '/home']) {
      const res = await request.get(`https://app.incidentius.com${p}`);
      expect(res.status(), `app.incidentius.com${p}`).toBe(200);
      const text = await res.text();
      expect(text, `app.incidentius.com${p} contains app root`).toContain('<sneat-datatug-root');
    }
  });

  test('Indexing and Sitemap: datatug.app is indexable and lists its pages in sitemap', async ({ request, page }) => {
    // No noindex in response headers or meta tag
    const homeHeaders = (await request.get('https://datatug.app/')).headers();
    expect(homeHeaders['x-robots-tag']).toBeUndefined();

    const pricingHeaders = (await request.get('https://datatug.app/en/pricing/')).headers();
    expect(pricingHeaders['x-robots-tag']).toBeUndefined();

    await page.goto('https://datatug.app/');
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

    // robots.txt lists sitemap
    const robots = await (await request.get('https://datatug.app/robots.txt')).text();
    expect(robots).toContain('Sitemap: https://datatug.app/sitemap-index.xml');

    // sitemap-index.xml returns 200 XML referencing sitemap-0.xml
    const sitemapIndexRes = await request.get('https://datatug.app/sitemap-index.xml');
    expect(sitemapIndexRes.status()).toBe(200);
    expect(sitemapIndexRes.headers()['content-type']).toContain('xml');
    const sitemapIndex = await sitemapIndexRes.text();
    expect(sitemapIndex).toContain('https://datatug.app/sitemap-0.xml');

    // sitemap-0.xml lists pages
    const sitemap0Res = await request.get('https://datatug.app/sitemap-0.xml');
    expect(sitemap0Res.status()).toBe(200);
    expect(sitemap0Res.headers()['content-type']).toContain('xml');
    const sitemap0 = await sitemap0Res.text();
    expect(sitemap0).toContain('<loc>https://datatug.app/</loc>');
    expect(sitemap0).toContain('<loc>https://datatug.app/ru/</loc>');
    for (const pageName of ['pricing', 'compare', 'ways-to-use', 'knowledge-graph', 'terms', 'privacy']) {
      expect(sitemap0).toContain(`<loc>https://datatug.app/en/${pageName}/</loc>`);
    }
  });
});
