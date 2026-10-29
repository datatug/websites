import type { expect as Expect, test as Test } from '@playwright/test';

/** Stubbed host integration only. The parent runs deployed-widget checks separately. */
export function feedbackLayoutTests({ test, expect, english = '/', russian = '/ru/', docs, stickyBar = false,
  excluded = [] }: { test: typeof Test; expect: typeof Expect; english?: string; russian?: string;
    docs?: string; stickyBar?: boolean; excluded?: string[] }) {
  const widget = 'https://improveit.now/widget.js';
  const routes = [{ route: english, width: 320 }, { route: russian, width: 390 },
    ...(docs ? [{ route: docs, width: 390 }] : [])];

  for (const { route, width } of routes) {
    test(`feedback clears consent and final footer content at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body:
        'window.ImproveIt = { open() { document.body.dataset.feedbackOpened = "yes"; } };' }));
      await page.goto(`${route}?private_query=not-widget-context#private-fragment`);
      const trigger = page.locator('[data-feedback-launcher]');
      const banner = page.locator('[data-analytics-consent]');
      await expect(trigger).toBeVisible();
      await expect(banner).toBeVisible();
      const [buttonBox, bannerBox] = await Promise.all([trigger.boundingBox(), banner.boundingBox()]);
      expect(buttonBox!.y).toBeGreaterThanOrEqual(0);
      expect(buttonBox!.y + buttonBox!.height).toBeLessThan(bannerBox!.y);
      await trigger.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('body')).toHaveAttribute('data-feedback-opened', 'yes');
      await page.locator('[data-consent-reject]').click();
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

  for (const route of excluded) {
    test(`payment hand-off ${route} loads no feedback widget`, async ({ page }) => {
      const requests: string[] = [];
      await page.route(widget, (request) => { requests.push(request.request().url()); return request.abort('failed'); });
      await page.goto(route);
      await expect(page.locator('[data-feedback-launcher]')).toHaveCount(0);
      expect(requests).toEqual([]);
    });
  }

  if (stickyBar) test('feedback stacks above the actual AI CTA bar and consent banner', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.route(widget, (request) => request.fulfill({ contentType: 'text/javascript', body: 'window.ImproveIt = { open() {} };' }));
    await page.goto(english);
    const trigger = page.locator('[data-feedback-launcher]');
    const bar = page.locator('[data-bar]');
    await expect(trigger).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
    await expect(bar).toHaveAttribute('data-visible', 'true');
    await expect.poll(async () => {
      const [button, cta, consent] = await Promise.all([trigger.boundingBox(), bar.boundingBox(), page.locator('[data-analytics-consent]').boundingBox()]);
      return !!button && !!cta && !!consent && button.y >= 0 && button.y + button.height < cta.y && cta.y + cta.height <= consent.y;
    }, { message: 'feedback, CTA and consent occupy separate vertical ranges' }).toBe(true);
    await page.locator('[data-consent-reject]').click();
    await expect.poll(async () => {
      const [button, cta] = await Promise.all([trigger.boundingBox(), bar.boundingBox()]);
      return !!button && !!cta && button.y + button.height < cta.y;
    }).toBe(true);
  });
}
