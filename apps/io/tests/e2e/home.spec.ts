import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { APP_URL, failOnConsoleErrors, overflowX } from './helpers';

// Header navigation: "Sign in" and "Open app" are reachable at every width
test('header: "Sign in" and "Open app" are reachable at every width, in the bar or in the menu, by keyboard, with no sideways scroll', async ({ browser }) => {
  // About 1,000 Tab presses across 18 widths: 41.5 s on main (run 41991977927) against the 45 s default, and over it
  // on a slower runner (run 41992111172). slow() triples the budget; every check stays the same.
  test.slow();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  // Keep the host feedback launcher present in this header-only keyboard journey.
  // The remote SDK's hidden iframe doubles trace snapshots across nearly 1,000 Tabs;
  // its API is stubbed here, as in feedback.spec.ts, without changing the navigation checks.
  await page.route('https://improveit.now/widget.js', (route) => route.fulfill({
    contentType: 'text/javascript', body: 'window.ImproveIt = { open() {}, close() {} };',
  }));
  await page.goto('/');
  await expect(page.locator('[data-feedback-launcher]')).toBeVisible();
  for (const width of [320, 360, 390, 600, 768, 850, 851, 859, 860, 900, 1000, 1024, 1099, 1100, 1101, 1180, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await overflowX(page), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    for (const [name, href] of [['Sign in', `${APP_URL}/login`], ['Open app', `${APP_URL}/home`]] as const) {
      const bar = page.locator(`.header-actions a[href="${href}"]`);
      const menu = page.locator(`.mobile-nav nav a[href="${href}"]`);
      let link = bar;
      if (await bar.isVisible()) {
        await expect(bar, `${name} in the bar at ${width}px`).toContainText(name);
      } else {
        const summary = page.locator('.mobile-nav summary');
        await expect(summary, `neither "${name}" in the bar nor a menu to find it in at ${width}px`).toBeVisible();
        await summary.focus();
        await page.keyboard.press('Enter'); // opens the <details>
        await expect(menu, `${name} in the menu at ${width}px`).toBeVisible();
        await expect(menu).toContainText(name);
        expect(await overflowX(page), `sideways scroll with the menu open at ${width}px`).toBeLessThanOrEqual(0);
        link = menu;
      }
      await page.locator('.site-header .brand').focus();
      let reached = false;
      for (let i = 0; i < 40 && !reached; i++) {
        await page.keyboard.press('Tab');
        reached = await link.evaluate((el) => el === document.activeElement);
      }
      expect(reached, `${name} cannot be reached by keyboard at ${width}px`).toBe(true);
      if (link === menu) await page.locator('.mobile-nav summary').click();
    }
  }
  await ctx.close();
});

test('mobile navigation scrolls within a short viewport so its final links remain reachable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.locator('.mobile-nav summary').click();
  const menu = page.locator('.mobile-nav nav');
  const openApp = menu.locator('a').last();
  const viewport = await page.evaluate(() => ({ height: innerHeight }));
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.height).toBeLessThan(viewport.height - 40);
  await openApp.scrollIntoViewIfNeeded();
  await expect(openApp).toBeInViewport();
  expect(await menu.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
});

test('platform hero: harbour illustration, clear headline, and direct routes into the platform', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');

  // Title and lede
  await expect(page).toHaveTitle(/DataTug Platform/);
  await expect(page.locator('h1')).toContainText('One platform.');
  await expect(page.locator('h1')).toContainText('More from your data.');
  await expect(page.locator('.platform-hero__lede')).toContainText('Explore, connect, and automate data');
  const art = page.locator('.platform-hero__art img');
  await expect(art).toHaveAttribute('fetchpriority', 'high');
  await expect(art).toHaveAttribute('srcset', /platform-harbor-800.*platform-harbor-1672.*platform-harbor-2560.*platform-harbor-3840/);
  await expect(art).toHaveAttribute('sizes', '100vw');
  await expect(page.locator('.platform-hero__art figcaption')).toContainText('Illustration');
  await expect(page.locator('.platform-jump a')).toHaveCount(4);
  await expect(page.locator('.platform-jump a[href="#interfaces"]')).toBeVisible();
  await expect(page.locator('.platform-hero__actions a[href="#interfaces"]')).toContainText('Choose your way in');
  await expect(page.locator('.platform-hero__actions a[href="/en/docs/"]')).toContainText('Read the documentation');
  check();
});

