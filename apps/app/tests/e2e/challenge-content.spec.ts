import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { expectNoClipping, failOnConsoleErrors, overflowX, scrollThrough, WIDE_FONT } from './helpers';

/**
 * Challenge content: the honest Learn hub and the Incident Replay landing, plus the exact bare
 * route that makes the landing reachable on datatug.app.
 *
 * The server is the BUILT site served by `wrangler dev` (playwright.config.ts): Workers Assets,
 * dist/_headers and dist/_redirects, not an Astro preview. That matters for the alias, but it
 * still does not prove zone ownership — see the routing test's note.
 */
const HUB = '/en/learn/';
const LANDING = '/en/features/incident-replay/';
const EXERCISE =
  'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/challenge/delete-duplicates/v/1?commit=2367ff86532b01bb2309a5b5b6e79713446e4862';
const WIDTHS = [320, 390, 1280];

const box = async (page: Page, selector: string) => {
  const b = await page.locator(selector).first().boundingBox();
  expect(b, `${selector} is rendered`).not.toBeNull();
  return b!;
};

test.describe('Learn hub', () => {
  test('four groups with readable availability, difficulty and estimated time, and one released exercise', async ({ page, request }) => {
    const check = failOnConsoleErrors(page);
    const response = await request.get(HUB);
    expect(response.status()).toBe(200);
    await page.goto(HUB);
    await expect(page.locator('h1')).toHaveText('Learn SQL, databases and AI-assisted data work');
    await expect(page.locator('h1')).toHaveCount(1);

    // four groups, in the published order
    const groups = page.locator('.challenge-group');
    await expect(groups).toHaveCount(4);
    expect(await groups.evaluateAll((els) => els.map((e) => e.querySelector('h3')?.textContent?.trim()))).toEqual([
      'SQL & Data Skills',
      'AI & Data',
      'Incident Stories',
      'Team Challenges',
    ]);

    // availability is readable text, not colour alone
    await expect(groups.nth(0)).toHaveAttribute('data-availability', 'available');
    await expect(groups.nth(0).locator('.dt-status__text')).toHaveText('Available now');
    await expect(groups.nth(1)).toHaveAttribute('data-availability', 'available');
    await expect(groups.nth(1).locator('.dt-status__text').first()).toHaveText('Available now');
    for (const i of [2, 3]) {
      await expect(groups.nth(i)).toHaveAttribute('data-availability', 'planned');
      await expect(groups.nth(i).locator('.dt-status__text').first()).toHaveText('Planned — not released');
    }

    // the four published SQL lessons, each with a difficulty and an estimated time
    const lessons = groups.nth(0).locator('.challenge-lessons li');
    await expect(lessons).toHaveCount(4);
    for (const lesson of await lessons.all()) {
      await expect(lesson.locator('.challenge-meta')).toContainText('Difficulty:');
      await expect(lesson.locator('.challenge-meta')).toContainText('Estimated');
      await expect(lesson.locator('h4 a')).toHaveAttribute('href', /^\/en\/learn\/sql\/[a-z-]+\/$/);
    }
    // the estimates are labelled estimates, not measured page times
    await expect(page.locator('.challenge-meta').first()).not.toContainText('measured');

    // AI & Data publishes two explainers and says the rest of the series is not published
    const aiLessons = groups.nth(1).locator('.challenge-lessons li');
    await expect(aiLessons).toHaveCount(2);
    await expect(aiLessons.nth(0).locator('h4 a')).toHaveAttribute('href', '/en/learn/ai/what-is-an-mcp-server/');
    await expect(aiLessons.nth(1).locator('h4 a')).toHaveAttribute('href', '/en/learn/ai/read-only-database-access-for-ai-agents/');
    await expect(aiLessons.nth(1).locator('h4 a')).toHaveText('Read-only database access for AI agents');
    await expect(groups.nth(1)).toContainText('not published yet');

    // the released exercise is the exact pinned challenge
    const cta = page.locator('a[data-released-exercise]');
    await expect(cta).toHaveAttribute('href', EXERCISE);
    await expect(cta).toContainText('Open the graded exercise');

    // no fake platform control: no form, no button, no invented group route
    await expect(page.locator('.learn-shell form, .learn-shell input, .learn-shell button')).toHaveCount(0);
    const learnHrefs = await page.locator('.learn-shell a[href^="/en/learn/"]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!))]);
    expect(learnHrefs).not.toContain('/en/learn/incident-stories/');
    expect(learnHrefs).not.toContain('/en/learn/team-challenges/');

    // every destination the hub names is a page this site builds
    for (const href of await page.locator('.learn-shell a[href^="/"]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!.replace(/#.*$/, '')))])) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
    check();
  });

  for (const width of WIDTHS) {
    test(`no sideways scroll, no clipped content and no clipped primary CTA at ${width}px`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto(HUB);
      await scrollThrough(page);
      await expectNoClipping(page, `on the Learn hub at ${width}px`);
      // the released exercise's call to action is fully inside the viewport
      const b = await box(page, 'a[data-released-exercise]');
      expect(b.x, 'CTA left edge').toBeGreaterThanOrEqual(0);
      expect(b.x + b.width, 'CTA right edge').toBeLessThanOrEqual(width + 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
      check();
      await ctx.close();
    });
  }

  test('the narrow widths hold with a wider system font forced', async ({ browser }) => {
    for (const width of [320, 390]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(HUB);
      await page.addStyleTag({ content: WIDE_FONT });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      await expectNoClipping(page, `on the Learn hub at ${width}px with a wide font`);
      expect(await overflowX(page)).toBeLessThanOrEqual(0);
      await ctx.close();
    }
  });

  test('keyboard: the released exercise is focusable with a visible focus ring', async ({ page }) => {
    await page.goto(HUB);
    await page.keyboard.press('Tab'); // establish keyboard modality
    const cta = page.locator('a[data-released-exercise]');
    await cta.focus();
    await expect(cta).toBeFocused();
    const focus = await cta.evaluate((el) => ({ visible: el.matches(':focus-visible'), width: parseFloat(getComputedStyle(el).outlineWidth) }));
    expect(focus.visible, 'focus-visible').toBe(true);
    expect(focus.width, 'a visible outline, not colour alone').toBeGreaterThan(0);
  });

  test('axe: no serious or critical violations', async ({ page }) => {
    await page.goto(HUB);
    const violations = (await new AxeBuilder({ page }).include('.learn-shell').analyze()).violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(violations).toEqual([]);
  });

  test('without JavaScript the groups, the labels and the released exercise are still readable', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`${test.info().project.use.baseURL}${HUB}`);
    await expect(page.locator('h1')).toHaveText('Learn SQL, databases and AI-assisted data work');
    await expect(page.locator('.challenge-group')).toHaveCount(4);
    await expect(page.locator('.challenge-group').nth(1).locator('.dt-status__text').first()).toHaveText('Available now');
    for (const i of [2, 3]) await expect(page.locator('.challenge-group').nth(i).locator('.dt-status__text').first()).toHaveText('Planned — not released');
    await expect(page.locator('a[data-released-exercise]')).toHaveAttribute('href', EXERCISE);
    await expect(page.locator('.challenge-lessons li')).toHaveCount(6);
    await expect(page.locator('a[href="/en/learn/ai/read-only-database-access-for-ai-agents/"]')).toHaveText('Read-only database access for AI agents');
    await ctx.close();
  });
});

test.describe('Incident Replay landing', () => {
  test('explains the problem, the plan and the boundary, with honest statuses and one released action', async ({ page, request }) => {
    const check = failOnConsoleErrors(page);
    const response = await request.get(LANDING);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
    await page.goto(LANDING);
    await expect(page).toHaveTitle('Incident Replay — DataTug');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Your last incident could train your next expert.');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${LANDING}`);

    // the required subjects of REQ:landing
    for (const heading of ['A postmortem is a document, not a rehearsal', 'What a guided replay would add', 'Released today: one standalone graded exercise', 'Private team learning is later', 'Synthetic training data, not production evidence']) {
      await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
    }

    // planned capabilities are labelled planned; the released exercise is available
    const planned = page.locator('[data-status="planned"]');
    expect(await planned.count()).toBeGreaterThanOrEqual(2);
    for (const pill of await planned.all()) await expect(pill.locator('.dt-status__text')).toHaveText('Planned');
    await expect(page.locator('[data-status="available"] .dt-status__text').first()).toHaveText('Available');

    // exactly the pinned exercise is the released action (the hero and the released section name the same pinned address)
    const release = page.locator('main a[data-released-exercise]');
    await expect(release).toHaveAttribute('href', EXERCISE);
    await expect(page.locator('main a[href="' + EXERCISE + '"]')).toHaveCount(2);

    // no unshipped capability is presented as live: no Play control, no form, no team/share control
    await expect(page.locator('main form, main input, main button')).toHaveCount(0);
    for (const link of await page.locator('main a').all()) {
      const text = (await link.textContent())?.trim() ?? '';
      expect(text, 'no Play control').not.toMatch(/^Play\b/);
    }
    expect(await page.locator('main').innerText()).not.toMatch(/Try (?:the )?Phantom Orders/i);
    // the interest action is the existing contact address and is explicitly visitor-initiated
    const interest = page.locator('main a[href^="mailto:support@sneat.co"]');
    await expect(interest).toHaveCount(1);
    await expect(interest).toHaveAttribute('href', 'mailto:support@sneat.co?subject=Incident%20Replay%20interest');
    await expect(page.locator('main')).toContainText('does not add you to a mailing list');

    // the return route to the hub and to the feature index works
    for (const href of ['/en/learn/', '/en/features/']) {
      await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
      expect((await request.get(href)).status(), href).toBe(200);
    }
    check();
  });

  for (const width of WIDTHS) {
    test(`no sideways scroll, no clipped content and no clipped primary CTA at ${width}px`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto(LANDING);
      await scrollThrough(page);
      await expectNoClipping(page, `on the Incident Replay landing at ${width}px`);
      const b = await box(page, 'a[data-released-exercise]');
      expect(b.x).toBeGreaterThanOrEqual(0);
      expect(b.x + b.width, 'CTA right edge').toBeLessThanOrEqual(width + 1);
      check();
      await ctx.close();
    });
  }

  test('the narrow widths hold with a wider system font forced', async ({ browser }) => {
    for (const width of [320, 390]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(LANDING);
      await page.addStyleTag({ content: WIDE_FONT });
      await page.evaluate(() => document.fonts.ready);
      await scrollThrough(page);
      await expectNoClipping(page, `on the Incident Replay landing at ${width}px with a wide font`);
      await ctx.close();
    }
  });

  test('keyboard: the released exercise is focusable with a visible focus ring', async ({ page }) => {
    await page.goto(LANDING);
    await page.keyboard.press('Tab');
    const cta = page.locator('main a[data-released-exercise]');
    await cta.focus();
    await expect(cta).toBeFocused();
    const focus = await cta.evaluate((el) => ({ visible: el.matches(':focus-visible'), width: parseFloat(getComputedStyle(el).outlineWidth) }));
    expect(focus.visible).toBe(true);
    expect(focus.width).toBeGreaterThan(0);
  });

  test('axe: no serious or critical violations', async ({ page }) => {
    await page.goto(LANDING);
    const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(violations).toEqual([]);
  });

  test('without JavaScript the page is still readable and the actions still work', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`${test.info().project.use.baseURL}${LANDING}`);
    await expect(page.locator('h1')).toHaveText('Your last incident could train your next expert.');
    for (const heading of ['A postmortem is a document, not a rehearsal', 'What a guided replay would add', 'Synthetic training data, not production evidence']) {
      await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
    }
    await expect(page.locator('main a[data-released-exercise]')).toHaveAttribute('href', EXERCISE);
    await expect(page.locator('main a[href^="mailto:support@sneat.co"]')).toHaveCount(1);
    await ctx.close();
  });
});

