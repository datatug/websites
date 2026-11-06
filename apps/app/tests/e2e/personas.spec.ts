import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PERSONAS, PERSONAS_INDEX, personaHref, personasFor } from '../../src/content/personas';
import { SOLUTIONS, SOLUTION_CTA, solutionHref } from '../../src/content/solutions';
import { INDEXABLE, WIDE_FONT, expectNoClipping, failOnConsoleErrors, scrollThrough } from './helpers';

// The eight persona pages (/en/for/<slug>/) and their index, English only: rendered, titled, canonical, the right primary action, every
// solution card a page this site serves, every picture with alt text and loaded; nothing scrolls sideways or is cut off at five widths in light
// and dark (one light palette: dark is the visitor's OS preference and must read the same) or with a wide font; axe in both schemes.

const PAGES = [
  { path: '/en/for/', title: `${PERSONAS_INDEX.title} — DataTug`, h1: PERSONAS_INDEX.title, cta: SOLUTION_CTA.href },
  ...PERSONAS.map((p) => ({ path: personaHref(p.slug), title: `${p.title} — DataTug`, h1: p.title, cta: p.cta?.href ?? SOLUTION_CTA.href })),
];
const WIDTHS = [360, 390, 768, 1280, 1440];
const loaded = (img: import('@playwright/test').Locator) => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth);

