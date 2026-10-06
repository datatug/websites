import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PRICING_STATES } from '../../src/data/pricing-fixtures.mjs';
import { subscribeUrl } from '../../src/lib/pricing.mjs';
import { overflowX } from './helpers';

/**
 * /pricing in the states the real data does not have before launch: subscribe addresses set, the launch offer closed, the VAT flag on, and the invitations flag on (offer open and closed).
 * They are rendered by the preview-only route /directions/pricing/<state>/ (PREVIEW_ROUTES=1 builds only; the "pricing
 * states" CI job), so these tests skip in an ordinary build.
 */
test.skip(process.env.PREVIEW_ROUTES !== '1', 'needs a PREVIEW_ROUTES=1 build');

const PAID = ['pro', 'business'];
const PERIODS = ['monthly', 'yearly'] as const;

test('pricing, staged USD addresses cannot open a payable Pro or Business link', async ({ page }) => {
  await page.goto('/directions/pricing/linked/');
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const button = page.locator(`article[data-plan="${id}"] [data-subscribe][data-period="${period}"]`);
      await expect(button).toBeVisible();
      await expect(button).toHaveAttribute('data-subscribe', 'unavailable');
      await expect(button).toBeDisabled();
      await expect(button).not.toHaveAttribute('href', /.*/);
    }
  }
  await expect(page.locator('a[data-subscribe="available"]')).toHaveCount(0);
  await expect(page.locator('article[data-plan="enterprise"] [data-contact]')).toHaveAttribute('href', 'mailto:enterprise@example.test');
  await expect(page.locator('[data-support] a')).toHaveAttribute('href', 'mailto:support@example.test');
});

test('pricing, synthetic EUR preview permits only a validated Pro link', async ({ page }) => {
  await page.goto('/directions/pricing/eur-link/');
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
    const pro = page.locator(`article[data-plan="pro"] [data-subscribe][data-period="${period}"]`);
    await expect(pro).toHaveAttribute('href', subscribeUrl('pro', period, PRICING_STATES['eur-link'])!);
    const business = page.locator(`article[data-plan="business"] [data-subscribe][data-period="${period}"]`);
    await expect(business).toBeDisabled();
  }
});

test('pricing, changing any card synchronizes every card’s price, founding price and checkout period', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/directions/pricing/linked/');
  await page.evaluate(async () => { await document.fonts.ready; });
  const cards = PAID;
  await expect(page.locator('article[data-plan="free"] [data-billing]')).toHaveCount(0);
  await expect(page.locator('article[data-plan="enterprise"] [data-billing]')).toHaveCount(0);
  const assertOneVisiblePricePerCard = async (period: typeof PERIODS[number]) => {
    for (const id of PAID) {
      const card = page.locator(`article[data-plan="${id}"]`);
      await expect(card.locator('[data-price="list"]:visible')).toHaveCount(1);
      await expect(card.locator('[data-price="founding"]:visible')).toHaveCount(1);
      await expect(card.locator(`[data-price="list"][data-period="${period}"]`)).toBeVisible();
      await expect(card.locator(`[data-price="founding"][data-period="${period}"]`)).toBeVisible();
    }
  };
  await assertOneVisiblePricePerCard('monthly');
  const peoplePositions = () => page.locator('article[data-plan] .plan-facts dt:first-child').evaluateAll((nodes) =>
    nodes.map((node) => Math.round(node.getBoundingClientRect().top + window.scrollY)));
  const before = await peoplePositions();
  await page.locator('article[data-plan="business"] label[data-switch="yearly"]').click();
  expect(await peoplePositions()).toEqual(before);
  await assertOneVisiblePricePerCard('yearly');
  for (const id of cards) await expect(page.locator(`#billing-${id}-yearly`)).toBeChecked();
  for (const id of PAID) {
    const card = page.locator(`article[data-plan="${id}"]`);
    await expect(card.locator('[data-price="list"][data-period="yearly"]')).toBeVisible();
    await expect(card.locator('[data-price="list"][data-period="monthly"]')).toBeHidden();
    await expect(card.locator('[data-price="founding"][data-period="yearly"]')).toBeVisible();
    await expect(card.locator('[data-subscribe][data-period="yearly"]')).toBeDisabled();
    await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeHidden();
  }
  await page.locator('article[data-plan="pro"] label[data-switch="monthly"]').click();
  expect(await peoplePositions()).toEqual(before);
  await assertOneVisiblePricePerCard('monthly');
  for (const id of cards) await expect(page.locator(`#billing-${id}-monthly`)).toBeChecked();
  for (const id of PAID) {
    const card = page.locator(`article[data-plan="${id}"]`);
    await expect(card.locator('[data-price="founding"][data-period="monthly"]')).toBeVisible();
    await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeDisabled();
    await expect(card.locator('[data-subscribe][data-period="yearly"]')).toBeHidden();
  }
  for (const id of PAID) {
    await expect(page.locator(`article[data-plan="${id}"] [data-months-free]`)).toHaveCount(1);
    await expect(page.locator(`article[data-plan="${id}"] .price-note`)).toHaveCount(0);
  }
});

