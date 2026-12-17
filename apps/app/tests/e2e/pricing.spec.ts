import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PRICING } from '@datatug/site-kit/pricing/data.mjs';
import { businessUsageCents, contactUrl, foundingCents, formatMoney, listCents } from '@datatug/site-kit/pricing/lib.mjs';
import { failOnConsoleErrors, overflowX } from './helpers';

/**
 * /en/pricing/ (datatug.app; /pricing/ on datatug.io before it moved): the monthly and yearly switch works with a keyboard, every Subscribe button follows the data (inert while no
 * address is set, a link to exactly that address when one is), the launch price is visibly labelled while the offer is
 * open (and absent once `PRICING.founding.open` is false), and the page fits and passes axe. The tests follow the data, so the
 * one-line change that closes the offer needs no test change. The states the real data does not have before launch
 * (addresses set, launch offer closed, VAT on, invitations on) are in pricing-states.spec.ts.
 */
/** The page, at its new address (it was /pricing/ on datatug.io). */
const PAGE = '/en/pricing/';
const PAID = ['pro', 'business'];
const PERIODS = ['monthly', 'yearly'] as const;
const OPEN = PRICING.founding.open;

test('pricing: base guarantee sits beside Plans, wraps on mobile and supports hover, focus and dismissal', async ({ page }, testInfo) => {
  const check = failOnConsoleErrors(page);
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(PAGE);
    const heading = page.locator('.pricing-heading-row h2');
    const trigger = page.getByRole('button', { name: `${PRICING.guaranteeDays}-day money-back guarantee`, exact: true });
    const help = page.locator('#guarantee-help');
    await trigger.scrollIntoViewIfNeeded();
    const [titleBox, triggerBox] = await Promise.all([heading.boundingBox(), trigger.boundingBox()]);
    await expect(heading).toHaveText('Plans');
    if (width === 1280) {
      expect(triggerBox!.x).toBeGreaterThan(titleBox!.x + titleBox!.width);
      expect(Math.abs(titleBox!.y - triggerBox!.y)).toBeLessThan(30);
    } else {
      expect(triggerBox!.y).toBeGreaterThanOrEqual(titleBox!.y + titleBox!.height);
    }
    await expect(help).toContainText(`Pro and Business base subscriptions: full refund within ${PRICING.guaranteeDays} days of your first payment, monthly or annual.`);
    await expect(help).toContainText('Usage charges, prepaid capacity and SSO have separate terms.');
    await trigger.hover();
    await expect(help).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(help).toBeHidden();
    await trigger.focus();
    await expect(help).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(help).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(help).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const helpBox = (await help.boundingBox())!;
    expect(helpBox.x).toBeGreaterThanOrEqual(0);
    expect(helpBox.x + helpBox.width).toBeLessThanOrEqual(width);
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await page.screenshot({ path: testInfo.outputPath(`guarantee-${width}.png`) });
    await heading.click();
    await expect(help).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  }
  check();
});

test('pricing: Pro and Business start monthly and keyboard switching either synchronizes both', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(PAGE);
  await expect(page.locator('h1')).toHaveText('Pricing. Start free. Build shared knowledge. Grow together.');
  await expect(page.locator('.pricing-page')).toContainText('Explore on your own or collaborate in public for free. Upgrade for shared team projects.');
  const pro = page.locator('article[data-plan="pro"]');
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toBeVisible();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toBeHidden();
  const cards = PAID;
  await expect(page.locator('article[data-plan="free"] [data-billing]')).toHaveCount(0);
  await expect(page.locator('article[data-plan="free"] [data-price="list"]')).toHaveText('€0');
  for (const id of cards) {
    await expect(page.locator(`#billing-${id}-monthly`)).toBeChecked();
    await expect(page.getByRole('group', { name: `Billing period for ${PRICING.plans.find((p) => p.id === id)!.name}` }).getByRole('radio')).toHaveCount(2);
  }
  await expect(page.locator('article[data-plan="free"] [data-months-free], article[data-plan="enterprise"] [data-months-free], article[data-plan="enterprise"] [data-billing]')).toHaveCount(0);

  // Tab to the switch, then the arrow key: a radio group's own keyboard behaviour
  await page.locator('#billing-business-monthly').focus();
  await page.keyboard.press('ArrowRight');
  for (const id of cards) await expect(page.locator(`#billing-${id}-yearly`)).toBeChecked();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-price="list"][data-period="yearly"]')).toHaveText('€190');
  if (OPEN) await expect(pro.locator('[data-price="founding"][data-period="yearly"]')).toHaveText(formatMoney(foundingCents(PRICING.plans.find((p) => p.id === 'pro')!, 'yearly')!));
  else await expect(pro.locator('[data-price="founding"]')).toHaveCount(0);
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toBeHidden();
  await expect(pro.locator('[data-months-free]')).toContainText('2 months free');
  // the button of the shown period is the only one shown
  await expect(pro.locator('[data-subscribe][data-period="yearly"]')).toBeVisible();
  await expect(pro.locator('[data-subscribe][data-period="monthly"]')).toBeHidden();

  await page.locator('#billing-pro-yearly').focus();
  await page.keyboard.press('ArrowLeft');
  for (const id of cards) await expect(page.locator(`#billing-${id}-monthly`)).toBeChecked();
  await expect(pro.locator('[data-price="list"][data-period="monthly"]')).toHaveText('€19');
  if (OPEN) await expect(pro.locator('[data-price="founding"][data-period="monthly"]')).toHaveText(formatMoney(foundingCents(PRICING.plans.find((p) => p.id === 'pro')!, 'monthly')!));
  check();
});