for (const p of PAGES) {
  test.describe(p.path, () => {
    test('renders: 200, titled, one h1, its own canonical, a breadcrumb, no console error, the primary action', async ({ page, request }) => {
      const check = failOnConsoleErrors(page);
      expect((await request.get(p.path)).status()).toBe(200);
      await page.goto(p.path);
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://datatug.app${p.path}`);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(INDEXABLE ? 0 : 1);
      await expect(page.locator('main .features-button--primary').first()).toHaveAttribute('href', p.cta);
      const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(ld.join('\n')).toContain('"BreadcrumbList"');
      check();
    });

    test('pictures: every image loads; each one that carries meaning has alt text, decorative ones are hidden', async ({ page }) => {
      await page.goto(p.path);
      await scrollThrough(page);
      const imgs = page.locator('main img');
      expect(await imgs.count()).toBeGreaterThan(0);
      for (const img of await imgs.all()) {
        // a card's hidden face (the before/after stack shows one face of each card) is not rendered, so it is never fetched
        if (!(await img.isVisible())) { expect(await img.getAttribute('alt')).toBe(''); continue; }
        await img.scrollIntoViewIfNeeded();
        // decorative pictures (the before/after vignettes, the solution cards' pictures where the card names it) are hidden with empty alt; the others describe the scene
        if (await img.getAttribute('aria-hidden') === 'true') expect(await img.getAttribute('alt'), await img.getAttribute('src') ?? '').toBe('');
        else expect((await img.getAttribute('alt'))?.length ?? 0, await img.getAttribute('src') ?? '').toBeGreaterThan(20);
        await expect.poll(() => loaded(img)).toBeGreaterThan(0);
      }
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
      for (const href of hrefs) {
        if (href.startsWith('#')) { await expect(page.locator(href), href).toHaveCount(1); continue; }
        if (href.startsWith('/')) {
          const r = await request.get(href.replace(/#.*$/, ''));
          expect(r.status(), href).toBe(200);
          expect(await r.text(), href).not.toContain('sneat-datatug-root');
        } else expect(href, 'a link to another site is a full address').toMatch(/^https:\/\//);
      }
    });
  });
}

test('each persona page leads to its solutions with the gate cards, and the index links all eight', async ({ page }) => {
  for (const p of PERSONAS) {
    await page.goto(personaHref(p.slug));
    const cards = page.locator('.persona-solutions a');
    await expect(cards).toHaveCount(p.solutions.primary.length);
    for (const [i, s] of p.solutions.primary.entries()) {
      await expect(cards.nth(i)).toHaveAttribute('href', solutionHref(s));
      await expect(cards.nth(i)).toHaveAttribute('data-funnel', `persona-${p.slug}`);
      await expect(cards.nth(i).locator('.home-solutions__pitch')).toHaveText(p.why[s]!);
      await expect(page.locator(`#${s}`)).toHaveCount(1);
    }
    const also = page.locator('.persona-also a');
    await expect(also).toHaveCount(p.solutions.secondary.length);
    for (const [i, s] of p.solutions.secondary.entries()) await expect(also.nth(i)).toHaveAttribute('href', solutionHref(s));
    await expect(page.locator('.persona-day li')).toHaveCount(p.day.length);
    await expect(page.locator('.ba__after .dt-status')).toHaveCount(p.task.after.length);
  }
  await page.goto('/en/for/');
  const links = page.locator('.persona-cards a');
  await expect(links).toHaveCount(PERSONAS.length);
  for (const [i, p] of PERSONAS.entries()) await expect(links.nth(i)).toHaveAttribute('href', personaHref(p.slug));
});

test('security and compliance: masking and the audit trail are marked planned', async ({ page }) => {
  await page.goto(personaHref('security-and-compliance'));
  for (const name of ['Meaning-driven masking on the server', 'Audit trail merged with provenance']) {
    const pills = page.locator('.solution-needs', { hasText: name }).locator('.dt-status');
    expect(await pills.count()).toBeGreaterThan(0);
    for (const pill of await pills.all()) await expect(pill).toHaveAttribute('data-status', 'planned');
  }
});

test('solution pages: the role chips match the mapping, as "Starts here" and "Also useful" rows of at most four plus "+N roles", each to the role\'s page at this solution', async ({ page, request }) => {
  for (const s of SOLUTIONS) {
    await page.goto(solutionHref(s.slug));
    const who = personasFor(s.slug);
    for (const [label, list] of [['Starts here:', who.filter((w) => w.primary)], ['Also useful:', who.filter((w) => !w.primary)]] as const) {
      const row = page.locator('.solution-who', { hasText: label });
      if (list.length === 0) { await expect(row).toHaveCount(0); continue; }
      const chips = row.locator('a.role-chip:not(.role-chip--more)');
      await expect(chips).toHaveCount(Math.min(4, list.length));
      for (const [i, { persona, primary }] of list.slice(0, 4).entries()) {
        await expect(chips.nth(i)).toHaveAttribute('href', `${personaHref(persona.slug)}#${s.slug}`);
        if (primary) await expect(chips.nth(i)).toHaveClass(/is-primary/); else await expect(chips.nth(i)).not.toHaveClass(/is-primary/);
      }
      if (list.length > 4) await expect(row.locator('.role-chip--more')).toHaveText(`+${list.length - 4} roles`);
      const href = await chips.first().getAttribute('href');
      expect((await request.get(href!.replace(/#.*$/, ''))).status()).toBe(200);
    }
  }
});

// The roles × solutions matrix, on /en/for/ and /en/solutions/: a table on wide screens (every mark a link to the role's page at the solution,
// headers to their pages, row and column highlighted on hover), a per-role list on phones; no sideways scroll, axe clean.
for (const path of ['/en/for/', '/en/solutions/']) {
  test(`${path}: the roles × solutions matrix links every mark to its role and solution, and highlights the row and column under the pointer`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const table = page.locator('.role-matrix table');
    await expect(table.locator('caption')).toHaveCount(1);
    await expect(table.locator('thead th[scope="col"]')).toHaveCount(SOLUTIONS.length + 1);
    await expect(table.locator('tbody th[scope="row"]')).toHaveCount(PERSONAS.length);
    for (const [r, p] of PERSONAS.entries()) {
      await expect(table.locator('tbody tr').nth(r).locator('th a')).toHaveAttribute('href', personaHref(p.slug));
      for (const [c, s] of SOLUTIONS.entries()) {
        const cell = table.locator('tbody tr').nth(r).locator('td').nth(c);
        const kind = p.solutions.primary.includes(s.slug) ? 'Primary' : p.solutions.secondary.includes(s.slug) ? 'Also useful' : '';
        if (!kind) { await expect(cell.locator('a')).toHaveCount(0); continue; }
        await expect(cell.locator('a')).toHaveAttribute('href', `${personaHref(p.slug)}#${s.slug}`);
        await expect(cell.locator('.sr-only')).toHaveText(`${kind}: ${p.name}, ${s.name}`);
      }
    }
    for (const [c, s] of SOLUTIONS.entries()) await expect(table.locator('thead th').nth(c + 1).locator('a')).toHaveAttribute('href', solutionHref(s.slug));
    // hover the developers × data exploration mark: its row and its column light up, another row does not
    const col = SOLUTIONS.findIndex((s) => s.slug === 'data-exploration');
    await table.locator('tbody tr').nth(0).locator('td').nth(col).locator('a').hover();
    const bg = (loc: import('@playwright/test').Locator) => loc.evaluate((el) => getComputedStyle(el).backgroundColor);
    const lit = await bg(table.locator('tbody tr').nth(0).locator('th'));
    expect(await bg(table.locator('tbody tr').nth(5).locator('td').nth(col)), 'same column').toBe(lit);
    expect(await bg(table.locator('thead th').nth(col + 1)), 'its column header').toBe(lit);
    expect(await bg(table.locator('tbody tr').nth(5).locator('th')), 'another row').not.toBe(lit);
    // phones: the per-role list, not a table
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.locator('.role-matrix__wide')).toBeHidden();
    await expect(page.locator('.role-matrix__list li')).toHaveCount(PERSONAS.length);
    await expect(page.locator('.role-matrix__list li').first().locator('.role-chip.is-primary')).toHaveCount(PERSONAS[0].solutions.primary.length);
  });
}
