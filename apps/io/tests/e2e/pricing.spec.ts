import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PRICING } from '../../src/data/pricing.mjs';
import { contactUrl, foundingCents, formatEuro, listCents, subscribeUrl } from '../../src/lib/pricing.mjs';
import { failOnConsoleErrors, overflowX } from './helpers';

/**
 * /pricing: the monthly and yearly switch works with a keyboard, every Subscribe button follows the data (inert while no
 * address is set, a link to exactly that address when one is), the Founding price is visibly labelled while the offer is
 * open (and absent once `PRICING.founding.open` is false), and the page fits and passes axe. The tests follow the data, so the
 * one-line change that closes the offer needs no test change. The states the real data does not have before launch
 * (addresses set, Founding closed, VAT on) are in pricing-states.spec.ts.
 */
const PAID = ['pro', 'team', 'business', 'company'];
const PERIODS = ['monthly', 'yearly'] as const;
const OPEN = PRICING.founding.open;

test('pricing: monthly is shown first; the keyboard moves the switch to yearly and back, and the prices follow', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/pricing/');
  await expect(page.locator('h1')).toContainText('Free to start');
  const pro = page.locator('article[data-plan="pro"]');
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toBeVisible();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toBeHidden();
  await expect(page.locator('#billing-monthly')).toBeChecked();
  // the switch is a group with a name, so a screen reader announces the radios with it
  await expect(page.getByRole('group', { name: 'Billing period' }).getByRole('radio')).toHaveCount(2);

  // Tab to the switch, then the arrow key: a radio group's own keyboard behaviour
  await page.locator('#billing-monthly').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#billing-yearly')).toBeChecked();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toHaveText('€190');
  if (OPEN) await expect(pro.locator('[data-price="founding"][data-period="yearly"]')).toHaveText(formatEuro(foundingCents(PRICING.plans.find((p) => p.id === 'pro')!, 'yearly')!));
  else await expect(pro.locator('[data-price="founding"]')).toHaveCount(0);
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toBeHidden();
  await expect(page.locator('label[data-switch="yearly"]')).toContainText('2 months free');
  // the button of the shown period is the only one shown
  await expect(pro.locator('[data-subscribe][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-subscribe][data-period="monthly"]')).toBeHidden();

  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#billing-monthly')).toBeChecked();
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toHaveText('€19');
  if (OPEN) await expect(pro.locator('[data-price="founding"][data-period="monthly"]')).toHaveText(formatEuro(foundingCents(PRICING.plans.find((p) => p.id === 'pro')!, 'monthly')!));
  check();
});

test('pricing: while the offer is open the Founding price is a visible, labelled line under the list price, for every paid plan and period; once it is closed there is none', async ({ page }) => {
  await page.goto('/pricing/');
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const plan = PRICING.plans.find((p) => p.id === id)!;
      const card = page.locator(`article[data-plan="${id}"]`);
      await expect(card.locator(`[data-price="list"][data-period="${period}"]`)).toHaveText(formatEuro(listCents(plan, period)!));
      const line = card.locator(`[data-founding-line]:visible`);
      if (OPEN) {
        await expect(line).toHaveCount(1);
        await expect(line).toContainText(`Founding Customers (first ${PRICING.founding.places} accounts): ${formatEuro(foundingCents(plan, period)!)}`);
      } else {
        await expect(line).toHaveCount(0);
      }
    }
  }
});

test('pricing: every Subscribe button follows the data: no address means a disabled button that goes nowhere, an address means a link to it', async ({ page }) => {
  await page.goto('/pricing/');
  const none = PAID.flatMap((id) => PERIODS.map((period) => ({ id, period, url: subscribeUrl(id, period) }))).filter((b) => b.url === null);
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const url = subscribeUrl(id, period);
      const button = page.locator(`article[data-plan="${id}"] [data-subscribe][data-period="${period}"]`);
      if (url === null) {
        await expect(button).toBeDisabled();
        await expect(button).toContainText('available at launch', { ignoreCase: true });
      } else {
        await expect(button).toHaveAttribute('href', url);
      }
    }
  }
  const enterprise = page.locator('article[data-plan="enterprise"] .plan-cta .btn');
  const contact = contactUrl();
  if (contact === null) await expect(enterprise).toBeDisabled();
  else await expect(enterprise).toHaveAttribute('href', contact);
  if (none.length > 0) {
    await page.locator('[data-subscribe="unavailable"]:visible').first().click({ force: true });
    await expect(page).toHaveURL(/\/pricing\/$/);
    expect(await page.locator('a[data-subscribe="available"]').count()).toBe(PAID.length * 2 - none.length);
  }
});

for (const width of [360, 390, 768, 1280]) {
  for (const period of ['monthly', 'yearly'] as const) {
    test(`pricing: no horizontal overflow (${width}px, ${period})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto('/pricing/');
      if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      await ctx.close();
    });
  }
}

for (const width of [1280, 390]) {
  for (const period of PERIODS) {
    test(`pricing: axe finds no serious or critical violation (${width}px, ${period})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto('/pricing/');
      if (period === 'yearly') await page.locator('label[data-switch="yearly"]').click();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}