test.describe('the exact bare route', () => {
  test('bare /features/incident-replay is ONE 302 to the canonical landing; adjacent paths are not captured', async ({ request, baseURL }) => {
    const alias = await request.get('/features/incident-replay', { maxRedirects: 0 });
    expect(alias.status()).toBe(302);
    expect(new URL(alias.headers()['location']!, baseURL).pathname).toBe(LANDING);
    // following it reaches the landing's own content, not the app's page
    const followed = await request.get('/features/incident-replay');
    expect(followed.status()).toBe(200);
    expect(await followed.text()).toContain('Your last incident could train your next expert.');

    // the canonical /en/ address is query-safe (the /en/* route owns any query string)
    const canonical = await request.get(`${LANDING}?utm_source=challenge-hub`);
    expect(canonical.status()).toBe(200);
    expect(await canonical.text()).toContain('Your last incident could train your next expert.');

    // adjacent PATHS are not website-owned: the trailing-slash variant, a subpath and the bare /features/ folder are not
    // redirected to the landing by this Worker
    for (const path of ['/features/incident-replay/', '/features/incident-replay/extra', '/features/incident-replay-extra', '/features/']) {
      const r = await request.get(path, { maxRedirects: 0 });
      expect(r.status(), `${path}: not a route of this Worker`).toBe(404);
      expect(r.headers()['location'] ?? '', path).toBe('');
    }

    // What the local server does with a QUERY STRING is not a zone-ownership proof: Workers Assets applies the static
    // redirect before route matching and ignores the query string, so /features/incident-replay?ref=… redirects here just
    // as the existing /demo?… does. In production the exact route datatug.app/features/incident-replay does not match a
    // query string (Cloudflare: query strings require a trailing wildcard), so that request stays with the app. The route's
    // exactness is pinned by tests/unit/challenge-hub.test.mjs and tests/unit/deploy.test.mjs; the query is preserved when it
    // does redirect, which is the property the canonical /en/ links rely on.
    for (const path of ['/features/incident-replay?ref=test', '/demo?q=1']) {
      const r = await request.get(path, { maxRedirects: 0 });
      expect(r.status()).toBe(302);
      expect(new URL(r.headers()['location']!, baseURL).search).toBe(new URL(path, baseURL).search);
    }

    // the existing exceptions are unchanged
    const demo = await request.get('/demo', { maxRedirects: 0 });
    expect(demo.status()).toBe(302);
    expect(new URL(demo.headers()['location']!, baseURL).pathname).toBe('/en/demo/');
    expect((await request.get('/')).status()).toBe(200);
    expect((await request.get('/en/')).status()).toBe(200);
    expect((await request.get('/en/learn/')).status()).toBe(200);
  });
});
