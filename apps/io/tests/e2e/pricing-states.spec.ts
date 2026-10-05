import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PRICING_STATES } from '../../src/data/pricing-fixtures.mjs';
import { subscribeUrl } from '../../src/lib/pricing.mjs';
import { overflowX } from './helpers';

/**
 * /pricing in the states the real data does not have before launch: subscribe addresses set, the Founding offer closed, and the VAT flag on.
 * They are rendered by the preview-only route /directions/pricing/<state>/ (PREVIEW_ROUTES=1 builds only; the "pricing
 * states" CI job), so these tests skip in an ordinary build.
 */
test.skip(process.env.PREVIEW_ROUTES !== '1', 'needs a PREVIEW_ROUTES=1 build');

const PAID = ['pro', 'team', 'business', 'company'];
const PERIODS = ['monthly', 'yearly'] as const;

test('pricing, addresses set: every Subscribe button is a link to its address, in the same tab', async ({ page }) => {
  await page.goto('/directions/pricing/linked/');
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const button = page.locator(`article[data-plan="${id}"] [data-subscribe][data-period="${period}"]`);
      await expect(button).toBeVisible();
      await expect(button).toHaveAttribute('data-subscribe', 'available');
      await expect(button).toHaveAttribute('href', subscribeUrl(id, period, PRICING_STATES.linked)!);
      await expect(button).toHaveAttribute('href', `/subscribe/?plan=${id}&period=${period}`);
      await expect(button).not.toHaveAttribute('target', /.*/);
    }
  }
  await expect(page.locator('[data-subscribe="unavailable"]')).toHaveCount(0);
  await expect(page.locator('article[data-plan="enterprise"] [data-contact]')).toHaveAttribute('href', 'mailto:enterprise@example.test');
  await expect(page.locator('[data-support] a')).toHaveAttribute('href', 'mailto:support@example.test');
});

test('pricing, Founding closed: the list price is the only price', async ({ page }) => {
  await page.goto('/directions/pricing/closed/');
  await expect(page.locator('[data-founding], [data-founding-line], [data-price="founding"]')).toHaveCount(0);
  await expect(page.getByText('Founding Customer:')).toHaveCount(0);
  for (const id of PAID) {
    const card = page.locator(`article[data-plan="${id}"]`);
    await expect(card.locator('[data-price="list"][data-period="monthly"]')).toBeVisible();
    expect(await card.locator('[data-subscribe][data-period="monthly"]').getAttribute('href')).toBe(subscribeUrl(id, 'monthly', PRICING_STATES.closed));
  }
});

test('pricing, VAT on: one question and one sentence, "Prices include VAT."', async ({ page }) => {
  await page.goto('/directions/pricing/vat/');
  await expect(page.getByRole('heading', { name: 'What about VAT?' })).toBeVisible();
  await expect(page.getByText('Prices include VAT.', { exact: true })).toHaveCount(1);
  await page.goto('/directions/pricing/linked/');
  await expect(page.getByText(/\bVAT\b/)).toHaveCount(0);
});

for (const state of ['linked', 'closed', 'vat']) {
  for (const width of [1280, 390]) {
    test(`pricing, ${state}: no horizontal overflow and no serious or critical axe violation (${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(`/directions/pricing/${state}/`);
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}
