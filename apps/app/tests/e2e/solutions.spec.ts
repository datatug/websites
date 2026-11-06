import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { SOLUTIONS, OVERVIEW, SOLUTION_CTA, solutionHref } from '../../src/content/solutions';
import { INDEXABLE, WIDE_FONT, expectNoClipping, failOnConsoleErrors, scrollThrough } from './helpers';

// The five solution landings and their overview (/en/solutions/), English only, and the home page's five entry points to them.
// Rendered, titled, canonical; nothing scrolls sideways or is cut off at five widths in light and dark (the site has one light palette, so dark
// is the visitor's OS preference and must read the same) and with a wide font; axe in both schemes; every own link resolves to this site's page.

const PAGES = [
  { path: '/en/solutions/', title: `${OVERVIEW.title} — DataTug`, h1: 'Start from the problem you have.' },
  ...SOLUTIONS.map((s) => ({ path: solutionHref(s.slug), title: `${s.title} — DataTug`, h1: s.title })),
];
const WIDTHS = [360, 390, 768, 1280, 1440];

for (const p of PAGES) {
  test.describe(p.path, () => {
    test('renders: 200, titled, one h1, its own canonical, no console error, the demo as the primary action', async ({ page, request }) => {
      const check = failOnConsoleErrors(page);
      const response = await request.get(p.path);
      expect(response.status()).toBe(200);
      await page.goto(p.path);
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${p.path}`);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(INDEXABLE ? 0 : 1);
      await expect(page.locator('main .features-button--primary').first()).toHaveAttribute('href', SOLUTION_CTA.href);
      check();
    });

    for (const scheme of ['light', 'dark'] as const) {
      for (const width of WIDTHS) {
        test(`no sideways scroll and nothing cut off at ${width}px (${scheme})`, async ({ browser }) => {
          const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
          const page = await ctx.newPage();
          await page.goto(p.path);
          await scrollThrough(page);
          await expectNoClipping(page, `on ${p.path} at ${width}px (${scheme})`);
          await ctx.close();
        });
      }

      for (const width of [390, 1280]) {
        test(`axe: no serious or critical violations (${scheme}, ${width}px)`, async ({ browser }) => {
          const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
          const page = await ctx.newPage();
          await page.goto(p.path);
          await scrollThrough(page);
          const results = await new AxeBuilder({ page }).exclude('[role="img"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
          await ctx.close();
        });
      }
    }

    test('nothing cut off at the narrow widths with a wide system font forced', async ({ browser }) => {
      for (const width of [320, 360, 390]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(p.path);
        await page.addStyleTag({ content: WIDE_FONT });
        await page.evaluate(() => document.fonts.ready);
        await scrollThrough(page);
        await expectNoClipping(page, `on ${p.path} at ${width}px with a wide font`);
        await ctx.close();
      }
    });

    test('links: every root-relative link is a page this site serves (not the app), every other link a full address', async ({ page, request }) => {
      await page.goto(p.path);
      const hrefs = await page.locator('main a[href]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!))]);
      expect(hrefs.length).toBeGreaterThan(5);
      for (const href of hrefs) {
        if (href.startsWith('#')) {
          await expect(page.locator(href), href).toHaveCount(1);
          continue;
        }
        if (href.startsWith('/')) {
          const r = await request.get(href.replace(/#.*$/, ''));
          expect(r.status(), href).toBe(200);
          expect(await r.text(), href).not.toContain('sneat-datatug-root');
        } else expect(href, 'a link to another site is a full address').toMatch(/^https:\/\//);
      }
    });
  });
}

test('the overview: the Solution Graph is drawn on wide screens and listed in words on every screen; the narrative is labelled illustrative', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/solutions/');
  const graph = page.locator('svg.solution-graph__svg');
  await expect(graph).toBeVisible();
  await expect(graph.locator('rect')).toHaveCount(5);
  await expect(page.locator('.solution-graph__edges li')).toHaveCount(6);
  await expect(page.locator('.solutions-story__label')).toHaveText(/Illustrative vision · not a live demo/);
  await expect(page.locator('.solutions-story__steps li')).toHaveCount(6);
  await page.setViewportSize({ width: 390, height: 900 });
  await expect(graph).toBeHidden();
  await expect(page.locator('.solution-graph__edges li').first()).toBeVisible();
});

test('a solution page shows each step\'s status and links to its neighbours', async ({ page }) => {
  await page.goto(solutionHref('safe-data-access'));
  await expect(page.locator('.solution-compare__after .dt-status')).toHaveCount(5);
  // masking, approvals and the audit trail are planned (the registry), and say so
  for (const name of ['Meaning-driven masking on the server', 'Approve an investigation step', 'Audit trail merged with provenance']) {
    await expect(page.locator('.solution-needs', { hasText: name }).locator('.dt-status')).toHaveAttribute('data-status', 'planned');
  }
  await expect(page.locator('.solution-meets__list a')).toHaveCount(3);
});

test('home page: five entry points after the hero, each to its solution; none on the Russian home', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/en/');
    const links = page.locator('.home-solutions__list a');
    await expect(links).toHaveCount(5);
    for (const [i, s] of SOLUTIONS.entries()) await expect(links.nth(i)).toHaveAttribute('href', solutionHref(s.slug));
    await expect(page.locator('.home-solutions h2')).toHaveText('What do you need to do?');
  }
  await page.goto('/ru/');
  await expect(page.locator('.home-solutions')).toHaveCount(0);
});
