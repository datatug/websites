import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { FEATURES, statusOf } from '@datatug/site-kit/features';
import { kitStrings } from '@datatug/site-kit/strings';
import { LIVE, failOnConsoleErrors, overflowX } from './helpers';

/** The shared three platform paths: browser, terminal, and AI agent. */
const WAYS = [
  { id: 'browser', features: ['web-app', 'browser-chat-byok', 'web-managed-ai', 'session-handoff'], first: 'DataTug.app', label: { en: 'Start with', ru: 'Начните с' } },
  { id: 'terminal', features: ['tui-app', 'cli-chat', 'cli-managed-ai'], first: 'datatug chat', label: { en: 'Start with', ru: 'Начните с' } },
  { id: 'agent', features: ['skills-plugin', 'mcp-server', 'mcp-apps-explorer'], first: '/plugin install datatug@datatug', label: { en: 'Start with', ru: 'Начните с' } },
] as const;
const LOCALES = [{ locale: 'en', path: '/' }, { locale: 'ru', path: '/ru/' }] as const;

for (const { locale, path } of LOCALES) {
  test(`three ways (${locale}): three cards in order, each with its first step and the registry's status for everything it names`, async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await page.goto(path);
    const section = page.locator('#three-ways');
    await expect(section).toHaveCount(1);
    // directly after the hero answer (trace, result) and before the meaning section
    const order = await page.locator('section[id]').evaluateAll((els) => els.map((e) => e.id));
    expect(order.indexOf('three-ways')).toBe(order.indexOf('result') + 1);
    expect(order.indexOf('meaning')).toBe(order.indexOf('three-ways') + 1);
    const cards = section.locator('.way');
    await expect(cards).toHaveCount(3);
    const k = kitStrings(locale);
    for (const [i, way] of WAYS.entries()) {
      const card = cards.nth(i);
      await expect(card).toHaveAttribute('data-way', way.id);
      await expect(card.locator('.way__step-label')).toHaveText(way.label[locale]);
      await expect(card.locator('.way__cmd')).toHaveText(way.first);
      const pills = card.locator('[data-feature][data-status]');
      await expect(pills).toHaveCount(way.features.length);
      for (const [j, f] of way.features.entries()) {
        const pill = pills.nth(j);
        await expect(pill).toHaveAttribute('data-feature', f);
        // the label is the registry's status for this build, in the page's language
        await expect(pill).toHaveAttribute('data-status', statusOf(f, LIVE));
        await expect(pill.locator('.dt-status__text')).toHaveText(k.status[statusOf(f, LIVE)]);
        await expect(pill.locator('.dt-status__name')).toHaveText(k.features[f]);
      }
    }
    // what is not built is not labelled as built, whatever the build mode
    for (const f of ['query-builder-ai', 'schema-discovery-ai']) {
      await expect(section.locator(`[data-feature="${f}"]`)).toHaveAttribute('data-status', 'planned');
      expect(FEATURES[f as keyof typeof FEATURES].status).toBe('planned');
    }
    // The developer preview is distinct from planned UIBubbles composition.
    await expect(page.locator('#bubbles [data-feature="uibubbles-runtime"]')).toHaveAttribute('data-status', 'planned');
    const text = await section.innerText();
    if (locale === 'en') expect(text).toContain('developer preview');
    else expect(text).toContain('для разработчиков');
    expect(text).not.toMatch(/\bJev\b/);
    // the ledger files each feature where its pill says
    const ledger = await page.locator('#status [data-status-group]').evaluateAll((groups) =>
      Object.fromEntries(groups.flatMap((g) => [...g.querySelectorAll('li[data-feature]')].map((li) => [(li as HTMLElement).dataset.feature!, (g as HTMLElement).dataset.statusGroup!]))),
    );
    for (const way of WAYS) for (const f of way.features) expect(ledger[f], f).toBe(statusOf(f, LIVE));
    check();
  });

  test(`three ways (${locale}): the surfaces are visible, the paintings load, the section is reachable by its anchor`, async ({ page }) => {
    await page.goto(`${path}#three-ways`);
    for (const sel of ['.way--browser .wchat', '.way--terminal .wterm', '.way--agent .wterm', '.tw__support .wbuild']) await expect(page.locator(`#three-ways ${sel}`)).toBeVisible();
    await page.evaluate(async () => { const imgs = [...document.querySelectorAll<HTMLImageElement>('#three-ways img')]; imgs.forEach((i) => (i.loading = 'eager')); await Promise.all(imgs.map((i) => i.decode().catch(() => {}))); });
    const art = page.locator('#three-ways .way__art img');
    await expect(art).toHaveCount(3);
    for (const img of await art.all()) {
      await expect(img).toHaveAttribute('alt', '');
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    }
  });
}

for (const theme of ['light', 'dark'] as const) {
  for (const { locale, path } of LOCALES) {
    test(`three ways: no horizontal overflow, text wraps inside its card (${locale}, ${theme})`, async ({ page }) => {
      const widths = [360, 390, 768, 1280, 1440];
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
      await page.setViewportSize({ width: widths[0], height: 900 });
      await page.goto(`${path}#three-ways`);
      for (const width of widths) {
        await test.step(`${width}px`, async () => {
          await page.setViewportSize({ width, height: 900 });
          await page.locator('#three-ways').scrollIntoViewIfNeeded();
          expect(await overflowX(page)).toBeLessThanOrEqual(0);
          // nothing inside a card sticks out of it
          const stray = await page.locator('#three-ways .way').evaluateAll((cards) =>
            cards.flatMap((card) => {
              const box = card.getBoundingClientRect();
              return [...card.querySelectorAll('*')]
                .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > box.right + 1 || r.left < box.left - 1); })
                .map((e) => `${e.tagName.toLowerCase()}.${(e as HTMLElement).className}`);
            }),
          );
          expect(stray, 'elements wider than their card').toEqual([]);
        });
      }
    });
    test(`three ways: axe, no serious or critical violations (${locale}, ${theme})`, async ({ browser }) => {
      for (const width of [390, 1440]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(`${path}#three-ways`);
        await page.evaluate(async () => { const imgs = [...document.querySelectorAll<HTMLImageElement>('#three-ways img')]; imgs.forEach((i) => (i.loading = 'eager')); await Promise.all(imgs.map((i) => i.decode().catch(() => {}))); });
        const results = await new AxeBuilder({ page }).include('#three-ways').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id} (${width}px): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        await ctx.close();
      }
    });
  }
}

test('the supporting interfaces section keeps embedded views and session handoff discoverable', async ({ page }) => {
  await page.goto('/');
  const ifc = page.locator('#interfaces');
  await expect(ifc.locator('[data-feature="session-handoff"]')).toHaveCount(1);
  await expect(ifc).toContainText('Continued from your terminal');
  // The three main paths remain in the previous section; embeds and handoff details remain here as supporting capabilities.
  for (const f of ['skills-plugin', 'mcp-server']) await expect(ifc.locator(`[data-feature="${f}"]`)).toHaveCount(0);
  await expect(ifc.locator('[data-feature="browser-chat-byok"]')).toHaveCount(1);
  await expect(ifc.locator('.chan li')).toHaveCount(2);
  await expect(ifc.locator('[data-feature="web-managed-ai"]')).toHaveAttribute('data-status', 'available');
});
