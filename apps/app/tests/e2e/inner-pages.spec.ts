import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { INDEXABLE, WIDE_FONT, expectNoClipping, failOnConsoleErrors, overflowX, scrollThrough } from './helpers';

// The five English-only inner pages: /en/ways-to-use/, /en/knowledge-graph/, /en/compare/, /en/terms/, /en/privacy/. The same pages as datatug.io's, in the landing's
// layout, header and footer. Built once, titled, one h1, nothing cut off at four widths and with a wide font, no console error, reachable by keyboard.

const PAGES = [
  { slug: 'ways-to-use', title: 'Ways to use DataTug — DataTug', h1: /Bring your questions\.\s*Choose where to begin\./, nav: 'Ways to use' },
  { slug: 'knowledge-graph', title: 'Knowledge graph — DataTug', h1: /Help people and AI\s*make sense of data\./, nav: 'Knowledge graph' },
  { slug: 'compare', title: 'Compare — DataTug', h1: /What DataTug is — and isn't\./, nav: undefined },
  { slug: 'terms', title: 'Terms — DataTug', h1: /Terms of service/, nav: undefined },
  { slug: 'privacy', title: 'Privacy — DataTug', h1: /Privacy notice/, nav: undefined },
] as const;
const path = (slug: string) => `/en/${slug}/`;
const WIDTHS = [320, 390, 768, 1280];

for (const p of PAGES) {
  test.describe(`${p.slug}`, () => {
    test('built once, titled, in English, with one h1 and no console error', async ({ page, request }) => {
      const check = failOnConsoleErrors(page);
      const response = await request.get(path(p.slug));
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('text/html');
      await page.goto(path(p.slug));
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${path(p.slug)}`);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(INDEXABLE ? 0 : 1);
      expect(((await request.get(path(p.slug))).headers()['x-robots-tag'] ?? '').includes('noindex')).toBe(!INDEXABLE);
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
      check();
    });

    for (const width of WIDTHS) {
      test(`no sideways scroll and no clipped text at ${width}px`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        const check = failOnConsoleErrors(page);
        await page.goto(path(p.slug));
        await scrollThrough(page);
        expect(await overflowX(page)).toBe(0);
        await expectNoClipping(page, `on ${p.slug} at ${width}px`);
        check();
        await ctx.close();
      });
    }

    // The site sets Verdana first and falls back to DejaVu Sans where Verdana is missing (a Linux runner): a layout that fits one system font to the pixel fails on
    // another, so the narrow widths are also held with every font forced a little wider than either (the same stylesheet as the home page's test).
    test('no clipped text at the narrow widths with a wide system font forced', async ({ browser }) => {
      for (const width of [320, 360, 390]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(path(p.slug));
        await page.addStyleTag({ content: WIDE_FONT });
        await page.evaluate(() => document.fonts.ready);
        await scrollThrough(page);
        await expectNoClipping(page, `on ${p.slug} at ${width}px with a wide font`);
        await ctx.close();
      }
    });

    test('keyboard: the header\'s navigation and the footer\'s links are reached with Tab, in order, at 1280px', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      const seen = await tabbedHrefs(page, 90);
      const nav = ['/', '/en/ways-to-use/', '/en/knowledge-graph/', 'https://datatug.io/pricing/', 'https://datatug.io/docs/', 'https://github.com/datatug/', 'https://datatug.app/login', 'https://datatug.app/home'];
      // the brand, the navigation and the two buttons come first, in that order
      expect(seen.slice(0, nav.length)).toEqual(nav);
      // and the footer's links come after the page
      for (const href of ['/en/compare/', '/en/privacy/', '/en/terms/']) expect(seen, href).toContain(href);
    });

    test('keyboard: at 390px the menu opens with Enter and its links are reached with Tab', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 800 });
      await page.goto(path(p.slug));
      await page.locator('.mobile-nav summary').focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.mobile-nav nav')).toBeVisible();
      await page.keyboard.press('Tab');
      const first = await page.evaluate(() => (document.activeElement as HTMLAnchorElement).getAttribute('href'));
      expect(first).toBe('/en/ways-to-use/');
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => (document.activeElement as HTMLAnchorElement).getAttribute('href'))).toBe('/en/knowledge-graph/');
    });

    test('links: each of this site\'s own pages a link names exists and is this site\'s, the others are full addresses', async ({ page, request }) => {
      await page.goto(path(p.slug));
      const hrefs = await page.locator('a[href]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!))]);
      expect(hrefs.length).toBeGreaterThan(10);
      for (const href of hrefs) {
        if (href.startsWith('#') || href.startsWith('mailto:')) continue;
        if (href.startsWith('/')) {
          expect(href, 'a root-relative link must be this site\'s own page').toMatch(/^\/(?:en\/(?:ways-to-use|knowledge-graph|compare|terms|privacy)\/(?:#[\w-]+)?)?$/);
          const r = await request.get(href.replace(/#.*$/, ''));
          expect(r.status(), href).toBe(200);
          expect(await r.text(), href).not.toContain('sneat-datatug-root');
        } else expect(href, 'a link to another site is a full address').toMatch(/^https:\/\//);
      }
      // and the destinations that stay on datatug.io are datatug.io's, in full
      for (const stay of ['docs/', 'install/']) expect(hrefs).toContain(`https://datatug.io/${stay}`);
    });

    test('the header has no language switcher, and nothing on the page leads to a Russian page', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      await expect(page.locator('.site-header .lang')).toHaveCount(0);
      expect(await page.locator('a[href^="/ru"]').count()).toBe(0);
      const r = await page.request.get(`/ru/${p.slug}/`);
      expect(r.status(), `/ru/${p.slug}/ does not exist`).toBe(404);
    });

    test('the buttons go where the home page\'s go: Sign in to /login, Get started and Open app to /home', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      await expect(page.locator('.header-signin')).toHaveAttribute('href', 'https://datatug.app/login');
      await expect(page.locator('.header-cta')).toHaveAttribute('href', 'https://datatug.app/home');
      await expect(page.locator('.site-footer a', { hasText: 'Open app' })).toHaveAttribute('href', 'https://datatug.app/home');
      await expect(page.locator('.brand')).toHaveAttribute('href', '/');
      if (p.nav) await expect(page.locator('.site-header .nav a[aria-current="page"]')).toHaveText(p.nav);
      else await expect(page.locator('.site-header .nav a[aria-current="page"]')).toHaveCount(0);
    });

    for (const scheme of ['light', 'dark'] as const) {
      test(`axe: no serious or critical violations (${scheme}, 390px)`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto(path(p.slug));
        await scrollThrough(page);
        // the pictured interfaces (role="img" or aria-hidden, with a text alternative) are drawings with deliberately faint text; all real text is checked
        // The two painted pages (ways to use, the knowledge graph) are datatug.io's pages, word for word and rule for rule, and carry small faint labels there too
        // (the step numbers «01», the layer numbers, the pictured window's title): axe's colour-contrast rule is the one thing it is told to skip on them, so that datatug.io's
        // page does not change. Every other rule is checked on them, and all of them on the plain pages.
        const painted = p.slug === 'ways-to-use' || p.slug === 'knowledge-graph';
        const results = await new AxeBuilder({ page }).exclude('[role="img"]').exclude('[aria-hidden="true"]').disableRules(painted ? ['color-contrast'] : []).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        await ctx.close();
      });
    }
  });
}