test('pricing: without JavaScript, each native card switch still changes its own price', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(PAGE);
  await page.locator('article[data-plan="business"] label[data-switch="yearly"]').click();
  await expect(page.locator('#billing-business-yearly')).toBeChecked();
  await expect(page.locator('article[data-plan="business"] [data-price="list"][data-period="yearly"]')).toBeVisible();
  await expect(page.locator('article[data-plan="business"] [data-subscribe][data-period="yearly"]')).toBeVisible();
  await expect(page.locator('#billing-pro-monthly')).toBeChecked();
  await expect(page.locator('article[data-plan="pro"] [data-price="list"][data-period="monthly"]')).toBeVisible();
  await ctx.close();
});

test('pricing: while the offer is open the launch price is a visible, labelled line under the list price, for every paid plan and period; once it is closed there is none', async ({ page }) => {
  await page.goto(PAGE);
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const plan = PRICING.plans.find((p) => p.id === id)!;
      const card = page.locator(`article[data-plan="${id}"]`);
      await expect(card.locator(`[data-price="list"][data-period="${period}"]`)).toHaveText(formatMoney(listCents(plan, period)!));
      const line = card.locator(`[data-founding-line]:visible`);
      if (OPEN) {
        await expect(line).toHaveCount(1);
        await expect(line.locator('.pricing-info-trigger')).toHaveText('Launch price');
        await expect(line.locator(`[data-price="founding"][data-period="${period}"]`)).toHaveText(formatMoney(foundingCents(plan, period)!));
        await expect(line).toContainText('30% off for life');
      } else {
        await expect(line).toHaveCount(0);
      }
    }
  }
});

/** Whether this build was armed for live Pro checkout (the build variable the deploy passes, exactly '1'). */
// Business is forced Coming soon at launch in PricingView.astro (BUSINESS_COMING_SOON = true): https://github.com/datatug/websites/issues/289
const BUSINESS_ARMED = false;
const businessUrl = (period: string, test = false) => `https://datatug.app/business/checkout?planID=datatug-business-usage-${period === 'yearly' ? 'annual' : 'monthly'}${test ? '&checkout=test' : ''}`;
const ARMED = process.env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED === '1';
/** What datatug.io's page opened before the page moved (origin/main 7a07eb58), character for character. */
const TODAY = {
  armed: { monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly', yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly' },
  test: { monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly&checkout=test', yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly&checkout=test' },
};

