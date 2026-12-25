import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const slugs = ['joins-vs-subqueries', 'window-functions', 'where-vs-having', 'group-by-and-having'];
for (const slug of slugs) {
  test(`${slug}: semantic metadata, links, accessibility and responsive layout`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`/en/learn/sql/${slug}/`);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://datatug.app/en/learn/sql/${slug}/`);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    // A lesson may add its own JSON-LD block (for example FAQPage) beside the layout's array.
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(text => JSON.parse(text)).flat();
    const article = schemas.find((item: { '@type': string[] }) => item['@type'].includes('Article'));
    expect(article.datePublished).toBe(['where-vs-having', 'group-by-and-having'].includes(slug) ? '2026-10-26' : '2026-10-25');
    expect(article.dateModified).toBe('2026-10-26');
    await expect(page.locator('.learn-header time').first()).toHaveAttribute('datetime', article.datePublished);
    if (article.datePublished !== article.dateModified) {
      await expect(page.locator('.learn-header time').last()).toHaveAttribute('datetime', article.dateModified);
      await expect(page.locator('.learn-header .editorial-note')).toContainText('Updated 26 October 2026');
    }
    await expect(page.locator('.learn-shell')).not.toContainText('Publication pending');
    const hrefs = await page.locator('.learn-shell a[href^="/"]').evaluateAll(links => [...new Set(links.map(a => a.getAttribute('href')!.split('#')[0]))]);
    for (const href of hrefs) expect((await request.get(href)).ok(), href).toBeTruthy();
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}`).toBeLessThanOrEqual(1);
    }
    const violations = (await new AxeBuilder({ page }).include('.learn-shell').analyze()).violations.filter(v => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).toContain(`https://datatug.app/en/learn/sql/${slug}/`);
  });
  test(`${slug}: no-JavaScript reading and exercise solutions`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${test.info().project.use.baseURL}/en/learn/sql/${slug}/`);
    if (slug !== 'group-by-and-having') {
      await expect(page.locator('.comparison-panel').first()).toBeVisible();
      await expect(page.locator('.comparison-panel').nth(1)).toBeVisible();
    } else await expect(page.locator('[data-example=aggregate-country] table')).toBeVisible();
    const solution = page.locator('.learn-exercise details').filter({ has: page.locator('summary', { hasText: 'Solution and checked result' }) }).first();
    await solution.locator(':scope > summary').click();
    await expect(solution.locator('table')).toBeVisible();
    await expect(page.locator('.copy-sql').first()).toBeHidden();
    await expect(page.locator('.run-full')).toHaveCount(0);
    await expect(page.locator('code .sql-table-link').first()).toBeVisible();
    await expect(page.locator('.open-result').first()).toBeVisible();
    await context.close();
  });
}
test('JOIN comparison changes rows, highlights customer and copies exact SQL', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/en/learn/sql/joins-vs-subqueries/');
  const widget = page.locator('[data-comparison]').first();
  await expect(widget.locator('[data-panel="join"] tbody tr:visible')).toHaveCount(10);
  await widget.locator('[data-panel="join"] .result-disclosure summary').click();
  await expect(widget.locator('[data-panel="join"] tbody tr:visible')).toHaveCount(412);
  await widget.locator('[data-highlight]').selectOption('1');
  await expect(widget.locator('[data-panel="join"] .matched-row')).toHaveCount(7);
  await widget.locator('[data-approach]').selectOption('exists');
  await expect(widget.locator('[data-panel="join"]')).toBeHidden();
  await expect(widget.locator('[data-panel="exists"] tbody tr')).toHaveCount(59);
  const code = widget.locator('[data-panel="exists"] .sql-code');
  await code.locator('button').click();
  await expect(code.locator('[role=status]')).toHaveText('SQL copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('WHERE EXISTS');
});
test('window comparisons and chart controls preserve exact-result fallback', async ({ page }) => {
  await page.goto('/en/learn/sql/window-functions/');
  const grain = page.locator('[data-comparison]').first();
  await grain.locator('[data-approach]').selectOption('group');
  await expect(grain.locator('[data-panel="group"] tbody tr')).toHaveCount(59);
  await grain.locator('[data-approach]').selectOption('window');
  await expect(grain.locator('[data-panel="window"] tbody tr:visible')).toHaveCount(10);
  await grain.locator('[data-panel="window"] .result-disclosure summary').click();
  await expect(grain.locator('[data-panel="window"] tbody tr:visible')).toHaveCount(412);
  await grain.locator('[data-highlight]').selectOption('2');
  await expect(grain.locator('[data-panel="window"] .matched-row')).toHaveCount(7);
  const ranking = page.locator('[data-comparison]').nth(1);
  await ranking.locator('[data-approach]').selectOption('frames');
  await expect(ranking.locator('[data-panel="frames"]')).toBeVisible();
  const chart = page.locator('[data-example="moving"] [data-learn-chart]');
  await chart.getByLabel('MovingAverage', { exact: true }).uncheck();
  await expect(chart.locator('[data-series="MovingAverage"]')).toBeHidden();
  await chart.getByLabel('MovingAverage', { exact: true }).check();
  await expect(chart.locator('[data-series="MovingAverage"]')).toBeVisible();
  await expect(page.locator('[data-example="moving"] table')).toBeVisible();
});

for (const [locale, name] of [['en', 'Learn'], ['ru', 'Обучение (страница на английском)']] as const) {
  test(`learning is discoverable from the ${locale} footer without crowding the primary header`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    const link = page.locator('.site-footer a[href="/en/learn/"]');
    await expect(link).toHaveAccessibleName(name);
    if (locale !== 'en') await expect(link).toHaveAttribute('hreflang', 'en');
    await expect(page.locator('.site-header a[href="/en/learn/"]')).toHaveCount(0);
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/en/learn/');
    await expect(page.locator('h1')).toHaveText('Learn SQL, databases and AI-assisted data work');
  });
}

async function expectSqlFrameContract(frame: Locator) {
  const query = (await frame.locator('code').textContent())!;
  const minimum = /\bOVER\s*\(/i.test(query) ? '3.25.0+' : /\b(?:WITH|VALUES)\b/i.test(query) ? '3.8.3+' : '3+';
  await expect(frame.locator('.sql-code-header .example-source')).toContainText(`SQLite ${minimum}`);
  const run = frame.getByRole('link', { name: 'Run in DataTug (Chinook; opens in a new tab)', includeHidden: true });
  await expect(run).toHaveAttribute('target', '_blank');
  await expect(run.locator('svg')).toHaveCount(1);
  await expect(run).toHaveText('Run in DataTug');
  await expect(frame.locator('.run-full, .full-results-note')).toHaveCount(0);
  await expect(frame.locator('.sql-code-actions > .run-sql + .copy-sql')).toHaveCount(1);
  await expect(frame.locator('.sql-code-actions > *')).toHaveCount(3);
  const queryDock = frame.getByRole('link', { name: 'Run in QueryDock (Chinook subset; opens in a new tab)', includeHidden: true });
  await expect(queryDock).toHaveText('Run in QueryDock');
  await expect(queryDock).toHaveAttribute('target', '_blank');
  const queryDockUrl = new URL((await queryDock.getAttribute('href'))!);
  expect(queryDockUrl.origin).toBe('https://querydock.run');
  expect(queryDockUrl.pathname).toMatch(/^\/sql\/example\/[a-f0-9]{64}\/[a-z][a-z0-9-]*\/[a-f0-9]{64}\/$/);
  expect(queryDockUrl.search).toBe('');
  expect(queryDockUrl.hash).toBe('');
  const source = frame.locator('.example-source a');
  if (!/WITH (?:candidates|sales)\(/.test(query)) {
    await expect(source).toHaveText('Chinook');
    await expect(source).toHaveAttribute('href', 'https://chinook.demodb.dev/');
    expect(await frame.locator('code .sql-table-link').count()).toBeGreaterThan(0);
  } else await expect(frame.locator('code .sql-table-link')).toHaveCount(0);
  for (const tableLink of await frame.locator('code .sql-table-link').all()) {
    const table = (await tableLink.textContent())!;
    expect(['Customer', 'Invoice']).toContain(table);
    const href = new URL((await tableLink.getAttribute('href'))!);
    expect(href.pathname).toBe('/project/github.com/datatug/datatug-demo-project/demo-project-1/-/search-schema/chinook');
    expect([...href.searchParams]).toEqual([['schema', 'main'], ['table', table]]);
    await expect(tableLink).toHaveAttribute('target', '_blank');
  }
  const target = new URL((await run.getAttribute('href'))!);
  const fragment = target.searchParams;
  expect(target.origin).toBe('https://datatug.app');
  expect(target.hash).toBe('');
  expect(target.pathname).toContain('/demo-project-1/-/query');
  expect(fragment.get('queryType')).toBe('sql');
  expect(fragment.has('ref')).toBe(false);
  expect(fragment.has('sql')).toBe(false);
  expect(fragment.get('q')).toBe(await frame.locator('code').textContent());
  expect(fragment.get('connection')).toBe('chinook-sqlite');
  expect(fragment.get('run')).toBe('1');
  const resultLink = frame.locator('xpath=..').locator('.open-result');
  await expect(resultLink).toHaveAttribute('href', (await run.getAttribute('href'))!);
  await expect(resultLink).toHaveAttribute('target', '_blank');
  await expect(resultLink).toHaveText('Open in DataTug app');
  await expect(resultLink).toHaveAttribute('aria-label', /^Open in DataTug app \(/);
  if (await resultLink.isVisible()) await expect(resultLink).toHaveAccessibleName(/^Open in DataTug app \(/);
  await expect(resultLink.locator('svg')).toHaveCount(1);
  const copy = frame.getByRole('button', { name: 'Copy SQL', includeHidden: true });
  await expect(copy.locator('svg')).toHaveCount(1);
  expect((await copy.textContent())?.trim()).toBe('');
}

for (const slug of slugs) {
  for (let group = 0; group < 3; group++) {
    test(`${slug}: SQL source headers and responsive RUN/copy controls — frame group ${group} of 3 (indices ≡ ${group} mod 3)`, async ({ page }) => {
      await page.goto(`/en/learn/sql/${slug}/`);
      const rejectAnalytics = page.getByRole('button', { name: 'Reject', exact: true });
      if (await rejectAnalytics.isVisible()) await rejectAnalytics.click();
      const frames = page.locator('.sql-code');
      const frameCount = await frames.count();
      expect(frameCount).toBeGreaterThan(5);
      for (let index = group; index < frameCount; index += 3) {
        await expectSqlFrameContract(frames.nth(index));
      }
    });
  }

  for (const width of [320, 390, 1280]) {
    test(`${slug}: responsive RUN/copy geometry, overflow and screenshots at ${width}px`, async ({ page }) => {
      await page.goto(`/en/learn/sql/${slug}/`);
      const rejectAnalytics = page.getByRole('button', { name: 'Reject', exact: true });
      if (await rejectAnalytics.isVisible()) await rejectAnalytics.click();
      const frames = page.locator('.sql-code');
      expect(await frames.count()).toBeGreaterThan(5);
      await page.setViewportSize({ width, height: 900 });
      const first = frames.first();
      await first.scrollIntoViewIfNeeded();
      const header = (await first.locator('.sql-code-header').boundingBox())!;
      const code = (await first.locator('pre').boundingBox())!;
      const controls = (await first.locator('.sql-code-actions').boundingBox())!;
      const runButton = (await first.locator('.run-querydock').boundingBox())!;
      const copyButton = (await first.locator('.copy-sql').boundingBox())!;
      const datatugButton = (await first.locator('.run-datatug').boundingBox())!;
      expect(Math.abs(datatugButton.y - copyButton.y)).toBeLessThanOrEqual(1);
      expect(copyButton.x - (datatugButton.x + datatugButton.width)).toBeGreaterThanOrEqual(0);
      expect(copyButton.x - (datatugButton.x + datatugButton.width)).toBeLessThanOrEqual(9);
      if (width <= 600) {
        expect(datatugButton.y - (runButton.y + runButton.height)).toBeGreaterThanOrEqual(0);
        expect(datatugButton.y - (runButton.y + runButton.height)).toBeLessThanOrEqual(9);
      } else {
        expect(Math.abs(runButton.y - datatugButton.y)).toBeLessThanOrEqual(1);
        expect(datatugButton.x - (runButton.x + runButton.width)).toBeGreaterThanOrEqual(0);
        expect(datatugButton.x - (runButton.x + runButton.width)).toBeLessThanOrEqual(9);
      }
      for (const button of [runButton, datatugButton, copyButton]) {
        expect(button.height).toBeGreaterThanOrEqual(44);
        expect(button.x).toBeGreaterThanOrEqual(controls.x);
        expect(button.x + button.width).toBeLessThanOrEqual(controls.x + controls.width);
      }
      expect(header.y + header.height).toBeLessThanOrEqual(code.y + 1);
      if (width <= 600) expect(controls.y).toBeGreaterThanOrEqual(code.y + code.height - 1);
      else expect(Math.abs(controls.y - header.y)).toBeLessThanOrEqual(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      const previewNote = first.locator('xpath=..').locator('.result-preview-note');
      if (await previewNote.isVisible()) {
        const note = (await previewNote.boundingBox())!;
        expect(note.x + note.width).toBeLessThanOrEqual(width);
      }
      await first.screenshot({ path: test.info().outputPath(`sql-controls-${width}.png`) });
      await first.locator('xpath=..').screenshot({ path: test.info().outputPath(`query-and-results-${width}.png`) });
    });
  }
}

test('long results show ten records and expand/collapse without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${test.info().project.use.baseURL}/en/learn/sql/joins-vs-subqueries/`);
  const long = page.locator('[data-example="join"]').first();
  await expect(long.locator('tbody tr:visible')).toHaveCount(10);
  await expect(long.locator('caption')).toContainText('Showing 10 of 412 records for clarity');
  await long.getByText('Show all 412 records', { exact: true }).click();
  await expect(long.locator('tbody tr:visible')).toHaveCount(412);
  await expect(long.locator('.result-preview-note')).toBeHidden();
  await expect(long.locator('caption')).toHaveText('INNER JOIN: every matching invoice: expected result · 412 records', { useInnerText: true });
  await long.getByText('Show first 10 records', { exact: true }).click();
  await expect(long.locator('tbody tr:visible')).toHaveCount(10);
  await expect(page.locator('[data-example="invoices"]').first().locator('.result-disclosure')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await context.close();
});

 test('where-vs-having: exact query copy, equivalent groups and full annual results', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/en/learn/sql/where-vs-having/');
  const comparison = page.locator('[data-comparison]').first();
  await expect(comparison.locator('[data-panel="filter-where"] tbody tr')).toHaveCount(3);
  await comparison.locator('[data-approach]').selectOption('filter-having');
  const having = comparison.locator('[data-panel="filter-having"]');
  await expect(having.locator('tbody tr')).toHaveCount(3);
  await having.locator('.copy-sql').click();
  await expect(having.locator('[role=status]')).toHaveText('SQL copied.');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(await having.locator('pre code').textContent());
  const run = new URL((await having.locator('.run-datatug').getAttribute('href'))!);
  expect(run.searchParams.get('q')).toBe(copied);
  const annual = page.locator('[data-example="filter-annual"]');
  await expect(annual.locator('tbody tr:visible')).toHaveCount(10);
  await annual.locator('.result-disclosure summary').click();
  await expect(annual.locator('tbody tr:visible')).toHaveCount(18);
});

test('SQL hub links four lessons and their exercises in learning order', async ({ page }) => {
  await page.goto('/en/learn/sql/');
  await expect(page.locator('h1')).toHaveText('SQL lessons: GROUP BY to windows');
  const path = page.locator('section[aria-labelledby="learning-path"]');
  const order = ['group-by-and-having', 'where-vs-having', 'joins-vs-subqueries', 'window-functions'];
  expect(await path.locator('h3 a').evaluateAll(elements => elements.map(element => element.getAttribute('href')))).toEqual(order.map(slug => `/en/learn/sql/${slug}/`));
  for (const slug of order) await expect(path.locator(`a[href="/en/learn/sql/${slug}/#exercises"]`)).toHaveCount(1);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  const collection = schemas.map(text => JSON.parse(text)).find(value => value['@type'] === 'CollectionPage');
  expect(collection.mainEntity.itemListElement).toHaveLength(4);
});
