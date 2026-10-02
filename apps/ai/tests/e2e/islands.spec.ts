import { expect, test } from '@playwright/test';
import { LIVE, failOnConsoleErrors, openGrid, overflowX } from './helpers';

test('trace: every step shows whether it happened in the real run or is target behaviour, without expanding', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('#trace details.step');
  await expect(steps).toHaveCount(7);
  for (const s of await steps.all()) {
    const happened = (await s.getAttribute('data-happened')) === 'true';
    const tag = s.locator('summary .step__tag');
    await expect(tag).toBeVisible();
    await expect(tag).toHaveText(happened ? 'In the real run' : 'Target behaviour');
    // target behaviour names the feature and its status, and that status is never "Available"
    if (!happened) await expect(s.locator('summary [data-status]')).not.toHaveAttribute('data-status', 'available');
  }
  await expect(page.locator('#trace .trace__real')).toContainText('412');
  await expect(page.locator('#trace .trace__real')).toContainText('datatug query run sales/chinook-sales-per-capita');
  await expect(page.locator('#trace .trace__target [data-status]').first()).toHaveAttribute('data-status', LIVE ? 'available' : 'in-development');
});

test('trace: expand all, collapse all, and a single step by keyboard', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('#trace details.step');
  const all = page.locator('[data-trace-all]');
  await all.click();
  expect(await steps.evaluateAll((els) => els.every((e) => (e as HTMLDetailsElement).open))).toBe(true);
  await expect(all).toHaveText('Collapse all');
  await all.click();
  expect(await steps.evaluateAll((els) => els.some((e) => (e as HTMLDetailsElement).open))).toBe(false);
  await steps.nth(5).locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(steps.nth(5).locator('.step__code')).toBeVisible();
  await expect(steps.nth(5)).toContainText('No model');
});

test('result: the grid loads, and sorting it reorders the chart', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  await openGrid(page);
  const firstBar = page.locator('[data-result-chart] .rbar__name').first();
  await expect(firstBar).toHaveText('Ireland');
  await expect(page.locator('[data-result-count]')).toHaveText('24 of 24 countries');
  await expect(page.locator('.dt-grid')).toHaveAttribute('aria-label', 'Sales and population by country');
  await page.locator('.dt-grid [role="columnheader"][col-id="sales"]').click();
  await page.locator('.dt-grid [role="columnheader"][col-id="sales"]').click();
  await expect(firstBar).toHaveText('USA');
  // selecting a bar selects its row
  await page.locator('[data-result-chart] .rbar').first().click();
  await expect(page.locator('.dt-grid .ag-row-selected')).toContainText('USA');
  check();
});

test('result: filtering narrows both the grid and the chart, and says how many rows remain', async ({ page }) => {
  await page.goto('/');
  await openGrid(page);
  await page.locator('.dt-grid .ag-floating-filter input').first().fill('land');
  await expect(page.locator('[data-result-count]')).toHaveText('4 of 24 countries');
  const names = await page.locator('[data-result-chart] .rbar__name').allTextContents();
  expect(names.length).toBeGreaterThan(1);
  for (const n of names) expect(n.toLowerCase()).toContain('land');
});

test('result: the grid is ONE tab stop, with a skip link before it', async ({ page }) => {
  await page.goto('/');
  await openGrid(page);
  const skip = page.locator('.dt-skip-island');
  await skip.focus();
  await expect(skip).toBeVisible();
  // Tab from the skip link: into the grid, then out of it again within a few presses (not ~100 cells).
  let presses = 0;
  let inGrid = 0;
  for (; presses < 12; presses++) {
    await page.keyboard.press('Tab');
    const where = await page.evaluate(() => (document.activeElement?.closest('[data-result-grid]') ? 'grid' : document.activeElement?.closest('[data-result-chart]') ? 'chart' : 'other'));
    if (where === 'grid') inGrid++;
    if (where === 'chart') break;
  }
  expect(inGrid, 'tab stops inside the grid').toBeGreaterThanOrEqual(1);
  expect(inGrid, 'tab stops inside the grid').toBeLessThanOrEqual(6);
  expect(presses).toBeLessThan(12);
  // and the skip link really skips it
  await skip.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#result-after-grid')).toBeFocused();
});