test('pricing: Pro\'s Subscribe follows the build\'s arm (today\'s address when armed, unavailable when not) and Business follows its independent arm', async ({ page }) => {
  await page.goto(PAGE);
  for (const period of PERIODS) {
    if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
    for (const id of PAID) {
      const button = page.locator(`article[data-plan="${id}"] [data-subscribe][data-period="${period}"]`);
      if (id === 'pro' ? ARMED : BUSINESS_ARMED) {
        await expect(button).toHaveAttribute('data-subscribe', 'available');
        await expect(button).toHaveAttribute('href', id === 'business' ? businessUrl(period) : TODAY.armed[period]);
        await expect(button).toContainText(`Subscribe ${period}`);
        continue;
      }
      await expect(button).toBeDisabled();
      await expect(button).toContainText(id === 'business' ? 'Coming soon' : 'Subscribe unavailable');
    }
  }
  const enterprise = page.locator('article[data-plan="enterprise"] .plan-cta .btn');
  const contact = contactUrl();
  if (contact === null) await expect(enterprise).toBeDisabled();
  else await expect(enterprise).toHaveAttribute('href', contact);
  await expect(page).toHaveURL(/\/en\/pricing\/$/);
  await expect(page.locator('a[data-subscribe="available"]')).toHaveCount((ARMED ? 2 : 0) + (BUSINESS_ARMED ? 2 : 0));
  await expect(page.locator('article[data-plan="business"] a')).toHaveCount(BUSINESS_ARMED ? 2 : 0);
});

// ---- no referrer on the way to the checkout ----
// Production's pricing page (datatug.io, `<meta name="referrer" content="no-referrer">`) sent no Referer when Subscribe was clicked. The landing's own policy is `same-origin`, and Subscribe is
// now a same-origin navigation (datatug.app to datatug.app/subscribe), so without the page's own policy the app would receive the page's full address with whatever its query string holds.
// The page is served to the browser AS https://datatug.app/en/pricing/ (the built site, with its real headers, fetched from the test server), so that origins and the policy behave as they will; every
// request to the app's own paths is answered by a stub and recorded: nothing reaches the app.
const SERVER = process.env.E2E_BASE_URL ?? `http://localhost:${process.env.E2E_PORT ?? 4351}`;
async function servedAsProduction(page: import('@playwright/test').Page) {
  const seen: { path: string; referer: string | null }[] = [];
  await page.route('https://datatug.app/**', async (route) => {
    const url = new URL(route.request().url());
    if (['/subscribe', '/business/checkout', '/home', '/login'].includes(url.pathname)) {
      seen.push({ path: url.pathname + url.search, referer: route.request().headers()['referer'] ?? null });
      await route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>app stub</title><h1>app stub</h1>' });
      return;
    }
    await route.fulfill({ response: await route.fetch({ url: `${SERVER}${url.pathname}${url.search}` }) });
  });
  return seen;
}

test.describe('no referrer', () => {
  test('control: a link on another page of the site (policy same-origin) to the app sends the page\'s address, so this harness would see a Referer', async ({ page }) => {
    const seen = await servedAsProduction(page);
    await page.goto('https://datatug.app/en/terms/?probe=1');
    await page.locator('.site-footer a', { hasText: 'Open app' }).click();
    await page.waitForURL('https://datatug.app/home');
    expect(seen).toEqual([{ path: '/home', referer: 'https://datatug.app/en/terms/?probe=1' }]);
    expect(await page.evaluate(() => document.referrer)).toBe('https://datatug.app/en/terms/?probe=1');
  });

  test('the page declares no-referrer, as datatug.io\'s did, and every Subscribe link says so too', async ({ page }) => {
    await page.goto(`${PAGE}?checkout=test`);
    await expect(page.locator('meta[name="referrer"]')).toHaveAttribute('content', 'no-referrer');
    await expect(page.locator('meta[name="referrer"]')).toHaveCount(1);
    const links = page.locator('a[data-subscribe="available"]');
    expect(await links.count()).toBeGreaterThanOrEqual(2);
    for (const rel of await links.evaluateAll((els) => els.map((e) => e.getAttribute('rel')))) expect(rel).toBe('noreferrer');
  });

  for (const period of PERIODS) {
    test(`a click on the server-built Subscribe link (${period}) sends no Referer and leaves document.referrer empty`, async ({ page }) => {
      test.skip(!ARMED, 'the server-built link exists only in a build armed for live Pro checkout (PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED=1)');
      const seen = await servedAsProduction(page);
      await page.goto('https://datatug.app/en/pricing/?period=yearly&probe=secret-in-the-query');
      await page.locator(`article[data-plan="pro"] label[data-switch="${period}"]`).click();
      const link = page.locator(`article[data-plan="pro"] a[data-subscribe][data-period="${period}"]`);
      await expect(link).toHaveAttribute('rel', 'noreferrer');
      await link.click();
      await page.waitForURL(TODAY.armed[period]);
      expect(seen).toEqual([{ path: `/subscribe?plan=pro&period=${period}`, referer: null }]);
      expect(await page.evaluate(() => document.referrer)).toBe('');
    });
  }

  for (const period of PERIODS) {
    test(`a click on the script-built Subscribe link on the TEST rail (${period}) sends no Referer and leaves document.referrer empty`, async ({ page }) => {
      const seen = await servedAsProduction(page);
      await page.goto('https://datatug.app/en/pricing/?checkout=test&probe=secret-in-the-query');
      await page.locator(`article[data-plan="pro"] label[data-switch="${period}"]`).click();
      const link = page.locator(`article[data-plan="pro"] a[data-subscribe][data-period="${period}"]`);
      await expect(link).toHaveAttribute('rel', 'noreferrer');
      await link.click();
      await page.waitForURL(TODAY.test[period]);
      expect(seen).toEqual([{ path: `/subscribe?plan=pro&period=${period}&checkout=test`, referer: null }]);
      expect(await page.evaluate(() => document.referrer)).toBe('');
    });
  }

  test('"Try DataTug free" sends no Referer either (the page\'s own policy, not the link\'s)', async ({ page }) => {
    const seen = await servedAsProduction(page);
    await page.goto('https://datatug.app/en/pricing/?probe=1');
    await page.locator('article[data-plan="free"] a.btn').click();
    await page.waitForURL('https://datatug.app/home');
    expect(seen).toEqual([{ path: '/home', referer: null }]);
  });
});

