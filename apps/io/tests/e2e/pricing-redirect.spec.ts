import { expect, test } from '@playwright/test';

/**
 * The pricing page moved to https://datatug.app/en/pricing/. Its old addresses are PERMANENT redirects (301) that keep the query string, so the explicit TEST selector
 * (?checkout=test) and a cancelled checkout's period (?period=yearly) survive. Served by `wrangler dev` (Workers Assets: the `_redirects` file written by astro.config.mjs from
 * redirects.mjs), not by the dev server. `/subscribe` and `/pricing/return` are NOT redirected: they stay hand-off pages (tests/checkout/pro.spec.ts).
 */
const NEW = 'https://datatug.app/en/pricing/';

for (const [from, to] of [
  ['/pricing/', NEW],
  ['/pricing', NEW],
  ['/pricing/?checkout=test', `${NEW}?checkout=test`],
  ['/pricing?checkout=test', `${NEW}?checkout=test`],
  ['/pricing/?period=yearly&checkout=test', `${NEW}?period=yearly&checkout=test`],
  ['/pricing/?period=monthly', `${NEW}?period=monthly`],
] as const) {
  test(`${from} is a permanent redirect to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(301);
    expect(res.headers()['location']).toBe(to);
  });
}

test('the two hand-off pages are still pages, not redirects', async ({ request }) => {
  for (const path of ['/subscribe/', '/pricing/return/']) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status(), path).toBe(200);
    expect(res.headers()['content-type']).toContain('text/html');
  }
});

test('every link to the pricing page on the home page, in the header and in the footer opens the datatug.app page directly (no hop through the redirect)', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href*="pricing"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThanOrEqual(3);
  for (const href of hrefs) expect(href).toBe(NEW);
});
