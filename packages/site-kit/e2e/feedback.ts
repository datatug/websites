import type { expect as Expect, test as Test } from '@playwright/test';

/** Stubbed host integration only. The parent runs deployed-widget checks separately. */
/**
 * `compact`: the host passes `compact` to FeedbackWidget, so at 480px and narrower the trigger is a 44px icon button (datatug.app).
 * `phoneConsentHides`: at 480px and narrower the trigger is hidden while the consent banner is open (datatug.app, compact; datatug.ai,
 * whose sticky bar steps aside then too: design review 2026-11-06); it defaults to on for `stickyBar` and `compact` hosts. Tests that need the
 * trigger on a phone make the consent choice first.
 */
export function feedbackLayoutTests({ test, expect, english = '/', russian = '/ru/', docs, stickyBar = false,
  excluded = [], compact = false, phoneConsentHides = stickyBar || compact }: { test: typeof Test; expect: typeof Expect; english?: string; russian?: string;
    docs?: string; stickyBar?: boolean; excluded?: string[]; compact?: boolean; phoneConsentHides?: boolean }) {
  const widget = 'https://improveit.now/widget.js';
  const PHONE = 480;
  /** On a host where the trigger steps aside for the consent banner on a phone: prove it, then make the choice so the trigger returns. */
  const settle = async (page: import('@playwright/test').Page, width: number) => {
    if (!phoneConsentHides || width > PHONE) return;
    await expect(page.locator('[data-analytics-consent]')).toBeVisible();
    await expect(page.locator('[data-feedback-launcher]'), 'hidden while the consent banner is open').toBeHidden();
    await page.locator('[data-consent-reject]').click();
    await expect(page.locator('[data-analytics-consent]')).toBeHidden();
  };
  const routes = [{ route: english, width: 320 }, { route: russian, width: 390 },
    ...(docs ? [{ route: docs, width: 390 }] : [])];

  const appearancePages = [{ route: english, width: 390 }, { route: english, width: 1280 },
    ...(docs ? [{ route: docs, width: 1280 }] : [])];
  for (const { route, width } of appearancePages) test(`branded feedback follows the host theme at ${width}px on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const hostOrigin = new URL(test.info().project.use.baseURL!).origin;
    // Appearance proof depends only on local host assets and the stubbed feedback API.
    await page.route('**/*', (request) => new URL(request.request().url()).origin === hostOrigin
      ? request.continue() : request.abort());
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body:
      'window.ImproveIt = { open() { document.body.dataset.feedbackOpened = "yes"; } };' }));
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const trigger = page.locator('[data-feedback-launcher]');
    if (phoneConsentHides && width <= PHONE) await settle(page, width);
    await expect(trigger).toBeVisible();
    await expect(trigger.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    if (!(phoneConsentHides && width <= PHONE)) await page.locator('[data-consent-reject]').click();
    const themeSelect = page.locator('starlight-theme-select select').filter({ visible: true }).first();
    const hasThemeSelect = await themeSelect.count() > 0;
    const hasThemeToggle = hasThemeSelect || await page.locator('[data-theme-toggle]').count() > 0;
    for (const theme of hasThemeToggle ? ['light', 'dark'] : ['light']) {
      if (hasThemeSelect) await themeSelect.selectOption(theme);
      else if (theme === 'dark') await page.locator('[data-theme-toggle]').filter({ visible: true }).first().click();
      if (hasThemeToggle) await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const appearance = await trigger.evaluate((el) => {
        const rect = el.getBoundingClientRect(), style = getComputedStyle(el);
        return { right: innerWidth - rect.right, height: rect.height,
          background: style.backgroundColor, color: style.color, animation: style.animationName };
      });
      if (compact && width <= PHONE) {
        // the compact trigger: a 44px icon button in the corner, its label still its accessible name
        expect(appearance.right).toBe(12);
        expect(appearance.height).toBe(44);
        expect((await trigger.boundingBox())!.width).toBe(44);
        await expect(trigger).toHaveAccessibleName(/\S/);
      } else {
        expect(appearance.right).toBe(width < 768 ? 18 : 24);
        expect(appearance.height).toBeGreaterThanOrEqual(48);
      }
      expect(appearance.background).toBe(theme === 'dark' ? 'rgb(52, 69, 56)' : 'rgb(239, 247, 220)');
      expect(appearance.color).toBe(theme === 'dark' ? 'rgb(226, 237, 207)' : 'rgb(32, 44, 42)');
      expect(appearance.animation).toBe('none');
      await trigger.focus();
      await expect(trigger).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('body')).toHaveAttribute('data-feedback-opened', 'yes');
      const screenshot = test.info().outputPath(`feedback-${theme}-${width}.png`);
      await page.screenshot({ path: screenshot });
      await test.info().attach(`feedback-${theme}-${width}`, { path: screenshot, contentType: 'image/png' });
    }
  });

  for (const { route, width } of routes) {
    test(`feedback clears consent and final footer content at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body:
        'window.ImproveIt = { open() { document.body.dataset.feedbackOpened = "yes"; } };' }));
      await page.goto(`${route}?private_query=not-widget-context#private-fragment`);
      const trigger = page.locator('[data-feedback-launcher]');
      const banner = page.locator('[data-analytics-consent]');
      if (phoneConsentHides && width <= PHONE) {
        // on a phone the trigger steps aside while the banner is open, and returns, usable, after the choice
        await settle(page, width);
        await expect(trigger).toBeVisible();
        await trigger.focus();
        await page.keyboard.press('Enter');
        await expect(page.locator('body')).toHaveAttribute('data-feedback-opened', 'yes');
      } else {
        await expect(trigger).toBeVisible();
        await expect(banner).toBeVisible();
        const [buttonBox, bannerBox] = await Promise.all([trigger.boundingBox(), banner.boundingBox()]);
        expect(buttonBox!.y).toBeGreaterThanOrEqual(0);
        expect(buttonBox!.y + buttonBox!.height).toBeLessThan(bannerBox!.y);
        await trigger.focus();
        await page.keyboard.press('Enter');
        await expect(page.locator('body')).toHaveAttribute('data-feedback-opened', 'yes');
        await page.locator('[data-consent-reject]').click();
      }
      await expect(banner).toBeHidden();
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await expect.poll(async () => {
        const [button, footer] = await Promise.all([trigger.boundingBox(), page.locator('footer').last().boundingBox()]);
        return !!button && !!footer && footer.y + footer.height <= button.y;
      }, { message: 'the entire final footer ends above the trigger at the absolute page end' }).toBe(true);
      await expect(trigger).toBeVisible();
    });
  }

  test('failed widget download leaves the landing and consent controls usable', async ({ page }) => {
    await page.route(widget, (request) => request.abort('failed'));
    await page.goto(english);
    await expect(page.locator('[data-feedback-launcher]')).toBeHidden();
    await expect(page.locator('[data-feedback-page-end]')).toBeHidden();
    await expect(page.getByRole('main')).toBeVisible();
    await page.locator('[data-consent-reject]').click();
    await expect(page.locator('[data-analytics-consent]')).toBeHidden();
  });

  for (const width of [320, 375, 390]) test(`language navigation takes precedence over feedback at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 320 ? 568 : width === 375 ? 667 : 844 });
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body: 'window.ImproveIt = { open() {} };' }));
    await page.goto(english);
    await settle(page, width);
    const feedback = page.locator('[data-feedback-launcher]');
    const language = page.locator('header .lang-trigger');
    const menu = page.locator('header .lang-menu');
    await expect(feedback).toBeVisible();
    await language.focus();
    await page.keyboard.press('Tab');
    await expect(menu).toBeVisible();
    await expect(feedback).toBeHidden();
    for (const link of await menu.locator('a').all()) {
      await link.focus();
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeFocused();
      expect(await link.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return top === el || el.contains(top);
      }), `language item ${(await link.textContent())?.trim()} receives pointer input`).toBe(true);
    }
    await page.keyboard.press('Escape');
    await page.mouse.move(width - 1, 1);
    await expect(menu).toBeHidden();
    await expect(feedback).toBeVisible();
    await language.hover();
    await expect(menu).toBeVisible();
    await expect(feedback).toBeHidden();
    await page.mouse.move(width - 1, 1);
    await expect(menu).toBeHidden();
    await expect(feedback).toBeVisible();
  });

  test('keyboard focus on the fixed feedback trigger never scrolls the page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body: 'window.ImproveIt = { open() {} };' }));
    await page.goto(english);
    await settle(page, 375);
    const trigger = page.locator('[data-feedback-launcher]');
    await expect(trigger).toBeVisible();
    await page.evaluate(() => {
      // Past the first screen and past every early [data-bar-hide] element (the hero's composer is taller in the
      // live-demo build), so a sticky bar is allowed to show: the bar steps aside while those are on screen.
      const firstScreen = document.querySelectorAll('[data-bar-hide]');
      const pastBlockers = [...firstScreen].map((el) => el.getBoundingClientRect().bottom + window.scrollY)
        .filter((bottom) => bottom < 4000).reduce((a, b) => Math.max(a, b), 0);
      window.scrollTo({ top: Math.max(1000, pastBlockers + 20), behavior: 'instant' });
      const win = window as Window & { __feedbackScrolls?: number };
      win.__feedbackScrolls = 0;
      const original = window.scrollBy.bind(window);
      window.scrollBy = ((...args: Parameters<typeof window.scrollBy>) => {
        win.__feedbackScrolls!++;
        original(...args);
      }) as typeof window.scrollBy;
    });
    if (stickyBar) await expect(page.locator('[data-bar]')).toHaveAttribute('data-visible', 'true');
    // Select the predecessor after scroll-triggered chrome enters the tab order.
    // Starting at body would focus the AI host's skip link and scroll before feedback.
    await trigger.evaluate((el) => {
      const controls = [...document.querySelectorAll<HTMLElement>('a[href],button,input,select,textarea,[tabindex="0"]')]
        .filter((node) => node.tabIndex >= 0 && !node.hasAttribute('disabled') && node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden');
      const previous = controls[controls.indexOf(el as HTMLElement) - 1];
      if (!previous) throw new Error('Feedback must have a preceding page control');
      previous.focus({ preventScroll: true });
    });
    if (stickyBar) await expect(page.locator('[data-bar-dismiss]')).toBeFocused();
    const before = await page.evaluate(() => scrollY);
    await page.keyboard.press('Tab');
    await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(before);
    expect(await page.evaluate(() => (window as Window & { __feedbackScrolls?: number }).__feedbackScrolls)).toBe(0);
  });

  if (docs) test('the desktop docs feedback trigger is above the sidebar and receives pointer clicks', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body:
      'window.ImproveIt = { open() { document.body.dataset.feedbackOpened = "yes"; } };' }));
    await page.goto(docs);
    const trigger = page.locator('[data-feedback-launcher]');
    await expect(trigger).toBeVisible();
    expect(await trigger.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el;
    })).toBe(true);
    await trigger.click();
    await expect(page.locator('body')).toHaveAttribute('data-feedback-opened', 'yes');
  });

  for (const route of excluded) {
    test(`payment hand-off ${route} loads no feedback widget`, async ({ page }) => {
      const requests: string[] = [];
      await page.route(widget, (request) => { requests.push(request.request().url()); return request.abort('failed'); });
      await page.goto(route);
      await expect(page.locator('[data-feedback-launcher]')).toHaveCount(0);
      expect(requests).toEqual([]);
    });
  }

  if (stickyBar) test('feedback stacks above the actual AI CTA bar and consent banner; on a phone the bar and the trigger step aside for the banner', async ({ page }) => {
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body: 'window.ImproveIt = { open() {} };' }));
    const trigger = page.locator('[data-feedback-launcher]');
    const bar = page.locator('[data-bar]');
    const consent = page.locator('[data-analytics-consent]');
    // wider than a phone: three separate vertical ranges, feedback above the bar above the banner
    await page.setViewportSize({ width: 560, height: 667 });
    await page.goto(english);
    await expect(trigger).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
    await expect(bar).toHaveAttribute('data-visible', 'true');
    await expect.poll(async () => {
      const [button, cta, banner] = await Promise.all([trigger.boundingBox(), bar.boundingBox(), consent.boundingBox()]);
      return !!button && !!cta && !!banner && button.y >= 0 && button.y + button.height < cta.y && cta.y + cta.height <= banner.y;
    }, { message: 'feedback, CTA and consent occupy separate vertical ranges' }).toBe(true);
    // a phone, banner open: no bar, and the trigger is hidden (design review 2026-11-06); after the choice both return, feedback above the bar
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(bar).toHaveAttribute('data-visible', 'true');
    await expect(bar).toBeHidden();
    await expect(trigger).toBeHidden();
    await page.locator('[data-consent-reject]').click();
    await expect(bar).toBeVisible();
    await expect(trigger).toBeVisible();
    await expect.poll(async () => {
      const [button, cta] = await Promise.all([trigger.boundingBox(), bar.boundingBox()]);
      return !!button && !!cta && button.y + button.height < cta.y;
    }).toBe(true);
  });
}