// Desktop first screen: the 16:9 hero painting once outgrew a 3175x1323 window and pushed the headline below the fold.
// From 1024px the hero plus its jump row fill exactly one screen below the header, and the copy still fits on short windows.
test.describe('hero first screen', () => {
  for (const viewport of [
    { width: 3175, height: 1323 },
    { width: 2560, height: 1080 },
    { width: 1920, height: 1080 },
    { width: 1440, height: 900 },
    { width: 1440, height: 700 },
    { width: 1100, height: 500 },
  ]) {
    test.describe(`${viewport.width}x${viewport.height}`, () => {
      test.use({ viewport });
      test('headline and actions are on the first screen; the jump row ends at the fold', async ({ page }) => {
        // Consent answered, so the fixed Feedback launcher sits in its resting corner.
        await page.addInitScript(() => localStorage.setItem('datatug.analytics-consent.v1', 'denied'));
        await page.goto('/');
        const box = async (selector: string) => {
          const b = await page.locator(selector).first().boundingBox();
          expect(b, `${selector} box`).not.toBeNull();
          return b!;
        };
        const actions = await box('.platform-hero__actions');
        expect(actions.y + actions.height, 'actions bottom').toBeLessThanOrEqual(viewport.height);
        // The header height the layout subtracts (--site-header-h) matches the rendered header.
        const header = await box('.site-header');
        const headerVar = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-header-h')));
        expect(Math.abs(header.height - headerVar), 'header height vs --site-header-h').toBeLessThanOrEqual(1);
        const jump = await box('.platform-jump');
        if (viewport.height >= 700) {
          // Tall enough for the copy: the hero and its jump row end exactly at the fold.
          expect(Math.abs(jump.y + jump.height - viewport.height), 'jump row bottom vs fold').toBeLessThanOrEqual(1);
        }
        const launcher = page.locator('.feedback-launcher');
        if (await launcher.isVisible()) {
          const l = (await launcher.boundingBox())!;
          if (Math.abs(jump.y + jump.height - viewport.height) <= 1) {
            expect(l.y, 'Feedback launcher sits on the jump row, not the painting').toBeGreaterThanOrEqual(jump.y);
          }
        }
      });
    });
  }
});