// ---- the explicit TEST rail (?checkout=test), moved with the page from datatug.io's checkout tests (tests/checkout/pro.spec.ts there) ----
// Subscribe leaves for https://datatug.app/subscribe; the app is not part of this test, so that navigation is intercepted and the address it ends on is what is checked.

test.describe('the TEST rail', () => {
  const seen = new WeakMap<import('@playwright/test').Page, string[]>();
  test.beforeEach(async ({ page }) => {
    const urls: string[] = []; seen.set(page, urls);
    await page.route('https://datatug.app/**', async (route) => {
      urls.push(route.request().url());
      await route.fulfill({ contentType: 'text/html', body: '<h1>App checkout hand-off fixture</h1>' });
    });
  });

  for (const period of PERIODS) test(`armed Business ${period} TEST click stays on the app TEST catalogue and strips page noise`, async ({ page }) => {
    test.skip(!BUSINESS_ARMED, 'Business requires its separate deployment arm');
    await page.goto(`${PAGE}?checkout=test&token=untrusted&coupon=ignored`);
    await page.locator(`article[data-plan="business"] label[data-switch="${period}"]`).click();
    await page.locator(`article[data-plan="business"] a[data-period="${period}"]`).click();
    await expect(page).toHaveURL(businessUrl(period, true));
    expect(seen.get(page)).toEqual([businessUrl(period, true)]);
  });

  test('?checkout=test shows the test-mode badge, makes Pro\'s two Subscribe links today\'s TEST addresses (armed or not), keeps armed Business on TEST, and a click ends on the app\'s address', async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await page.goto(`${PAGE}?checkout=test`);
    await expect(page.locator('[data-checkout-mode-badge]')).toBeVisible();
    await expect(page.locator('[data-checkout-mode-badge]')).toContainText('Test mode — no live payment or live plan activation.');
    const pro = page.locator('article[data-plan="pro"]');
    await expect(pro.locator('a[data-subscribe="available"][data-period="monthly"]')).toHaveAttribute('href', TODAY.test.monthly);
    await expect(pro.locator('a[data-subscribe="available"][data-period="yearly"]')).toHaveAttribute('href', TODAY.test.yearly);
    await expect(pro.locator('a[data-subscribe="available"][data-period="monthly"]')).toHaveText('Subscribe monthly to Pro');
    if (BUSINESS_ARMED) {
      for (const period of PERIODS) await expect(page.locator(`article[data-plan="business"] a[data-period="${period}"]`)).toHaveAttribute('href', businessUrl(period, true));
    } else await expect(page.locator('article[data-plan="business"] button[data-subscribe="unavailable"][data-period="monthly"]')).toBeDisabled();
    await expect(page.locator('a[data-subscribe="available"]')).toHaveCount(BUSINESS_ARMED ? 4 : 2);
    await pro.locator('label[data-switch="yearly"]').click();
    await pro.locator('a[data-subscribe][data-period="yearly"]').click();
    await expect(page).toHaveURL(TODAY.test.yearly);
    expect(seen.get(page)).toEqual([TODAY.test.yearly]);
    check();
  });

  test('every link to this page, in the header (desktop and menu) and the footer, keeps the TEST selector', async ({ page }) => {
    await page.goto(`${PAGE}?checkout=test`);
    const hrefs = await page.locator('a[href^="/en/pricing"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    expect(hrefs.length).toBeGreaterThanOrEqual(3);
    for (const href of hrefs) expect(href).toBe(`${PAGE}?checkout=test`);
    // without the selector they are plain
    await page.goto(PAGE);
    for (const href of await page.locator('a[href^="/en/pricing"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')))) expect(href).toBe(PAGE);
  });

  test('an invalid selector (?checkout=live) closes Pro\'s links, and the selector on another path of the site arms nothing', async ({ page }) => {
    await page.goto(`${PAGE}?checkout=live`);
    for (const period of PERIODS) {
      const control = page.locator(`article[data-plan="pro"] [data-subscribe][data-period="${period}"]`);
      await expect(control).toBeDisabled();
      await expect(control).toHaveText('Checkout link unavailable');
    }
    await expect(page.locator('[data-checkout-mode-badge]')).toBeHidden();
    await expect(page.locator('a[data-subscribe="available"]')).toHaveCount(0);
    expect(seen.get(page)).toEqual([]);
  });

  test('a cancelled checkout returns with ?period=yearly (and the selector): the yearly prices and link are shown', async ({ page }) => {
    await page.goto(`${PAGE}?period=yearly&checkout=test`);
    await expect(page.locator('#billing-pro-yearly')).toBeChecked();
    await expect(page.locator('article[data-plan="pro"] [data-price="list"][data-period="yearly"]')).toBeVisible();
    await expect(page.locator('article[data-plan="pro"] a[data-subscribe][data-period="yearly"]')).toBeVisible();
    await expect(page.locator('article[data-plan="pro"] a[data-subscribe][data-period="yearly"]')).toHaveAttribute('href', TODAY.test.yearly);
  });
});