/** The addresses of the links Tab reaches, in order (a link's focus is the only thing recorded). */
async function tabbedHrefs(page: Page, presses: number): Promise<string[]> {
  const seen: string[] = [];
  for (let i = 0; i < presses; i++) {
    await page.keyboard.press('Tab');
    const href = await page.evaluate(() => (document.activeElement as HTMLAnchorElement | null)?.getAttribute?.('href') ?? null);
    if (href && seen[seen.length - 1] !== href) seen.push(href);
  }
  return seen;
}

// ---- what is particular to each page ----

test('ways to use: four ways in with their honest statuses, the two jumps of the home page land on their sections', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(path('ways-to-use'));
  await expect(page.locator('.entry-card')).toHaveCount(4);
  await expect(page.locator('.entry-card:nth-child(3) [data-feature="skills-plugin"]')).toHaveAttribute('data-status', 'available');
  await expect(page.locator('.status-list [data-feature="mcp-server"]')).toHaveAttribute('data-status', 'planned');
  // the buttons of the page: the app's start page, the CLI page, the AI page and the docs on datatug.io, DataTug.ai
  const card = (n: number) => page.locator(`.entry-card:nth-child(${n}) .entry-body > a`);
  await expect(card(1)).toHaveAttribute('href', 'https://datatug.app/home');
  await expect(card(2)).toHaveAttribute('href', 'https://datatug.io/apps/cli/');
  await expect(card(3)).toHaveAttribute('href', 'https://datatug.io/ai/');
  await expect(card(4)).toHaveAttribute('href', 'https://datatug.io/docs/');
  await expect(page.locator('.ways-close .ways-button')).toHaveAttribute('href', 'https://datatug.ai/');
  // the painted illustration loads from /static/
  await scrollThrough(page);
  await expect.poll(() => page.locator('.ways-paint').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  for (const id of ['use-cases', 'integrations']) {
    await page.goto(`${path('ways-to-use')}#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  check();
});

test('knowledge graph: the planned integration is marked planned and the example evidence panel responds to node selection', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(path('knowledge-graph'));
  await expect(page.locator('.kg-status [data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'planned');
  await page.getByRole('button', { name: /Country MeaningGraph concept/ }).click();
  await expect(page.locator('#evidence-title')).toHaveText('A shared concept');
  await expect(page.locator('#evidence-copy')).toContainText('MeaningGraph can attach');
  await expect(page.locator('.kg-close .kg-button')).toHaveAttribute('href', '/en/ways-to-use/');
  await expect(page.locator('.layer-card:nth-child(4) a')).toHaveAttribute('href', '/');
  await scrollThrough(page);
  await expect.poll(() => page.locator('.kg-painted-art').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  check();
});

test('knowledge graph exposes each ecosystem project and its registry separately', async ({ page }) => {
  await page.goto(path('knowledge-graph'));
  const links = page.locator('.kg-ecosystem-links');
  for (const [name, href] of [
    ['OVDB (OpenVaultDB) ↗', 'https://openvaultdb.com/'],
    ['OVDB Directory ↗', 'https://directory.openvaultdb.com/'],
    ['MeaningGraph ↗', 'https://meaninggraph.io/'],
    ['MeaningGraph Registry ↗', 'https://meaninggraph.io/graphs/'],
    ['ModelSpec ↗', 'https://modelspec.org/'],
    ['ModelSpec Registry ↗', 'https://modelspec.org/registry/'],
  ]) await expect(links.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
});

test('blue marketing buttons keep readable text on hover and focus', async ({ page }) => {
  for (const [slug, selector] of [['knowledge-graph', '.kg-button'], ['ways-to-use', '.ways-button']]) {
    await page.goto(path(slug));
    for (const button of await page.locator(selector).all()) {
      await button.hover();
      await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
      await page.mouse.move(0, 0);
      await button.focus();
      await expect(button).toBeFocused();
      await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
    }
  }
});

test('compare: eight families and seven named tools, each with the badge where a capability is planned', async ({ page }) => {
  await page.goto(path('compare'));
  await expect(page.locator('.cmp-family')).toHaveCount(8);
  await expect(page.locator('a.card.linked')).toHaveCount(7);
  await expect(page.locator('.planned-badge')).toHaveCount(10);
  await expect(page.locator('a.card.linked').first()).toHaveAttribute('href', 'https://www.databricks.com/product/ai-bi/genie');
  await expect(page.locator('a.card.linked').first()).toHaveAttribute('rel', 'noopener');
});

test('terms and privacy: the legal text, numbered, with the controller named and the pages linking to each other here', async ({ page }) => {
  await page.goto(path('terms'));
  await expect(page.locator('main h2')).toHaveCount(9);
  await expect(page.locator('main')).toContainText('Effective 9 October 2026.');
  await expect(page.locator('main')).toContainText('Petamatic Limited, an Irish company');
  await expect(page.locator('main a', { hasText: 'Privacy notice' })).toHaveAttribute('href', '/en/privacy/');
  await expect(page.locator('main a', { hasText: 'pricing page' })).toHaveAttribute('href', 'https://datatug.io/pricing/');
  await page.goto(path('privacy'));
  await expect(page.locator('main h2')).toHaveCount(10);
  await expect(page.locator('main')).toContainText('Effective 9 October 2026.');
  await expect(page.locator('main a', { hasText: 'Terms of service' })).toHaveAttribute('href', '/en/terms/');
  // the editorial notes of the source are not in the page
  expect(await page.content()).not.toMatch(/Owner approved|Evidence: sneat-eu|Browser disable verified/);
});

// ---- from the home pages ----

test('the English home page links to the inner pages and they open', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/');
  await page.locator('.site-header .nav a', { hasText: 'Knowledge graph' }).click();
  await expect(page).toHaveURL(/\/en\/knowledge-graph\/$/);
  await expect(page.locator('h1')).toContainText('make sense of data');
  await page.locator('.brand').click();
  await expect(page).toHaveURL(/\/$/);
  await page.locator('.site-footer a', { hasText: 'Compare' }).click();
  await expect(page).toHaveURL(/\/en\/compare\/$/);
});

test('the Russian home page links to the English inner pages and marks every such link as English', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ru/');
  const marked = page.locator('a[href^="/en/"]');
  expect(await marked.count()).toBeGreaterThanOrEqual(9);
  for (const link of await marked.all()) {
    await expect(link).toHaveAttribute('hreflang', 'en');
    await expect(link.locator('.en-only')).toHaveText('англ.');
    await expect(link.locator('.en-only')).toHaveAttribute('title', 'Страница на английском');
  }
  // the marked link in the header leads to the English page, which says so in its language attribute and has no way back to a Russian page of the same name
  await page.locator('.site-header .nav a', { hasText: 'Способы работы' }).click();
  await expect(page).toHaveURL(/\/en\/ways-to-use\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.site-header .lang')).toHaveCount(0);
});

for (const width of [320, 360, 390, 768, 1100, 1101, 1280]) {
  test(`the mark does not push the Russian home page sideways at ${width}px, with a wide font too`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/ru/');
    await scrollThrough(page);
    await expectNoClipping(page, `at ${width}px`);
    await page.addStyleTag({ content: WIDE_FONT });
    await page.evaluate(() => document.fonts.ready);
    await expectNoClipping(page, `at ${width}px with a wide font`);
    // the header's bar (≥ 1101px) keeps every item on one row
    if (width > 1100) {
      const tops = await page.locator('.site-header .nav a').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(new Set(tops).size, `the navigation wraps at ${width}px`).toBe(1);
    }
    await ctx.close();
  });
}