test('interfaces section: three ways, with product chat and agent integrations grouped under the right path', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#interfaces');
  await expect(section).toBeVisible();
  await expect(section.locator('.platform-way')).toHaveCount(3);
  expect(await section.locator('.platform-way h3').allTextContents()).toEqual(['In your browser', 'In your terminal', 'Integrated into your AI agent']);
  await expect(section).toContainText('AI chat is part of both the browser workspace and terminal app');

  const browser = section.locator('#way-browser');
  const terminal = section.locator('#way-terminal');
  const agent = section.locator('#way-agent');
  const previews = section.locator('.platform-way__preview');
  await expect(previews).toHaveCount(3);
  await expect(section.locator('.platform-way__preview figcaption')).toHaveCount(3);
  await expect(section.locator('.platform-way__preview figcaption')).toContainText(['Browser UI preview', 'Terminal UI preview', 'Agent UI preview']);
  const questions = await Promise.all([
    browser.locator('.way-preview__question p').textContent(),
    terminal.locator('.way-preview__terminal-question > span').textContent(),
    agent.locator('.way-preview__agent-question').textContent(),
  ]);
  expect(questions.map((question) => question?.trim())).toEqual([
    'Which countries have the highest total spend?',
    'Which countries have the highest total spend?',
    'Which countries have the highest total spend?',
  ]);
  const expectedEnglishRows = [['USA', '91', '$523.06'], ['Canada', '56', '$303.96'], ['France', '35', '$195.10']];
  for (const preview of await previews.all()) {
    const rows = await preview.locator('.way-preview__table tbody tr').all();
    const rowCells = await Promise.all(rows.map((row) => row.locator('td').allTextContents()));
    expect(rowCells).toEqual(expectedEnglishRows);
  }
  await expect(terminal.locator('.way-preview__terminal-command')).toContainText('$ datatug');
  await expect(agent.locator('.way-preview__tool-title')).toContainText('POST /datatug/exec/run_query');
  await expect(browser.locator('[data-feature="web-app"]')).toHaveAttribute('data-status', 'available');
  await expect(browser.locator('[data-feature="browser-chat-byok"]')).toHaveAttribute('data-status', 'available');
  await expect(terminal.locator('[data-feature="cli-chat"]')).toHaveAttribute('data-status', 'available');
  await expect(agent.locator('[data-feature="skills-plugin"]')).toHaveAttribute('data-status', 'available');
  await expect(agent.locator('[data-feature="mcp-server"]')).toHaveAttribute('data-status', 'available');
  await expect(agent.locator('[data-feature="mcp-apps-explorer"]')).toHaveAttribute('data-status', 'preview');

  // Existing routes remain discoverable from their related surface.
  await expect(terminal.locator('a[href="/en/apps/cli/"]')).toBeVisible();
  await expect(terminal.locator('a[href="/en/docs/reference/cli/"]')).toBeVisible();
  await expect(agent.locator('a[href="/en/docs/integrations/mcp/"]')).toBeVisible();
  await expect(agent.locator('a[href="/en/docs/reference/agent-api/"]')).toBeVisible();
  await expect(agent.locator('a[href="https://datatug.ai/skills/"]')).toBeVisible();
  await expect(agent.locator('a[href="/en/docs/integrations/skills-claude-code/"]')).toBeVisible();
  await expect(section.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();
});

test('Russian interface previews use localized labels and the same Chinook result in all three views', async ({ page }) => {
  await page.goto('/ru/');
  const section = page.locator('#interfaces');
  const previews = section.locator('.platform-way__preview');
  await expect(previews).toHaveCount(3);
  await expect(section.locator('.platform-way__preview figcaption')).toContainText(['Макет веб-интерфейса', 'Макет терминала', 'Макет чата агента']);
  const questions = await Promise.all([
    section.locator('#way-browser .way-preview__question p').textContent(),
    section.locator('#way-terminal .way-preview__terminal-question > span').textContent(),
    section.locator('#way-agent .way-preview__agent-question').textContent(),
  ]);
  expect(questions.map((question) => question?.trim())).toEqual([
    'В каких странах общие расходы выше всего?',
    'В каких странах общие расходы выше всего?',
    'В каких странах общие расходы выше всего?',
  ]);
  for (const preview of await previews.all()) {
    const rows = await preview.locator('.way-preview__table tbody tr').all();
    const rowCells = await Promise.all(rows.map((row) => row.locator('td').allTextContents()));
    expect(rowCells).toEqual([['США', '91', '$523.06'], ['Канада', '56', '$303.96'], ['Франция', '35', '$195.10']]);
  }
  await expect(section.locator('#way-terminal .way-preview__terminal-command')).toContainText('$ datatug');
});

test('install call to action copies the CLI command and reports clipboard errors accessibly', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.locator('.platform-copy').click();
  await expect(page.locator('.platform-copy')).toHaveText('Copied');
  await expect(page.locator('.platform-copy-feedback')).toHaveText('Install command copied.');
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('curl -fsSL https://datatug.app/get-cli | sh');
});

test('in-page navigation leaves the section heading visible below the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/#interfaces');
  const heading = page.locator('#interfaces-title');
  await expect(heading).toBeVisible();
  const top = await heading.evaluate((element) => element.getBoundingClientRect().top);
  const headerBottom = await page.locator('.site-header').evaluate((element) => element.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(headerBottom + 8);
});