test('pricing: users and active-user illustrations explain access, overage and prepaid coverage', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto(PAGE);
  const included = PRICING.businessUsage.includedMau;
  const allActive = businessUsageCents(included + 3);
  const prepaid = businessUsageCents(included + 14, 10);
  const access = page.locator('[data-example="monthly-activity"]');
  const capacity = page.locator('[data-example="prepaid-capacity"]');
  await expect(access.locator('figcaption')).toContainText(`${included + 3} users have access. In the first paid month, even if all ${included + 3} are active, the extra charge is €0.`);
  await expect(access.locator('figcaption')).toContainText(`After that, if ${included} are active, all are included`);
  await expect(access.locator('figcaption')).toContainText(`${allActive.overageUsers} extra × €25 = ${formatMoney(allActive.monthlyOverageCents)} monthly overage on top of the Business base.`);
  await expect(capacity.locator('figcaption')).toContainText(`After your first paid month, ${included} included + 10 prepaid = ${prepaid.coveredUsers} covered each month.`);
  await expect(capacity.locator('figcaption')).toContainText(`${prepaid.overageUsers} extra × €25 = ${formatMoney(prepaid.monthlyOverageCents)} monthly overage on top of the Business base.`);
  const activityTrigger = page.locator('article[data-plan="business"] .plan-users .pricing-info-trigger');
  const activityHelp = page.locator('#active-user-help');
  await activityTrigger.click();
  await expect(activityHelp).toContainText('An active user edits or executes a data query, including local execution in a shared cloud project.');
  await expect(activityHelp).toContainText('Loading table or dashboard data counts when it executes a query.');
  await expect(activityHelp).toContainText('Viewing metadata such as table/query lists, schemas and dashboard definitions is free.');
  const helpBox = (await activityHelp.boundingBox())!;
  expect(helpBox.x).toBeGreaterThanOrEqual(0);
  expect(helpBox.x + helpBox.width).toBeLessThanOrEqual(360);
  await page.keyboard.press('Escape');
  await expect(activityHelp).toBeHidden();
  expect(await overflowX(page)).toBeLessThanOrEqual(0);
});