test('result: if the grid cannot load, the static table stays and nothing is lost', async ({ page }) => {
  await page.goto('/?grid=fail');
  await page.locator('[data-result]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-result]')).toHaveAttribute('data-grid-failed', 'true');
  const table = page.locator('[data-result-fallback] table');
  await expect(table).toBeVisible();
  await expect(table.locator('tbody tr')).toHaveCount(24);
  await expect(table.locator('tbody tr').first()).toContainText('Ireland');
  await expect(page.locator('[data-result-loading]')).toBeHidden();
  await expect(page.locator('[data-result-chart] .rbar')).toHaveCount(10);
});

test('result: a follow-up observation highlights the rows it is computed from', async ({ page }) => {
  await page.goto('/');
  await openGrid(page);
  const leaders = page.locator('[data-obs-id="leaders"]');
  await expect(leaders).toHaveAttribute('data-obs-rows', 'IRL,CZE');
  await leaders.click();
  await expect(leaders).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.dt-grid .ag-row-selected')).toHaveCount(2);
  await expect(page.locator('#result-follow')).toContainText('Prototype');
});

test('Russian: the grid speaks Russian (headers, filter and screen-reader text) and country names are localized', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/ru/');
  await openGrid(page);
  await expect(page.locator('.dt-grid .ag-row').first()).toContainText('Ирландия');
  await expect(page.locator('[data-result-chart] .rbar__name').first()).toHaveText('Ирландия');
  const gridText = await page.locator('[data-result-grid]').evaluate((g) => {
    const out: string[] = [];
    g.querySelectorAll('*').forEach((e) => {
      for (const a of ['aria-label', 'aria-description', 'placeholder', 'title']) if (e.hasAttribute(a)) out.push(e.getAttribute(a)!);
      if (e.children.length === 0 && e.textContent?.trim()) out.push(e.textContent.trim());
    });
    return out;
  });
  const english = gridText.filter((t) => /\b(Press|Filter|Sort|Column|Row|Select|Loading|Search|Input|to|the)\b/.test(t) && !/[А-Яа-яЁё]/.test(t));
  expect(english, 'English left in the Russian grid').toEqual([]);
  check();
});

test('without JavaScript: steps and statuses are readable, the result is a real table with a static chart', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('#trace details.step summary .step__tag')).toHaveCount(7);
  await expect(page.locator('#trace details.step summary .step__tag').first()).toBeVisible();
  await expect(page.locator('[data-trace-all]')).toBeHidden();
  await expect(page.locator('[data-result-fallback] tbody tr')).toHaveCount(24);
  await expect(page.locator('[data-result-loading]')).toBeHidden();
  await expect(page.locator('[data-result-chart] li')).toHaveCount(10);
  await expect(page.locator('[data-meaning] [data-panel]').first()).toBeVisible();
  await ctx.close();
});

test('meaning: follow another value, select a node, read its evidence', async ({ page }) => {
  await page.goto('/');
  const root = page.locator('[data-meaning]');
  await root.scrollIntoViewIfNeeded();
  await root.locator('[data-meaning-select]').selectOption('USA');
  const panel = root.locator('[data-panel="USA"]');
  await expect(panel).toBeVisible();
  await expect(panel.locator('[data-ev="alias"]')).toContainText('matched by hand');
  await panel.locator('[data-node="meaning"]').click();
  await expect(panel.locator('[data-node="meaning"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.locator('[data-ev="meaning"]')).toContainText('concept');
  await expect(panel.locator('[data-ev="alias"]')).toBeHidden();
});

test('concept islands respond: confirm what DataTug noticed, pop a Bubble away', async ({ page }) => {
  await page.goto('/');
  const learn = page.locator('[data-learn]');
  await learn.locator('[data-learn-confirm]').click();
  await expect(learn).toHaveAttribute('data-state', 'confirmed');
  await expect(learn.locator('[data-learn-reset]')).toBeFocused();
  const chip = page.locator('[data-bubbles] [data-pop="chart"]');
  await chip.click();
  await expect(page.locator('[data-bubble="chart"]')).toBeHidden();
  await expect(chip).toHaveAttribute('aria-pressed', 'false');
});

test('expanding everything on a phone does not cause horizontal overflow', async ({ browser }) => {
  for (const path of ['/', '/ru/']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(path);
    await openGrid(page);
    await page.locator('[data-trace-all]').click();
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    await ctx.close();
  }
});
