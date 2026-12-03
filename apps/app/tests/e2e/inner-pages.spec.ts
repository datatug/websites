import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { databases } from '../../src/data/supported-databases.mjs';
import { LOCALES } from '../../locales.mjs';
import { INDEXABLE, WIDE_FONT, expectNoClipping, type KnownClip, failOnConsoleErrors, overflowX, scrollThrough } from './helpers';

// The English-only inner pages: /en/ways-to-use/, /en/knowledge-graph/, /en/pricing/, /en/compare/, /en/terms/, /en/privacy/. The same pages as datatug.io's (pricing: as datatug.io's was before it moved), in the landing's
// layout, header and footer. Built once, titled, one h1, nothing cut off at four widths and with a wide font, no console error, reachable by keyboard.

const PAGES = [
  { slug: 'ways-to-use', title: 'Database MCP server and SQL CLI — DataTug', h1: /Database MCP server\s*and an SQL CLI tool\./, nav: 'Ways to use' },
  { slug: 'knowledge-graph', title: 'Data knowledge graph — DataTug', h1: /A data knowledge graph\s*for the sources you use\./, nav: 'Knowledge graph' },
  { slug: 'pricing', title: 'Pricing — DataTug', h1: /Pricing\. Start free\. Build shared knowledge\. Grow together\./, nav: 'Pricing' },
  { slug: 'compare', title: 'Compare DataTug with database and SQL tools — DataTug', h1: /Compare DataTug with database and SQL tools\./, nav: undefined },
  { slug: 'terms', title: 'Terms of service — DataTug', h1: /Terms of service/, nav: undefined },
  { slug: 'privacy', title: 'Privacy notice — DataTug', h1: /Privacy notice/, nav: undefined },
] as const;
const path = (slug: string) => `/en/${slug}/`;
const WIDTHS = [320, 390, 768, 1280];

/**
 * KNOWN DEFECT of the pricing page, older than the move: at 320px the monthly/yearly switch is 308px wide (`white-space: nowrap`, "Yearly (2 months free on base)"), and the page scrolls
 * sideways, with "(2 months free on base)" cut off; with a font 4% wider the same at 320px, and at 360px the page scrolls 8px. Measured on this build, and the same on datatug.io's page on origin/main (7a07eb58),
 * where it was never tested at 320px or with a wide font. The page moved as it was; it is fixed with the pricing work (a switch that wraps), and then these bounds are removed.
 * Until then they are UPPER BOUNDS: the test fails when the page gets worse than this, and when a width not listed here scrolls at all. Every other page: nothing may scroll or be cut.
 */