test('pricing: desktop stacks Free and Enterprise beside full-height Pro and Business', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(PAGE);
  await page.evaluate(async () => { await document.fonts.ready; });
  const boxes = await Promise.all(['free', 'pro', 'business', 'enterprise'].map((id) => page.locator(`article[data-plan="${id}"]`).boundingBox()));
  const [free, pro, business, enterprise] = boxes.map((box) => box!);
  expect(Math.max(free.y, pro.y, business.y) - Math.min(free.y, pro.y, business.y)).toBeLessThan(2);
  expect(free.height).toBeLessThan(Math.min(pro.height, business.height) - 10);
  for (const slot of ['.plan-billing', '.plan-launch-prices', '.business-usage']) {
    await expect(page.locator(`article[data-plan="free"] ${slot}`)).toBeHidden();
  }
  await expect(page.locator('article[data-plan="free"] .plan-title-row')).toContainText('Free€0');
  await expect(page.locator('article[data-plan="free"] .plan-list-prices')).toHaveCount(0);
  await expect(page.locator('article[data-plan="free"] .plan-projects dt')).toHaveText('Projects');
  for (const id of ['pro', 'business']) {
    await expect(page.locator(`article[data-plan="${id}"] .plan-projects dt`)).toHaveText('Projects');
    await expect(page.locator(`article[data-plan="${id}"] .plan-users dt`)).toHaveText('Users');
  }
  await expect(page.locator('article[data-plan="business"] .plan-projects dd')).toHaveText('Unlimited projects.');
  expect(enterprise.y).toBeGreaterThanOrEqual(free.y + free.height);
  expect(Math.abs(enterprise.x - free.x)).toBeLessThan(2);
  expect(Math.abs(enterprise.width - free.width)).toBeLessThan(2);
  expect(pro.x).toBeGreaterThan(free.x + free.width - 2);
  expect(business.x).toBeGreaterThan(pro.x + pro.width - 2);
  const stackBottom = enterprise.y + enterprise.height;
  expect(Math.abs(stackBottom - (pro.y + pro.height)), 'left stack matches Pro height').toBeLessThan(2);
  expect(Math.abs(stackBottom - (business.y + business.height)), 'left stack matches Business height').toBeLessThan(2);
  expect(await overflowX(page)).toBeLessThanOrEqual(0);
});

test('pricing: one-column cards retain Free, Pro, Business, Enterprise reading order', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(PAGE);
  const cards = page.locator('article[data-plan]');
  await expect(cards).toHaveCount(4);
  expect(await cards.evaluateAll((items) => items.map((item) => item.getAttribute('data-plan')))).toEqual(['free', 'pro', 'business', 'enterprise']);
  const boxes = await Promise.all([0, 1, 2, 3].map((index) => cards.nth(index).boundingBox()));
  for (let index = 1; index < boxes.length; index++) expect(boxes[index]!.y).toBeGreaterThan(boxes[index - 1]!.y + boxes[index - 1]!.height - 2);
});

test('pricing: painted hero and Who counts images load beside text and stack on mobile', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(PAGE);
    const heroCopy = page.locator('.pricing-hero-copy');
    const heroImage = page.locator('.pricing-hero-painting img');
    const whoCopy = page.locator('.who-intro > div');
    const whoImage = page.locator('.who-painting img');
    await whoImage.scrollIntoViewIfNeeded();
    for (const image of [heroImage, whoImage]) {
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      await expect(image).toHaveAttribute('width', '480');
      await expect(image).toHaveAttribute('height', '320');
    }
    const [heroTextBox, heroArtBox, whoTextBox, whoArtBox] = await Promise.all([heroCopy, heroImage, whoCopy, whoImage].map((item) => item.boundingBox()));
    if (width === 1280) {
      expect(heroArtBox!.x).toBeGreaterThan(heroTextBox!.x + heroTextBox!.width - 2);
      expect(whoArtBox!.x).toBeGreaterThan(whoTextBox!.x + whoTextBox!.width - 2);
    } else {
      expect(heroArtBox!.y).toBeGreaterThan(heroTextBox!.y + heroTextBox!.height - 2);
      expect(whoArtBox!.y).toBeGreaterThan(whoTextBox!.y + whoTextBox!.height - 2);
    }
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
  }
});

for (const width of [360, 390, 768, 1280]) {
  for (const period of ['monthly', 'yearly'] as const) {
    test(`pricing: no horizontal overflow (${width}px, ${period})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(PAGE);
      if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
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
      await page.goto(PAGE);
      if (period === 'yearly') await page.locator('article[data-plan="pro"] label[data-switch="yearly"]').click();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}