for (const width of [768, 1280]) {
  test(`pricing, every card section shares a row position at ${width}px in both periods`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/directions/pricing/linked/');
    await page.evaluate(async () => { await document.fonts.ready; });
    const sectionTops = () => page.locator('article[data-plan]').evaluateAll((cards) => {
      const selectors = [
        ':scope > h3', ':scope > .plan-for', ':scope > .plan-billing',
        ':scope > .plan-list-prices', ':scope > .plan-launch-prices', ':scope > .business-usage',
        ':scope > .plan-facts > .plan-people', ':scope > .plan-facts > .plan-ai',
        ':scope > .plan-works', ':scope > .plan-coming', ':scope > .plan-cta-slot',
      ];
      return cards.map((card) => ({
        row: Math.round(card.getBoundingClientRect().top),
        tops: selectors.map((selector) => card.querySelector(selector)!.getBoundingClientRect().top),
      }));
    });
    const assertAligned = async () => {
      const cards = await sectionTops();
      const rows = new Map<number, typeof cards>();
      for (const card of cards) rows.set(card.row, [...(rows.get(card.row) ?? []), card]);
      for (const row of rows.values()) {
        if (row.length < 2) continue;
        for (let section = 0; section < row[0].tops.length; section++) {
          const tops = row.map((card) => card.tops[section]);
          expect(Math.max(...tops) - Math.min(...tops), `section ${section} at ${width}px`).toBeLessThan(1.5);
        }
      }
    };
    await expect.poll(async () => {
      try { await assertAligned(); return true; } catch { return false; }
    }).toBe(true);
    await page.locator('article[data-plan="business"] label[data-switch="yearly"]').click();
    await assertAligned();
    await page.locator('article[data-plan="pro"] label[data-switch="monthly"]').click();
    await assertAligned();
  });
}

test('pricing, launch offer closed: the list price is the only price', async ({ page }) => {
  await page.goto('/directions/pricing/closed/');
  await expect(page.locator('[data-founding], [data-founding-line], [data-price="founding"]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Launch price details/ })).toHaveCount(0);
  for (const id of PAID) {
    const card = page.locator(`article[data-plan="${id}"]`);
    await expect(card.locator('[data-price="list"][data-period="monthly"]')).toBeVisible();
    await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeDisabled();
  }
});

test('pricing, VAT on: one question and one sentence, "Prices include VAT."', async ({ page }) => {
  await page.goto('/directions/pricing/vat/');
  await expect(page.getByRole('heading', { name: 'What about VAT?' })).toBeVisible();
  await expect(page.getByText('Prices include VAT.', { exact: true })).toHaveCount(1);
  // the other states follow the real flag: "What about VAT?" and its sentence are two elements when it is on, none when it is off
  await page.goto('/directions/pricing/linked/');
  await expect(page.getByText(/\bVAT\b/)).toHaveCount(PRICING_STATES.linked.vatIncluded ? 2 : 0);
});

test('pricing, invitations on: the founder\'s sentences in the Invitations section, the line in the launch block, and none says for ever', async ({ page }) => {
  await page.goto('/directions/pricing/invitations/');
  const section = page.locator('#invitations');
  await expect(section).toContainText('Know a DataTug customer? Ask them for an invitation: 50% off for a year, 40% off for two years or 30% off for three.');
  await expect(section).toContainText('Three at 30% for three years open once DataTug reaches 30 active paying customers.');
  await expect(section).toContainText('Discounts do not add up: you always get the largest one you hold.');
  await expect(page.getByRole('heading', { name: 'Can I use an invitation and a launch discount?' })).toBeVisible();
  await expect(page.getByText(/forever/i)).toHaveCount(0);
  await page.goto('/directions/pricing/invitations-after/');
  await expect(page.locator('#invitations')).toContainText('three at 30% for three years.');
  await expect(page.getByRole('heading', { name: 'Can I use an invitation and a launch discount?' })).toHaveCount(0);
  await page.goto('/directions/pricing/invitations-reopened/');
  await expect(page.locator('#invitations')).toContainText('three at 30% for three years.');
  await expect(page.locator('#invitations')).not.toContainText('open once DataTug reaches 30 active paying customers');
  await expect(page.getByRole('heading', { name: 'Can I use an invitation and a launch discount?' })).toBeVisible();
});

test('pricing, Launch price help opens by hover/focus and click, closes by Escape/outside click/period switch', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/directions/pricing/linked/');
  const trigger = page.locator('article[data-plan="pro"] [data-period="monthly"] .launch-info-trigger');
  const help = page.locator('#launch-help-pro-monthly');
  await expect(help).toBeHidden();
  await trigger.hover();
  await expect(help).toBeVisible();
  await trigger.focus();
  await expect(help).toBeVisible();
  await expect(help).toContainText('30% off for first 30 customers.');
  await expect(help).toContainText('reopen');
  await expect(help).toContainText('confirm your price at checkout');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(help).toBeHidden();
  await trigger.click();
  await expect(help).toBeVisible();
  await page.locator('article[data-plan="business"] h3').click();
  await expect(help).toBeHidden();
  await trigger.click();
  await expect(help).toBeVisible();
  await page.locator('article[data-plan="business"] label[data-switch="yearly"]').click();
  await expect(help).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

for (const state of Object.keys(PRICING_STATES)) {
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
