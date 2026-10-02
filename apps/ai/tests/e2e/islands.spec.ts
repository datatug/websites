import { expect, test } from '@playwright/test';
import { openGrid } from './helpers';

test.describe('investigation trace', () => {
  test('a collapsed step expands to show its evidence and collapses again', async ({ page }) => {
    await page.goto('/');
    const step = page.locator('.step[data-step="country"]');
    const head = step.locator('.step__head');
    await expect(head).toHaveAttribute('aria-expanded', 'false');
    await expect(step.locator('.step__facts')).toBeHidden();
    await head.click();
    await expect(head).toHaveAttribute('aria-expanded', 'true');
    await expect(step.locator('.step__facts')).toBeVisible();
    await expect(step.locator('.step__facts')).toContainText('Geo.Country');
    await expect(step.locator('[data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'in-development');
    await head.click();
    await expect(head).toHaveAttribute('aria-expanded', 'false');
  });

  test('expand all opens every step', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-trace-all]').click();
    await expect(page.locator('.step[data-open="true"]')).toHaveCount(7);
  });

  test('the true run figures appear in the evidence', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-trace-all]').click();
    const trace = page.locator('[data-trace]');
    await expect(trace).toContainText('412');
    await expect(trace).toContainText('USA, Czech Republic, Netherlands');
    await expect(trace).toContainText('country_aliases.alias → population_wb.country');
  });
});

test.describe('result grid and chart', () => {
  test('AG Grid renders the 24 country rows with the DataTug theme', async ({ page }) => {
    await page.goto('/');
    await openGrid(page);
    expect(await page.locator('.dt-grid .ag-row').count()).toBeGreaterThan(5);
    await expect(page.locator('.dt-grid .ag-theme-quartz, .dt-grid .ag-root-wrapper').first()).toBeVisible();
    await expect(page.locator('[data-result-count]')).toHaveText('24 of 24 countries');
    // sorted by sales per million, descending: Ireland first
    await expect(page.locator('.dt-grid .ag-row[row-index="0"]')).toContainText('Ireland');
  });

  test('sorting and filtering the grid drive the chart; clicking a bar selects the row', async ({ page }) => {
    await page.goto('/');
    await openGrid(page);
    await expect(page.locator('.rbar').first()).toContainText('Ireland');
    // sort by Sales (the USA has the largest total)
    await page.locator('.dt-grid .ag-header-cell', { hasText: 'Sales, USD' }).click();
    await page.locator('.dt-grid .ag-header-cell', { hasText: 'Sales, USD' }).click();
    await expect(page.locator('.rbar').first()).toContainText('USA');
    // filter by country text
    await page.locator('.dt-grid .ag-floating-filter input').first().fill('Fin');
    await expect(page.locator('[data-result-count]')).toHaveText('1 of 24 countries');
    await expect(page.locator('.rbar')).toHaveCount(1);
    await page.locator('.rbar').first().click();
    await expect(page.locator('.rbar').first()).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.dt-grid .ag-row-selected')).toHaveCount(1);
  });

  test('the grid follows the theme with no reload', async ({ page }) => {
    await page.goto('/');
    await openGrid(page);
    const bg = () => page.locator('.dt-grid .ag-root-wrapper').evaluate((el) => getComputedStyle(el).backgroundColor);
    const light = await bg();
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect.poll(bg).not.toBe(light);
  });
});

test.describe('meaning inspector', () => {
  test('choosing a value swaps the graph; selecting a node shows its evidence', async ({ page }) => {
    await page.goto('/');
    await page.locator('#meaning').scrollIntoViewIfNeeded();
    await page.locator('[data-meaning-select]').selectOption('USA');
    const panel = page.locator('[data-panel="USA"]');
    await expect(panel).toBeVisible();
    await expect(page.locator('[data-panel="IRL"]')).toBeHidden();
    await panel.locator('[data-node="alias"]').click();
    await expect(panel.locator('[data-ev="alias"]')).toContainText('matched by hand');
    await expect(panel.locator('[data-ev="alias"]')).toContainText('United States');
  });
});

test.describe('learning card', () => {
  test('confirming moves the relationship from observed to confirmed', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-learn]');
    await expect(card).toHaveAttribute('data-state', 'observed');
    await card.getByRole('button', { name: 'Confirm for the team' }).click();
    await expect(card).toHaveAttribute('data-state', 'confirmed');
    await expect(card.getByText('Confirmed by you')).toBeVisible();
  });
});

test.describe('honest statuses come from one registry', () => {
  test('pills for the same feature agree everywhere on the page', async ({ page }) => {
    await page.goto('/');
    const pairs = await page.locator('[data-feature]').evaluateAll((els) => els.map((e) => [e.getAttribute('data-feature'), e.getAttribute('data-status')]));
    const byFeature = new Map<string, Set<string>>();
    for (const [f, s] of pairs as [string, string][]) byFeature.set(f, (byFeature.get(f) ?? new Set()).add(s));
    for (const [f, s] of byFeature) expect([f, [...s].length]).toEqual([f, 1]);
    expect([...(byFeature.get('ovdb-directory') ?? [])]).toEqual(['planned']);
    expect([...(byFeature.get('dtql-joins') ?? [])]).toEqual(['available']);
    expect([...(byFeature.get('uibubbles-runtime') ?? [])]).toEqual(['planned']);
  });

  test('the Russian page shows the same statuses', async ({ page }) => {
    await page.goto('/ru/');
    expect(await page.locator('[data-feature="ovdb-directory"]').first().getAttribute('data-status')).toBe('planned');
    await expect(page.locator('[data-feature="ovdb-directory"]').first()).toContainText('В планах');
  });
});

test.describe('grounded follow-up', () => {
  test('observations highlight the rows they are based on and select them on click', async ({ page }) => {
    await page.goto('/');
    await openGrid(page);
    const obs = page.locator('[data-obs-rows="USA"]');
    await expect(obs).toContainText('largest total (523.06)');
    await expect(obs).toContainText('1.53 per million');
    await expect(page.locator('[data-feature="data-observations"]')).toHaveAttribute('data-status', 'in-development');
    await obs.hover();
    await expect(page.locator('.dt-grid .dt-row-linked')).toHaveCount(1);
    await obs.click();
    await expect(page.locator('.dt-grid .ag-row-selected')).toHaveCount(1);
    await expect(page.locator('.dt-grid .ag-row-selected')).toContainText('USA');
    await expect(page.locator('.rbar[aria-pressed="true"]')).toContainText('USA');
    await page.locator('[data-obs-rows="IRL,CZE"]').click();
    await expect(page.locator('.dt-grid .ag-row-selected')).toHaveCount(2);
  });
});