test('open formats section: Git-native, TugQL, and the MeaningGraph registry', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#open-formats');
  await expect(section).toBeVisible();
  const formats = section.locator('.platform-format');
  await expect(formats).toHaveCount(3);
  await expect(section).toContainText('Git-native projects');
  await expect(section).toContainText('TugQL query language');
  await expect(formats.nth(2)).toContainText('MeaningGraph registry');
  await expect(formats.nth(0).locator('a')).toHaveAttribute('href', '/en/docs/quickstart/');
  await expect(formats.nth(1).locator('a')).toHaveAttribute('href', '/en/docs/reference/cli/');
  const registryCard = formats.nth(2);
  await expect(registryCard).toContainText('Publish a DataModel, a meaning, or both.');
  await expect(registryCard).toContainText('ModelSpec remains the supported logical model format');
  await expect(registryCard).toContainText('semantic links are optional');
  await expect(registryCard.locator('a')).toHaveAttribute('href', 'https://meaninggraph.io/');
  await expect(section.locator('[data-feature="project-data-ingitdb"]')).toHaveAttribute('data-status', 'planned');
  await expect(section.locator('[data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'planned');
});

test('incidentius section: real-world adoption and status', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#built-on');
  await expect(section).toBeVisible();
  await expect(section.locator('a[href="https://incidentius.com/"]')).toBeVisible();
  await expect(section).toContainText('an upcoming product in the DataTug platform');
  await expect(section.locator('a[href="/en/docs/"]')).toBeVisible();
  await expect(section).toContainText('Where Incidentius stands');
  await expect(section).toContainText('Incidentius landing page');
});

test('built with substrate: inGitDB, DALgo, SpecsCore', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#ecosystem');
  await expect(section).toBeVisible();
  await expect(section.locator('a[href="https://ingitdb.com/"]')).toBeVisible();
  await expect(section.locator('a[href="https://dalgo.io/"]')).toBeVisible();
  await expect(section.locator('a[href="https://specscore.org/"]')).toBeVisible();
  await expect(section.locator('a[href="/en/built-with/"]')).toBeVisible();
});

test('closing CTA: documentation, install options, and web app', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('.platform-cta');
  await expect(cta).toBeVisible();
  await expect(cta.locator('a[href="/en/docs/"]')).toBeVisible();
  await expect(cta.locator('a[href="/en/install/"]')).toBeVisible();
  await expect(cta.locator(`a[href="${APP_URL}/home"]`)).toBeVisible();
});

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    test(`no horizontal overflow at ${width}px (${scheme})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto('/');
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      check();
      await ctx.close();
    });
  }

  for (const width of [1280, 390]) {
    test(`axe: no serious or critical violations (${scheme}, ${width}px)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto('/');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
      await ctx.close();
    });
  }
}

test('production surface: no review pages, a real 404, the sitemap and the installers intact', async ({ request }) => {
  expect((await request.get('/directions/current/')).status()).toBe(404);
  expect((await request.get('/directions/platform/')).status()).toBe(404);
  const home = await (await request.get('/')).text();
  expect(home).not.toMatch(/name="robots"/);
  expect(home).not.toContain('preview-switcher');
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('<loc>https://datatug.io/</loc>');
  expect(xml).not.toContain('/directions/');
  expect(xml).not.toContain('/ways-to-use/');
  expect(xml).not.toContain('/knowledge-graph/');
  // the install scripts live on datatug.app; the old datatug.io addresses are permanent redirects (apps/io/redirects.mjs)
  for (const name of ['get-cli', 'get-cli.ps1']) {
    const moved = await request.get(`/install/${name}`, { maxRedirects: 0 });
    expect(moved.status()).toBe(301);
    expect(moved.headers()['location']).toBe(`https://datatug.app/${name}`);
  }
});
