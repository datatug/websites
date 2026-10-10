import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PRICING_STATES } from '../../src/data/pricing-fixtures.mjs';
import { subscribeUrl } from '@datatug/site-kit/pricing/lib.mjs';
import { overflowX } from './helpers';

/**
 * /pricing in the states the real data does not have before launch: subscribe addresses set, the launch offer closed, the VAT flag on, and the invitations flag on (offer open and closed).
 * They are rendered by the preview-only route /directions/pricing/<state>/ (PREVIEW_ROUTES=1 builds only; the "pricing
 * states" CI job), so these tests skip in an ordinary build.
 */
test.skip(process.env.PREVIEW_ROUTES !== '1', 'needs a PREVIEW_ROUTES=1 build');

const PAID = ['pro', 'business'];
const PERIODS = ['monthly', 'yearly'] as const;

test('pricing, staged EUR Pro uses its account-bound route while Business stays unavailable', async ({ page }) => {
  await page.goto('/directions/pricing/linked/');
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
    const pro = page.locator(`article[data-plan="pro"] [data-subscribe][data-period="${period}"]`);
    await expect(pro).toBeVisible();
    await expect(pro).toHaveAttribute('href', subscribeUrl('pro', period, PRICING_STATES.linked)!);
    const business = page.locator(`article[data-plan="business"] [data-subscribe][data-period="${period}"]`);
    await expect(business).toBeVisible();
    await expect(business).toHaveAttribute('data-subscribe', 'unavailable');
    await expect(business).toBeDisabled();
    await expect(business).not.toHaveAttribute('href', /.*/);
  }
  await expect(page.locator('a[data-subscribe="available"]')).toHaveCount(2);
  await expect(page.locator('article[data-plan="enterprise"] [data-contact]')).toHaveAttribute('href', 'mailto:enterprise@example.test');
  await expect(page.locator('[data-support] a')).toHaveAttribute('href', 'mailto:support@example.test');
});

test('preview pricing fixtures never arm the public TEST checkout selector', async ({ page }) => {
  await page.goto('/directions/pricing/linked/?checkout=test');
  await expect(page.locator('[data-checkout-mode-badge]')).toBeHidden();
  for (const period of PERIODS) {
    await expect(page.locator(`article[data-plan="pro"] [data-subscribe][data-period="${period}"]`)).toHaveAttribute('href', subscribeUrl('pro', period, PRICING_STATES.linked)!);
    await expect(page.locator(`article[data-plan="business"] [data-subscribe][data-period="${period}"]`)).toBeDisabled();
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
    if (id === 'pro') await expect(card.locator('[data-subscribe][data-period="yearly"]')).toHaveAttribute('href', subscribeUrl('pro', 'yearly', PRICING_STATES.linked)!);
    else await expect(card.locator('[data-subscribe][data-period="yearly"]')).toBeDisabled();
    await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeHidden();
  }
  await page.locator('article[data-plan="pro"] label[data-switch="monthly"]').click();
  expect(await peoplePositions()).toEqual(before);
  await assertOneVisiblePricePerCard('monthly');
  for (const id of cards) await expect(page.locator(`#billing-${id}-monthly`)).toBeChecked();
  for (const id of PAID) {
    const card = page.locator(`article[data-plan="${id}"]`);
    await expect(card.locator('[data-price="founding"][data-period="monthly"]')).toBeVisible();
    if (id === 'pro') await expect(card.locator('[data-subscribe][data-period="monthly"]')).toHaveAttribute('href', subscribeUrl('pro', 'monthly', PRICING_STATES.linked)!);
    else await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeDisabled();
    await expect(card.locator('[data-subscribe][data-period="yearly"]')).toBeHidden();
  }
  for (const id of PAID) {
    await expect(page.locator(`article[data-plan="${id}"] [data-months-free]`)).toHaveCount(1);
    await expect(page.locator(`article[data-plan="${id}"] .price-note`)).toHaveCount(0);
  }
});