const PRICING_KNOWN_CLIP: Record<string, KnownClip> = {
  '320': { overflow: 37, mainClip: 37, textOver: 24 },
  '320 wide font': { overflow: 48, mainClip: 48, textOver: 34 },
  '360 wide font': { overflow: 8, mainClip: 8 },
};
const knownClip = (slug: string, width: number, wide = false): KnownClip => (slug === 'pricing' ? PRICING_KNOWN_CLIP[`${width}${wide ? ' wide font' : ''}`] ?? {} : {});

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

    // (the pricing page is held to its known bound at 320px: PRICING_KNOWN_CLIP above)
    for (const width of WIDTHS) {
      test(`no sideways scroll and no clipped text at ${width}px`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        const check = failOnConsoleErrors(page);
        await page.goto(path(p.slug));
        await scrollThrough(page);
        await expectNoClipping(page, `on ${p.slug} at ${width}px`, knownClip(p.slug, width));
        check();
        await ctx.close();
      });
    }

    // The site sets Verdana first and falls back to DejaVu Sans where Verdana is missing (a Linux runner): a layout that fits one system font to the pixel fails on
    // another, so the narrow widths are also held with every font forced a little wider than either (the same stylesheet as the home page's test).
    test('no clipped text at the narrow widths with a wide system font forced', async ({ browser }) => {
      // (the pricing page is held to its known bound: PRICING_KNOWN_CLIP above)
      for (const width of [320, 360, 390]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(path(p.slug));
        await page.addStyleTag({ content: WIDE_FONT });
        await page.evaluate(() => document.fonts.ready);
        await scrollThrough(page);
        await expectNoClipping(page, `on ${p.slug} at ${width}px with a wide font`, knownClip(p.slug, width, true));
        await ctx.close();
      }
    });

    test('keyboard: the header\'s navigation and the footer\'s links are reached with Tab, in order, at 1280px', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      const seen = await tabbedHrefs(page, 110);
      const switcherHrefs = [path(p.slug), ...LOCALES.filter((l) => l !== 'en').map((l) => `/${l}/`)];
      const nav = ['/', '/en/features/', '/en/ways-to-use/', '/en/knowledge-graph/', '/en/pricing/', 'https://datatug.io/docs/', 'https://github.com/datatug/', ...switcherHrefs, 'https://datatug.app/home'];
      // the analytics banner (first visit, no choice yet) is the first stop: its link to the privacy notice, after its two buttons
      expect(seen[0]).toBe('/en/privacy/#analytics');
      // then the brand, the navigation, the language switcher's entries and the app link, in that order
      expect(seen.slice(1, nav.length + 1)).toEqual(nav);
      // and the footer's links come after the page
      for (const href of ['/en/learn/', '/en/compare/', '/en/privacy/', '/en/terms/']) expect(seen, href).toContain(href);
    });

    test('keyboard: at 390px the menu opens with Enter and its links are reached with Tab', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 800 });
      await page.goto(path(p.slug));
      await page.locator('.mobile-nav summary').focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.mobile-nav nav')).toBeVisible();
      await page.keyboard.press('Tab');
      const first = await page.evaluate(() => (document.activeElement as HTMLAnchorElement).getAttribute('href'));
      expect(first).toBe('/en/features/');
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => (document.activeElement as HTMLAnchorElement).getAttribute('href'))).toBe('/en/ways-to-use/');
    });

    test('links: each of this site\'s own pages a link names exists and is this site\'s, the others are full addresses', async ({ page, request }) => {
      await page.goto(path(p.slug));
      const hrefs = await page.locator('a[href]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!))]);
      expect(hrefs.length).toBeGreaterThan(10);
      for (const href of hrefs) {
        if (href.startsWith('#') || href.startsWith('mailto:')) continue;
        if (href.startsWith('/')) {
          expect(href, 'a root-relative link must be this site\'s own page (or the switcher\'s locale home page)').toMatch(new RegExp(`^\\/(?:(?:${LOCALES.filter((l) => l !== 'en').join('|')})\\/|en\\/(?:features(?:\\/[a-z0-9-]+)?|under-the-hood(?:\\/(?:ovdb-session-storage|tools-we-built))?|learn(?:\\/[a-z0-9/-]+)?|pain-points(?:\\/[a-z0-9-]+)?|solutions(?:\\/[a-z0-9-]+)?|for(?:\\/[a-z0-9-]+)?|supported-databases(?:\\/(?:mongodb|redis))?|ways-to-use|knowledge-graph|pricing|compare(?:\\/[a-z0-9-]+)?|about\\/tech-stack|terms|privacy|videos|etl)\\/(?:#[\\w-]+)?)?$`));
          const r = await request.get(href.replace(/#.*$/, ''));
          expect(r.status(), href).toBe(200);
          expect(await r.text(), href).not.toContain('sneat-datatug-root');
        } else expect(href, 'a link to another site is a full address').toMatch(/^https:\/\//);
      }
      // and the destinations that stay on datatug.io are datatug.io's, in full
      for (const stay of ['docs/', 'install/']) expect(hrefs).toContain(`https://datatug.io/${stay}`);
    });

    // There is no Russian version of the page, so the switcher must not pretend there is one: two entries, this page in English and the Russian HOME page, named as such.
    test('the header\'s language switcher has two entries: this page in English, and the Russian home page, which it says', async ({ page, request }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      const items = page.locator('.site-header .lang-menu a');
      await expect(items).toHaveCount(14);
      await expect(items.nth(0)).toHaveAttribute('href', path(p.slug));
      await expect(items.nth(0)).toHaveAttribute('aria-current', 'true');
      const ruItem = items.filter({ hasText: 'Русский' });
      await expect(ruItem).toHaveAttribute('href', '/ru/');
      await expect(ruItem).toHaveAttribute('lang', 'ru');
      await expect(page.getByRole('menuitem', { name: 'Русский (главная)', includeHidden: true })).toHaveAttribute('href', '/ru/');
      // the only link on the page to a Russian address is that entry, and the head names no Russian alternate
      expect(await page.locator('a[href^="/ru"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(['/ru/']);
      await expect(page.locator('head link[rel="alternate"], head link[hreflang]')).toHaveCount(0);
      expect((await request.get(`/ru/${p.slug}/`)).status(), `/ru/${p.slug}/ does not exist`).toBe(404);
      // and it works: the entry opens the Russian home page
      await page.locator('.site-header .lang-trigger').click();
      await ruItem.click();
      await expect(page).toHaveURL((u) => u.pathname === '/ru/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    });

    test('app navigation uses the expected destinations', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path(p.slug));
      await expect(page.locator('.header-signin')).toHaveCount(0);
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
        // All real text is checked (drawings with role="img" or aria-hidden are excluded).
        const axe = new AxeBuilder({ page }).exclude('[role="img"]').exclude('[aria-hidden="true"]');
        const results = await axe.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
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

test('Context Bag: the Russian homepage marks its English feature link, and the page shows its in-development status and responsive illustration', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/ru/');
  const promo = page.getByRole('link', { name: /Держите ход расследования вместе с Context Bag/ });
  await expect(promo).toHaveAttribute('href', '/en/features/context-bag/');
  await expect(promo).toHaveAttribute('hreflang', 'en');
  await expect(promo).toContainText('(англ.)');
  await promo.click();

  await expect(page).toHaveURL('/en/features/context-bag/');
  await expect(page).toHaveTitle('Keep the investigation together — DataTug');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Keep the investigation together');
  await expect(page.locator('[data-feature="context-bag"]')).toHaveAttribute('data-status', 'in-development');
  await expect(page.locator('.feature-detail__hero .eyebrow')).toHaveText('Feature 14 / 17');
  await expect(page.locator('.feature-media figcaption')).toContainText('Illustration.');
  await expect(page.locator('.feature-media figcaption')).toContainText('Context Bag is in development');

  const image = page.locator('.feature-media picture img');
  await expect(image).toHaveAttribute('alt', /tugboat draws a net of fish/);
  await expect(page.locator('.feature-media picture source[type="image/avif"]')).toHaveAttribute('srcset', /768w.*1536w/);
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);

  await page.goto('/en/features/');
  const card = page.locator('.features-card').filter({ hasText: 'Keep the investigation together' });
  await expect(card.locator('.features-card__number')).toHaveText('14 / 17');
  await expect(card.locator('[data-feature="context-bag"]')).toHaveAttribute('data-status', 'in-development');
  check();
});

test('ways to use: three ways in with their honest statuses, the two jumps of the home page land on their sections', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(path('ways-to-use'));
  await expect(page.locator('.entry-card')).toHaveCount(3);
  await expect(page.locator('.entry-card:nth-child(3) [data-feature="skills-plugin"]')).toHaveAttribute('data-status', 'available');
  await expect(page.locator('.status-list [data-feature="mcp-server"]')).toHaveAttribute('data-status', 'available');
  // The browser, terminal and external AI-agent paths each retain their direct next step.
  const card = (n: number) => page.locator(`.entry-card:nth-child(${n}) .entry-body > a:not(.entry-doc-link)`);
  await expect(card(1)).toHaveAttribute('href', 'https://datatug.app/home');
  await expect(card(2)).toHaveAttribute('href', 'https://datatug.io/apps/cli/');
  await expect(card(3)).toHaveAttribute('href', 'https://datatug.io/ai/');
  await expect(page.locator('.entry-card:nth-child(3) .entry-doc-link')).toHaveAttribute('href', 'https://datatug.io/en/docs/integrations/mcp/');
  await expect(page.locator('.entry-card:nth-child(1) .entry-status [data-feature="browser-chat-byok"]')).toHaveAttribute('data-status', 'available');
  await expect(page.locator('.entry-card:nth-child(2) .entry-status [data-feature="cli-chat"]')).toHaveAttribute('data-status', 'available');
  await expect(page.locator('.ways-close .ways-button')).toHaveAttribute('href', 'https://datatug.ai/');
  // the painted illustration loads from /static/
  await scrollThrough(page);
  await expect.poll(() => page.locator('.ways-paint').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  for (const id of ['use-cases', 'integrations']) {
    // from a blank page, so that the address is a fresh load (a same-page jump would be a smooth scroll that images loading above the target can cut short)
    await page.goto('about:blank');
    await page.goto(`${path('ways-to-use')}#${id}`, { waitUntil: 'load' });
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  check();
});

test('knowledge graph: the planned integration is marked planned and the example evidence panel responds to node selection', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto(path('knowledge-graph'));
  await expect(page.locator('.kg-status [data-feature="meaninggraph-integration"]')).toHaveAttribute('data-status', 'planned');
  await page.getByRole('button', { name: /Country MeaningGraph concept/ }).click();
  await expect(page.locator('#evidence-title')).toHaveText('An optional shared meaning');
  await expect(page.locator('#evidence-copy')).toContainText('A MeaningGraph DataModel can include or link a reusable meaning for a ModelSpec field.');
  await expect(page.locator('.kg-close .kg-button')).toHaveAttribute('href', '/en/ways-to-use/');
  await expect(page.locator('.layer-card')).toHaveCount(3);
  await expect(page.locator('.layer-card').getByRole('link', { name: 'DataTug · inventory & evidence', exact: true })).toHaveAttribute('href', '/');
  await scrollThrough(page);
  await expect.poll(() => page.locator('.kg-painted-art').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  check();
});

test('knowledge graph exposes ecosystem projects, the unified registry, and format documentation', async ({ page }) => {
  await page.goto(path('knowledge-graph'));
  const links = page.locator('.kg-ecosystem-links');
  for (const [name, href] of [
    ['OVDB (OpenVaultDB) ↗', 'https://openvaultdb.com/'],
    ['OVDB Directory ↗', 'https://directory.openvaultdb.com/'],
    ['MeaningGraph ↗', 'https://meaninggraph.io/'],
    ['MeaningGraph Registry ↗', 'https://meaninggraph.io/registry/'],
    ['ModelSpec technical docs ↗', 'https://modelspec.org/'],
    ['ModelSpec source', 'https://github.com/specscore/modelspec'],
  ]) await expect(links.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
});

/** The colour a pixel behind `el` really is: the first ancestor with a background that is not transparent (the panels here are plain colours). */
const backdrop = (el: Element): string => {
  for (let e: Element | null = el; e; e = e.parentElement) {
    const c = getComputedStyle(e).backgroundColor;
    if (c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c;
  }
  return 'rgb(255, 255, 255)';
};
const luminance = (color: string) => {
  const rgb = color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
  const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
};
const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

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

// The links of ways to use that are not buttons: on datatug.io they keep their colour when hovered; the site's own `a:hover` (a darker blue) must not take it. On the dark panel the
// dark blue was 1.6 to 1 against the panel.
test('the text links of ways to use keep their colour on hover and focus, and stay readable on their background', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(path('ways-to-use'));
  const links = page.locator('.entry-body > a, .handoff-copy > a, .status-list > a');
  expect(await links.count()).toBe(6);
  for (const link of await links.all()) {
    await link.scrollIntoViewIfNeeded();
    const rest = await link.evaluate((e) => getComputedStyle(e).color);
    await link.hover();
    const hovered = await link.evaluate((e, bd) => ({ color: getComputedStyle(e).color, bg: (new Function('return ' + bd))()(e) }), backdrop.toString());
    await page.mouse.move(0, 0);
    await link.focus();
    const focused = await link.evaluate((e) => getComputedStyle(e).color);
    const text = (await link.textContent())!.trim();
    expect(hovered.color, `${text}: hovered`).toBe(rest);
    expect(focused, `${text}: focused`).toBe(rest);
    expect(contrast(hovered.color, hovered.bg), `${text}: contrast of the hovered link with ${hovered.bg}`).toBeGreaterThanOrEqual(4.5);
  }
  // the "Available" dots: the page's green, not the home page chips' darker one
  const dots = await page.locator('.dt-status--available .dt-status__dot').evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
  expect(dots.length).toBeGreaterThan(3);
  for (const c of dots) expect(c).toBe('rgb(39, 135, 94)');
});

// ---- the same links and buttons as on datatug.io ----
//
// The words and the stylesheets of the painted pages are datatug.io's own, but the SITE's stylesheet around them is not, and the two are linked in the opposite order here, so a rule of one
// can win over a rule of the other where datatug.io's order gave the other result. This test does not look for such pairs: it compares what a visitor sees. For each of the five pages, every
// link, button and status pill in <main> is matched with the same element of datatug.io's build of the page, and its colour, background, border, underline and outline are compared at rest,
// hovered and focused. It needs datatug.io's build (CI builds it before this job and fails without it; locally, `pnpm --filter datatug-io build`, and it is skipped without it).

const ioDist = fileURLToPath(new URL('../../../io/dist/', import.meta.url));
const MIME: Record<string, string> = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain', '.woff2': 'font/woff2' };
let ioServer: Server | undefined;
let ioBase = '';
test.beforeAll(async () => {
  if (!existsSync(join(ioDist, 'index.html'))) {
    // CI always builds datatug.io first: a missing build there is a broken job, never a reason to compare nothing
    if (process.env.CI) throw new Error(`datatug.io's build is missing (${ioDist}): build it before this suite`);
    return;
  }
  ioServer = createServer((req, res) => {
    let file = normalize(join(ioDist, decodeURIComponent(new URL(req.url!, 'http://x').pathname)));
    if (!file.startsWith(ioDist)) return void res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return void res.writeHead(404).end();
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise<void>((done) => ioServer!.listen(0, '127.0.0.1', done));
  ioBase = `http://127.0.0.1:${(ioServer.address() as { port: number }).port}`;
});
test.afterAll(() => void ioServer?.close());

type Look = Record<string, string>;
const LOOK = ['color', 'backgroundColor', 'borderTopColor', 'borderTopWidth', 'textDecorationLine', 'textDecorationColor', 'outlineStyle', 'outlineWidth', 'outlineColor', 'opacity'] as const;
const lookOf = (e: Element): Look => { const c = getComputedStyle(e); return Object.fromEntries(['color', 'backgroundColor', 'borderTopColor', 'borderTopWidth', 'textDecorationLine', 'textDecorationColor', 'outlineStyle', 'outlineWidth', 'outlineColor', 'opacity'].map((k) => [k, (c as unknown as Record<string, string>)[k]])); };

/** Every visible link, button and status pill part of <main>, in order, with how each looks at rest, hovered and focused. */
async function looks(page: Page): Promise<{ name: string; rest: Look; hover: Look; focus: Look }[]> {
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }' });
  const els = page.locator('main a, main button, main .dt-status__chip, main .dt-status__dot');
  const out = [];
  for (let i = 0; i < (await els.count()); i++) {
    const el = els.nth(i);
    if (!(await el.isVisible())) continue;
    await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    const name = ((await el.evaluate((e) => `${e.tagName.toLowerCase()}.${(e as HTMLElement).className}`.replace(/\bastro-\w+\s?/g, ''))) + ' ' + ((await el.textContent()) ?? '').trim().replace(/\s+/g, ' ').slice(0, 30)).replace(/\s+/g, ' ').trim();
    const interactive = await el.evaluate((e) => e.matches('a, button'));
    await page.mouse.move(0, 0);
    const rest = await el.evaluate(lookOf);
    let hover = rest, focus = rest;
    if (interactive) {
      await el.hover();
      hover = await el.evaluate(lookOf);
      await page.mouse.move(0, 0);
      await el.focus();
      focus = await el.evaluate(lookOf);
      await el.evaluate((e) => (e as HTMLElement).blur());
    }
    out.push({ name, rest, hover, focus });
  }
  return out;
}

// (The inner pages moved here in Tasks 9 and 12, and datatug.io has no page of that name to be compared with. Their look was compared with datatug.io's page of origin/main, in
// every state, when they moved: the pull requests describe how.)
for (const p of PAGES.filter((x) => x.slug !== 'pricing')) {
  test(`${p.slug}: every link, button and pill in <main> looks as it does on datatug.io, at rest, hovered and focused`, async ({ browser }) => {
    test.skip(!ioServer, 'datatug.io is not built (pnpm --filter datatug-io build)');
    test.skip(!existsSync(join(ioDist, p.slug, 'index.html')), `${p.slug} moved to datatug.app (Task 12) and is no longer built on datatug.io`);
    test.setTimeout(120_000);
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const here = await ctx.newPage();
    const there = await ctx.newPage();
    await here.goto(path(p.slug));
    await there.goto(`${ioBase}/${p.slug}/`);
    await scrollThrough(here);
    await scrollThrough(there);
    const [mine, theirs] = [await looks(here), await looks(there)];
    expect(mine.length, 'the same number of links, buttons and pill parts').toBe(theirs.length);
    expect(mine.length).toBeGreaterThan(p.slug === 'terms' || p.slug === 'privacy' ? 2 : 5);
    const differences: string[] = [];
    mine.forEach((m, i) => {
      const t = theirs[i];
      expect(m.name, `element ${i} is the same element`).toBe(t.name);
      for (const state of ['rest', 'hover', 'focus'] as const) for (const k of LOOK) if (m[state][k] !== t[state][k]) differences.push(`${m.name} (${state}) ${k}: here ${m[state][k]}, datatug.io ${t[state][k]}`);
    });
    expect(differences).toEqual([]);
    await ctx.close();
  });
}

test('compare: eight families and seven named tools, each with the badge where a capability is planned', async ({ page }) => {
  await page.goto(path('compare'));
  await expect(page.locator('.cmp-family')).toHaveCount(8);
  await expect(page.locator('a.card.linked')).toHaveCount(7);
  await expect(page.locator('.planned-badge')).toHaveCount(9);
  const agentFamily = page.locator('.cmp-family').filter({ has: page.locator('.cmp-family-name', { hasText: 'AI data agents' }) });
  await expect(agentFamily.locator('dd').last()).toContainText('a local MCP server for project discovery, schemas, and saved SQL queries');
  // Applicability-ranked query assets remain planned; the shipped MCP bridge has no Planned badge.
  await expect(agentFamily.locator('.planned-badge')).toHaveCount(1);
  await expect(page.locator('a.card.linked').first()).toHaveAttribute('href', 'https://www.databricks.com/product/ai-bi/genie');
  await expect(page.locator('a.card.linked').first()).toHaveAttribute('rel', 'noopener');
});

test('terms and privacy: the legal text, numbered, with the controller named and the pages linking to each other here', async ({ page }) => {
  await page.goto(path('terms'));
  await expect(page.locator('main h2')).toHaveCount(9);
  await expect(page.locator('main')).toContainText('Effective 12 October 2026.');
  await expect(page.locator('main')).toContainText('Petamatic Limited, an Irish company');
  await expect(page.locator('main a', { hasText: 'Privacy notice' })).toHaveAttribute('href', '/en/privacy/');
  await expect(page.locator('main a', { hasText: 'pricing page' })).toHaveAttribute('href', '/en/pricing/');
  await expect(page.locator('main')).toContainText('the first base-subscription payment for each Pro or Business subscription');
  await expect(page.locator('main')).toContainText('Usage charges, prepaid capacity and separate add-ons are excluded.');
  await page.goto(path('privacy'));
  await expect(page.locator('main h2')).toHaveCount(10);
  await expect(page.locator('main')).toContainText('Effective 23 October 2026.');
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
  await expect(page.locator('h1')).toContainText('data knowledge graph');
  await page.locator('.brand').click();
  await expect(page).toHaveURL(/\/$/);
  await page.locator('.site-footer a', { hasText: 'Compare' }).click();
  await expect(page).toHaveURL(/\/en\/compare\/$/);
});

test('the Russian home page links to the English inner pages and marks every such link as English, in words for a screen reader too', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/ru/');
  const marked = page.locator('a[href^="/en/"]');
  expect(await marked.count()).toBeGreaterThanOrEqual(9);
  for (const link of await marked.all()) {
    await expect(link).toHaveAttribute('hreflang', 'en');
    // the header BAR carries the compact raised «EN»; the menu, the footer and the body keep «(англ.)»
    const inBar = (await link.evaluate((el) => el.closest('.site-header .nav') !== null)) as boolean;
    await expect(link.locator('.en-only')).toHaveText(inBar ? 'EN' : '(англ.)');
    await expect(link.locator('.en-only')).toHaveClass(inBar ? /en-only--compact/ : /^en-only$/);
    await expect(link.locator('.en-only')).toHaveAttribute('aria-hidden', 'true');
    await expect(link.locator('.en-only')).not.toHaveAttribute('title', /.+/);
    await expect(link.locator('.en-only + .sr-only')).toHaveText('(страница на английском)');
  }
  // the accessible name of the link reads the label and then that the page is English (the visible mark is not announced twice)
  const names: Record<string, string> = { '/en/features/': 'Возможности (страница на английском)', '/en/ways-to-use/': 'Способы работы (страница на английском)', '/en/knowledge-graph/': 'Граф знаний (страница на английском)', '/en/pricing/': 'Тарифы (страница на английском)', '/en/compare/': 'Сравнение (страница на английском)', '/en/privacy/': 'Конфиденциальность (страница на английском)', '/en/terms/': 'Условия (страница на английском)' };
  for (const [href, name] of Object.entries(names)) {
    await expect(page.locator(`.site-footer a[href="${href}"]`)).toHaveAccessibleName(name);
  }
  // the header's own: in the menu up to 1279px, so open it (the bar is not shown there)
  await page.setViewportSize({ width: 1100, height: 900 });
  await page.locator('.mobile-nav summary').click();
  await expect(page.getByRole('link', { name: names['/en/ways-to-use/'], exact: true }).first()).toBeVisible();
  await expect(page.locator('.mobile-nav nav a[href="/en/ways-to-use/"]')).toHaveAccessibleName(names['/en/ways-to-use/']);
  // and the accessibility tree at 1440px, where the bar shows the same name
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.site-header .nav a[href="/en/knowledge-graph/"]')).toHaveAccessibleName(names['/en/knowledge-graph/']);
  // in the bar the mark is the compact, raised «EN» (not announced; the same hidden words, so the same accessible name); the menu, the footer and the page keep «(англ.)»
  for (const href of ['/en/features/', '/en/ways-to-use/', '/en/knowledge-graph/', '/en/pricing/']) {
    const link = page.locator(`.site-header .nav a[href="${href}"]`);
    await expect(link).toHaveAttribute('hreflang', 'en');
    await expect(link).toHaveAccessibleName(names[href]);
    await expect(link.locator('.en-only--compact')).toHaveText('EN');
    await expect(link.locator('.en-only--compact')).toHaveAttribute('aria-hidden', 'true');
    await expect(link.locator('.en-only:not(.en-only--compact)')).toHaveCount(0);
    await expect(link.locator('.en-only + .sr-only')).toHaveText('(страница на английском)');
    await expect(page.locator(`.site-footer a[href="${href}"] .en-only`)).toHaveText('(англ.)');
  }
  await expect(page.locator('.site-header .nav a[href="/en/compare/"]')).toHaveCount(0);
  // the marked link in the header leads to the English page, whose switcher offers the way back to the Russian home page
  await page.locator('.site-header .nav a', { hasText: 'Способы работы' }).click();
  await expect(page).toHaveURL(/\/en\/ways-to-use\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.site-header .lang-menu a[href="/ru/"]')).toHaveCount(1);
});

for (const width of [320, 360, 390, 479, 480, 768, 1024, 1100, 1101, 1180, 1200, 1201, 1278, 1279, 1280, 1281, 1399, 1400]) {
  test(`the marks do not push the Russian home page sideways at ${width}px, and none is left alone on a line, with a wide font too`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/ru/');
    await scrollThrough(page);
    await expectNoClipping(page, `at ${width}px`);
    for (const font of [false, true]) {
      if (font) {
        await page.addStyleTag({ content: WIDE_FONT });
        await page.evaluate(() => document.fonts.ready);
        await expectNoClipping(page, `at ${width}px with a wide font`);
      }
      // a mark that is part of a line of its own is a mark that could belong to anything: the no-break space keeps it with the link's last word
      const alone = await page.locator('main a[href^="/en/"], .site-footer a[href^="/en/"]').evaluateAll((links) => links.filter((a) => (a as HTMLElement).offsetParent).flatMap((a) => {
        const mark = a.querySelector('.en-only')!.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(a);
        range.setEndBefore(a.querySelector('.en-only')!);
        const last = [...range.getClientRects()].filter((r) => r.width > 0).at(-1)!;
        return Math.abs(mark.top - last.top) > 8 ? [a.textContent!.trim()] : [];
      }));
      expect(alone, `a mark alone on a line at ${width}px${font ? ' with a wide font' : ''}`).toEqual([]);
    }
    await ctx.close();
  });
}

// The Russian header's bar (six labels, three of them English-only pages with the compact mark «EN», the switcher, two buttons) must fit with room to spare in any system font, or the menu
// button stays. Measured (apps/app/src/styles/locale-ru.css): the narrowest width where the wide font (104%) leaves 20px and a font 10% wider does not scroll sideways is 1270px; the bar
// is shown from 1280px.
const RU_FOLD = 1279;
for (const adjust of [100, 104, 110]) {
  test(`the Russian header: the menu button up to ${RU_FOLD}px, a bar with room to spare above it, never sideways scroll (every font 1.${adjust - 100}x wide)`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/ru/');
    if (adjust !== 100) {
      await page.addStyleTag({ content: `@font-face { font-family: 'Wide'; src: local('Verdana'), local('DejaVu Sans'), local('Arial'); size-adjust: ${adjust}%; } @font-face { font-family: 'Wide'; font-weight: 700; src: local('Verdana Bold'), local('DejaVu Sans Bold'), local('Arial Bold'); size-adjust: ${adjust}%; } html, html *, html *::before, html *::after { font-family: 'Wide', sans-serif !important; }` });
      await page.evaluate(() => document.fonts.ready);
    }
    for (const width of [1101, 1180, 1200, 1201, 1270, RU_FOLD - 1, RU_FOLD, RU_FOLD + 1, 1366, 1399, 1400, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await overflowX(page), `sideways scroll at ${width}px`).toBe(0);
      const bar = await page.locator('.site-header .nav').isVisible();
      expect(bar, `the bar at ${width}px (shown above ${RU_FOLD}px only)`).toBe(width > RU_FOLD);
      if (!bar) {
        await expect(page.locator('.mobile-nav summary'), `a menu button at ${width}px`).toBeVisible();
        continue;
      }
      const room = await page.evaluate(() => {
        const nav = document.querySelector('.site-header .nav')!.getBoundingClientRect();
        const items = [...document.querySelectorAll('.site-header .nav a')].map((a) => a.getBoundingClientRect());
        const brand = document.querySelector('.brand')!.getBoundingClientRect();
        const tools = document.querySelector('.header-tools')!.getBoundingClientRect();
        return { rows: new Set(items.map((i) => Math.round(i.top))).size, inside: Math.round(nav.width - (items.at(-1)!.right - items[0].left)), toBrand: Math.round(items[0].left - brand.right), toTools: Math.round(tools.left - items.at(-1)!.right) };
      });
      expect(room.rows, `the bar wraps at ${width}px`).toBe(1);
      expect(Math.min(room.toBrand, room.toTools), `the bar touches the logo or the tools at ${width}px`).toBeGreaterThanOrEqual(16);
      if (adjust <= 104 && width === RU_FOLD + 1) expect(room.inside, `room left in the bar at ${width}px`).toBeGreaterThanOrEqual(20);
    }
    await ctx.close();
  });
}

// ---- the menu behind the button and the switcher's list: every entry on one line ----
// The Russian menu was 215px, and «Способы работы (англ.)» wrapped to two lines; the switcher's list was 152px, and «Русский (главная)» wrapped on the inner pages. The menu is 250px in Russian
// now and the list grows to its longest entry. Each entry is one line of text (the marks included: «Тарифы (англ.)» is the longest of the three), at 320, 390, 1100 and 1200px, in Verdana
// and in a font 10% wider, on the Russian home page, on an English inner page and on the English home page.
const oneLine = (selector: string) => (page: Page) => page.locator(selector).evaluateAll((links) => links.filter((a) => (a as HTMLElement).offsetParent).map((a) => {
  // the lines of what is SHOWN: the screen-reader-only text is clipped to a 1px box, but its text is laid out (and measured) wherever that box is, so it is left out
  const shown = [...a.childNodes].filter((n) => !(n instanceof Element && n.classList.contains('sr-only')));
  // (a smaller mark sits on the same baseline a pixel or two off the text's centre, so lines are clusters of centres more than 6px apart)
  const centres = shown.flatMap((n) => { const r = document.createRange(); r.selectNodeContents(n); return [...r.getClientRects()]; }).filter((r) => r.width > 1 && r.height > 1).map((r) => r.top + r.height / 2).sort((x, y) => x - y);
  const lines = centres.filter((c, i) => i === 0 || c - centres[i - 1] > 6).length;
  return { text: a.textContent!.replace(/\s+/g, ' ').trim(), lines };
}));
for (const [what, url] of [['the Russian home page', '/ru/'], ['an English inner page', '/en/terms/'], ['the English home page', '/en/']] as const) {
  for (const width of [320, 390, 1100, 1200]) {
    for (const adjust of [100, 110]) {
      test(`${what} at ${width}px${adjust === 100 ? '' : ' (every font 10% wider)'}: each entry of the menu and of the switcher's list is one line, and both stay inside the screen`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(url);
        if (adjust !== 100) {
          await page.addStyleTag({ content: `@font-face { font-family: 'Wide'; src: local('Verdana'), local('DejaVu Sans'), local('Arial'); size-adjust: ${adjust}%; } @font-face { font-family: 'Wide'; font-weight: 700; src: local('Verdana Bold'), local('DejaVu Sans Bold'), local('Arial Bold'); size-adjust: ${adjust}%; } html, html *, html *::before, html *::after { font-family: 'Wide', sans-serif !important; }` });
          await page.evaluate(() => document.fonts.ready);
        }
        // the menu (only where the bar has folded into it)
        const summary = page.locator('.mobile-nav summary');
        if (await summary.isVisible()) {
          await summary.click();
          const entries = await oneLine('.mobile-nav nav a')(page);
          expect(entries.length).toBeGreaterThanOrEqual(7);
          expect(entries.filter((e) => e.lines !== 1), 'entries of the menu on more than one line').toEqual([]);
          if (url === '/ru/') expect(entries.map((e) => e.text)).toContain('Тарифы (англ.) (страница на английском)');
          const box = (await page.locator('.mobile-nav nav').boundingBox())!;
          expect(box.x, 'the menu starts inside the screen').toBeGreaterThanOrEqual(0);
          expect(box.x + box.width, 'and ends inside it (to the pixel: a font 10% wider puts the header 0.3px past the edge with or without this menu)').toBeLessThanOrEqual(width + 1);
          expect(Math.round(box.width)).toBe(url === '/ru/' ? 250 : 215);
          await summary.click();
        }
        // the switcher's list (all supported languages; on an inner page the Russian entry is «Русский (главная)»)
        await page.locator('.site-header .lang-trigger').hover();
        const items = await oneLine('.site-header .lang-menu a')(page);
        expect(items).toHaveLength(LOCALES.length);
        expect(items.filter((e) => e.lines !== 1), 'entries of the switcher on more than one line').toEqual([]);
        if (url === '/en/terms/') {
          expect(items.find((i) => i.text.startsWith('English'))?.text).toBe('English');
          expect(items.find((i) => i.text.startsWith('Русский'))?.text).toBe('Русский (главная)');
        }
        const list = (await page.locator('.site-header .lang-menu').boundingBox())!;
        expect(list.x).toBeGreaterThanOrEqual(0);
        expect(list.x + list.width).toBeLessThanOrEqual(width);
        await ctx.close();
      });
    }
  }
}


test('supported databases: linked catalogue loads and its wide table remains scrollable on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/en/');
  await page.locator('.sources-section a.sources-details').click();
  await expect(page).toHaveURL(/\/en\/supported-databases\/$/);
  await expect(page).toHaveTitle('Supported databases — DataTug');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Supported databases');
  const region = page.getByRole('region', { name: 'Database capabilities' });
  await expect(region).toHaveAttribute('tabindex', '0');
  await region.focus();
  await expect(region).toBeFocused();
  expect(await overflowX(page)).toBe(0);
  await expect(region.locator('tbody tr')).toHaveCount(databases.length);
  await region.evaluate((el) => { el.scrollLeft = el.scrollWidth; });
  const evidence = region.getByRole('link', { name: 'SQLite implementation evidence' });
  const bounds = await region.boundingBox();
  const link = await evidence.boundingBox();
  expect(bounds).not.toBeNull();
  expect(link).not.toBeNull();
  expect(link!.x).toBeGreaterThanOrEqual(bounds!.x);
  expect(link!.x + link!.width).toBeLessThanOrEqual(bounds!.x + bounds!.width);
  await expect(evidence).toHaveAttribute('href', /^https:\/\/github\.com\/datatug\/datatug-cli\/blob\/[a-f0-9]{40}\/pkg\/dbcopy\/url\.go$/);
});
