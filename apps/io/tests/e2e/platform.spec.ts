import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { statusOf } from '@datatug/site-kit/features';
import { PLATFORM_PARTS } from '@datatug/site-kit/platform';
import { kitStrings } from '@datatug/site-kit/strings';
import { APP_URL, LIVE, failOnConsoleErrors, overflowX } from './helpers';

/** The platform strip right after the hero of the home page: the same component, words and statuses as on DataTug.ai. */
const HREFS = { app: `${APP_URL}/home`, terminal: '/apps/cli/', skills: 'https://datatug.ai/skills/', 'mcp-app': '/ai/#three-ways' } as const;

test('home: the platform strip comes right after the hero; four parts in order, each with the registry\'s status', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  // directly after the hero section, before the "Works today" strip
  const after = await page.locator('#platform').evaluate((el) => ({ prev: el.previousElementSibling?.className, next: el.nextElementSibling?.className }));
  expect(after.prev).toBe('home-hero');
  expect(after.next).toContain('integrations');
  const k = kitStrings('en');
  await expect(page.locator('#platform-title')).toHaveText(`${k.platform.title} ${k.platform.accent}`);
  const parts = page.locator('#platform [data-part]');
  await expect(parts).toHaveCount(PLATFORM_PARTS.length);
  for (const [i, part] of PLATFORM_PARTS.entries()) {
    const li = parts.nth(i);
    await expect(li).toHaveAttribute('data-part', part.id);
    await expect(li.locator('h3')).toHaveText(new RegExp(`^${k.platform.parts[part.id].name}`));
    await expect(li.locator('.dt-platform__line')).toHaveText(k.platform.parts[part.id].line);
    const chips = li.locator('[data-feature][data-status]');
    await expect(chips).toHaveCount(part.features.length);
    for (const [j, f] of part.features.entries()) {
      await expect(chips.nth(j)).toHaveAttribute('data-feature', f);
      await expect(chips.nth(j)).toHaveAttribute('data-status', statusOf(f, LIVE));
      await expect(chips.nth(j).locator('.dt-status__text')).toHaveText(k.status[statusOf(f, LIVE)]);
    }
  }
  // what is not built is planned, whatever the build
  for (const f of ['mcp-server', 'uibubbles-runtime']) await expect(page.locator(`#platform [data-feature="${f}"]`)).toHaveAttribute('data-status', 'planned');
  expect(await page.locator('#platform').innerText()).not.toMatch(/\{[^}]*\}|<\/?[a-z]/i);
  // the headline and the rest of the page are untouched
  await expect(page.locator('h1')).toContainText('Any data.');
  check();
});

test('home: every platform link goes where the strip says, and the pages on this site exist', async ({ page, request }) => {
  await page.goto('/');
  for (const part of PLATFORM_PARTS) await expect(page.locator(`#platform [data-part="${part.id}"] [data-part-link]`)).toHaveAttribute('href', HREFS[part.id]);
  // on this site: the terminal app page, and the AI page with the section the MCP web app link names
  expect((await request.get('/apps/cli/')).status()).toBe(200);
  const ai = await request.get('/ai/');
  expect(ai.status()).toBe(200);
  expect(await ai.text()).toContain('id="three-ways"');
  // the card is the whole hit area
  await page.locator('#platform [data-part="terminal"]').click({ position: { x: 40, y: 60 } });
  await expect(page).toHaveURL(/\/apps\/cli\/$/);
});

for (const width of [360, 390, 768, 1099, 1100, 1280]) {
  test(`home: the platform strip has no horizontal overflow and its text stays inside its card (${width}px)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light' });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.locator('#platform').scrollIntoViewIfNeeded();
    expect(await overflowX(page)).toBeLessThanOrEqual(0);
    const stray = await page.locator('#platform .dt-platform__part').evaluateAll((cards) =>
      cards.flatMap((card) => {
        const box = card.getBoundingClientRect();
        return [...card.querySelectorAll('*')]
          .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && !(e as HTMLElement).classList.contains('dt-platform__link') && (r.right > box.right + 1 || r.left < box.left - 1); })
          .map((e) => `${e.tagName.toLowerCase()}.${(e as HTMLElement).className}`);
      }),
    );
    expect(stray, 'elements wider than their card').toEqual([]);
    const columns = await page.locator('#platform .dt-platform__part').evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
    expect(columns).toBe(width >= 1100 ? 4 : width >= 600 ? 2 : 1);
    await ctx.close();
  });
}

test('home: the platform strip is axe clean (390 and 1280px)', async ({ browser }) => {
  for (const width of [390, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light' });
    const page = await ctx.newPage();
    await page.goto('/');
    const results = await new AxeBuilder({ page }).include('#platform').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id} (${width}px): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    await ctx.close();
  }
});