for (const width of [768, 1280]) {
  test(`pricing, Pro and Business align while Free and Enterprise stack at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/directions/pricing/linked/');
    await page.evaluate(async () => { await document.fonts.ready; });
    const sectionTops = () => page.locator('article[data-plan]').evaluateAll((cards) => {
      const selectors = [
        ':scope > h3, :scope > .plan-title-row h3', ':scope > .plan-for', ':scope > .plan-billing',
        ':scope > .plan-list-prices', ':scope > .plan-launch-prices',
        ':scope > .plan-facts > .plan-projects', ':scope > .plan-facts > .plan-users',
        ':scope > .plan-facts > .plan-ai', ':scope > .business-usage', ':scope > .plan-cta-slot',
      ];
      return cards.map((card) => ({
        id: card.getAttribute('data-plan'),
        row: Math.round(card.getBoundingClientRect().top),
        height: card.getBoundingClientRect().height,
        tops: selectors.map((selector) => card.querySelector(selector)?.getBoundingClientRect().top ?? null),
      }));
    });
    const assertAligned = async () => {
      const cards = await sectionTops();
      expect(cards.map((card) => card.id)).toEqual(['free', 'pro', 'business', 'enterprise']);
      for (const card of cards) {
        expect(card.tops[0], `${card.id}: heading exists`).not.toBeNull();
        expect(card.tops.at(-1), `${card.id}: checkout/contact slot exists`).not.toBeNull();
      }
      const rows = new Map<number, typeof cards>();
      for (const card of cards) rows.set(card.row, [...(rows.get(card.row) ?? []), card]);
      expect([...rows.values()].map((row) => row.length), `layout rows at ${width}px`).toEqual(width === 768 ? [1, 1, 1, 1] : [3, 1]);
      if (width === 1280) {
        const free = cards[0];
        const paid = cards.slice(1, 3);
        expect(free.height, 'Free occupies the first left-column row').toBeLessThan(Math.min(...paid.map((card) => card.height)) - 10);
        for (let section = 0; section < paid[0].tops.length; section++) {
          const tops = paid.map((card) => card.tops[section]);
          expect(tops.every((top) => top !== null), `section ${section} exists on both paid cards`).toBe(true);
          expect(Math.max(...tops as number[]) - Math.min(...tops as number[]), `paid section ${section} at ${width}px`).toBeLessThan(1.5);
        }
      }
    };
    let lastAlignmentError: unknown;
    await expect.poll(async () => {
      try { await assertAligned(); return true; } catch (error) { lastAlignmentError = error; return false; }
    }).toBe(true).catch(() => { throw lastAlignmentError; });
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
    if (id === 'pro') await expect(card.locator('[data-subscribe][data-period="monthly"]')).toHaveAttribute('href', subscribeUrl('pro', 'monthly', PRICING_STATES.closed)!);
    else await expect(card.locator('[data-subscribe][data-period="monthly"]')).toBeDisabled();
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
  const trigger = page.locator('article[data-plan="pro"] [data-period="monthly"] .pricing-info-trigger');
  const help = page.locator('#launch-help-pro-monthly');
  await expect(help).toBeHidden();
  await trigger.hover();
  await expect(help).toBeVisible();
  await trigger.focus();
  await expect(help).toBeVisible();
  await expect(help).toContainText('30% off for the first 30 paid subscriptions.');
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

test('pricing, active-user help shares the keyboard and pointer behavior and both triggers have dashed underlines', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/directions/pricing/linked/');
  const trigger = page.locator('article[data-plan="business"] .plan-users .pricing-info-trigger');
  const help = page.locator('#active-user-help');
  const launchTrigger = page.locator('article[data-plan="pro"] [data-period="monthly"] .pricing-info-trigger');
  for (const button of [trigger, launchTrigger]) {
    expect(await button.evaluate((element) => getComputedStyle(element).textDecorationStyle)).toBe('dashed');
  }
  await expect(help).toBeHidden();
  await trigger.hover();
  await expect(help).toBeVisible();
  await trigger.focus();
  await expect(help).toBeVisible();
  await expect(help).toHaveText('An active user edits or executes a data query, including local execution in a shared cloud project. Loading table or dashboard data counts when it executes a query. Viewing metadata such as table/query lists, schemas and dashboard definitions is free. Each user counts once per Business billing month.');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(help).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.click();
  await expect(help).toBeVisible();
  await page.locator('article[data-plan="pro"] h3').click();
  await expect(help).toBeHidden();
  await trigger.click();
  await expect(help).toBeVisible();
  await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
  await expect(help).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('pricing, active-user help stays within its card at narrow, wrap and desktop widths', async ({ page }) => {
  for (const width of [320, 390, 699, 700, 744, 1039, 1040, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/directions/pricing/linked/');
    const trigger = page.locator('article[data-plan="business"] .plan-users .pricing-info-trigger');
    const help = page.locator('#active-user-help');
    await trigger.hover();
    await expect(help).toBeVisible();
    const box = await help.boundingBox();
    const card = await page.locator('article[data-plan="business"]').boundingBox();
    expect(box!.x, `tooltip left at ${width}px`).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width, `tooltip right at ${width}px`).toBeLessThanOrEqual(width);
    expect(box!.x, `tooltip inside card left at ${width}px`).toBeGreaterThanOrEqual(card!.x - 2);
    expect(box!.x + box!.width, `tooltip inside card right at ${width}px`).toBeLessThanOrEqual(card!.x + card!.width + 2);
  }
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
