import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { statusOf } from '@datatug/site-kit/features';
import { PLATFORM_PARTS } from '@datatug/site-kit/platform';
import { kitStrings } from '@datatug/site-kit/strings';
import { APP_URL, LIVE, failOnConsoleErrors, overflowX } from './helpers';

/** The platform strip right under the hero: what DataTug consists of, one line and one registry status per part. */
const LOCALES = [{ locale: 'en', path: '/', skills: '/skills/' }, { locale: 'ru', path: '/ru/', skills: '/ru/skills/' }] as const;
const HREFS = (skills: string) => ({ app: `${APP_URL}/home`, terminal: 'https://datatug.io/apps/cli/', agent: skills }) as const;

for (const { locale, path, skills } of LOCALES) {
  test(`platform strip (${locale}): the hero, the three AI problems and the Perimeter section first, then the strip, then the investigation demo and the trace; three ways in order, each capability with the registry's status`, async ({ page }) => {
    const check = failOnConsoleErrors(page);
    await page.goto(path);
    const ids = await page.locator('section[id]').evaluateAll((els) => els.map((e) => e.id));
    // design review 2026-11-06: the Perimeter band directly under the hero and the three problems; the investigation demo further down
    expect(ids.indexOf('ai-problems')).toBe(ids.indexOf('ask') + 1);
    expect(ids.indexOf('perimeter')).toBe(ids.indexOf('ai-problems') + 1);
    expect(ids.indexOf('platform')).toBe(ids.indexOf('perimeter') + 1);
    expect(ids.indexOf('demo')).toBe(ids.indexOf('platform') + 1);
    expect(ids.indexOf('trace')).toBe(ids.indexOf('demo') + 1);
    // the hero is still first on the page, and "Three ways" still follows the result
    expect(ids.indexOf('ask')).toBe(0);
    expect(ids.indexOf('three-ways')).toBe(ids.indexOf('result') + 1);
    const k = kitStrings(locale).platform;
    await expect(page.locator('#platform-title')).toHaveText(`${k.title} ${k.accent}`);
    const parts = page.locator('#platform [data-part]');
    await expect(parts).toHaveCount(PLATFORM_PARTS.length);
    const kit = kitStrings(locale);
    for (const [i, part] of PLATFORM_PARTS.entries()) {
      const li = parts.nth(i);
      await expect(li).toHaveAttribute('data-part', part.id);
      await expect(li.locator('h3')).toHaveText(new RegExp(`^${k.parts[part.id].name}`));
      const line = k.parts[part.id].line + (part.id === 'agent' ? ` ${k.mcpGuide}` : '');
      await expect(li.locator('.dt-platform__line')).toHaveText(line);
      const pills = li.locator('[data-feature][data-status]');
      await expect(pills).toHaveCount(part.features.length);
      for (const [j, f] of part.features.entries()) {
        await expect(pills.nth(j)).toHaveAttribute('data-feature', f);
        // the chip is the registry's status for this build, in the page's language
        await expect(pills.nth(j)).toHaveAttribute('data-status', statusOf(f, LIVE));
        await expect(pills.nth(j).locator('.dt-status__text')).toHaveText(kit.status[statusOf(f, LIVE)]);
      }
    }
    // both products and their chat work; the skills plugin and local MCP server work; the MCP Apps explorer remains a developer preview
    for (const [f, status] of [['web-app', 'available'], ['tui-app', 'available'], ['skills-plugin', 'available'], ['mcp-server', 'available'], ['mcp-apps-explorer', 'preview']] as const) {
      await expect(page.locator(`#platform [data-feature="${f}"]`)).toHaveAttribute('data-status', status);
    }
    // the ledger files each feature where its chip says
    const ledger = await page.locator('#status [data-status-group]').evaluateAll((groups) =>
      Object.fromEntries(groups.flatMap((g) => [...g.querySelectorAll('li[data-feature]')].map((li) => [(li as HTMLElement).dataset.feature!, (g as HTMLElement).dataset.statusGroup!]))),
    );
    for (const part of PLATFORM_PARTS) for (const f of part.features) expect(ledger[f], f).toBe(statusOf(f, LIVE));
    // no unfilled placeholder, no markup leaking as text
    expect(await page.locator('#platform').innerText()).not.toMatch(/\{[^}]*\}|<\/?[a-z]/i);
    check();
  });

  test(`platform strip (${locale}): every link goes where the strip says, and the ones on this site resolve`, async ({ page, request }) => {
    await page.goto(path);
    const expected = HREFS(skills);
    for (const part of PLATFORM_PARTS) {
      const link = page.locator(`#platform [data-part="${part.id}"] [data-part-link]`);
      await expect(link).toHaveAttribute('href', expected[part.id]);
    }
    await expect(page.locator('#platform .dt-platform__setup')).toHaveAttribute('href', `https://datatug.io/${locale}/docs/integrations/mcp/`);
    // on this site: the agent integration links to the skills page in the page's language
    expect((await request.get(skills)).status()).toBe(200);
    await expect(page.locator('#way-agent')).toHaveCount(1);
    await expect(page.locator('#way-agent')).toHaveAttribute('data-way', 'agent');
    // the card is the whole hit area: clicking the middle of the agent card opens the skills page
    await page.locator('#platform [data-part="agent"]').click({ position: { x: 40, y: 60 } });
    await expect(page).toHaveURL(new RegExp(`${skills}$`));
  });

  test(`platform strip (${locale}): the intro ends with the explicit address of the whole platform, datatug.io, a real keyboard-focusable link`, async ({ page }) => {
    await page.goto(path);
    const k = kitStrings(locale).platform;
    const line = page.locator('#platform [data-platform-whole]');
    await expect(line).toHaveCount(1);
    // the last line of the intro: after the lede, before the three parts
    const order = await page.locator('#platform').evaluate((s) => {
      const el = (sel: string) => s.querySelector(sel)!;
      const follows = (a: Element, b: Element) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
      return { afterLede: follows(el('.dt-platform__lede'), el('[data-platform-whole]')), beforeParts: follows(el('[data-platform-whole]'), el('.dt-platform__list')) };
    });
    expect(order).toEqual({ afterLede: true, beforeParts: true });
    await expect(line).toHaveText(new RegExp(`^${k.whole.label} ${k.whole.link}\\s*→$`));
    expect(k.whole.link).toBe('datatug.io');
    const link = line.getByRole('link', { name: k.whole.link });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', 'https://datatug.io/');
    // the arrow is a visible part of the link, hidden from assistive technology (the name is the address)
    await expect(link.locator('[aria-hidden="true"]')).toHaveText(/→/);
    // it reads as a link: underlined, and a different ink from the muted copy around it
    const style = await link.evaluate((a) => { const c = getComputedStyle(a); return { underline: c.textDecorationLine, color: c.color, around: getComputedStyle(a.parentElement!).color }; });
    expect(style.underline).toContain('underline');
    expect(style.color).not.toBe(style.around);
    // keyboard: it takes focus and shows a focus ring
    await link.focus();
    await expect(link).toBeFocused();
    expect(await link.evaluate((a) => getComputedStyle(a).outlineStyle)).not.toBe('none');
    // there are exactly three platform entries, none linked to datatug.io's self-address
    await expect(page.locator('#platform [data-part-link]')).toHaveCount(PLATFORM_PARTS.length);
    expect(await page.locator('#platform [data-part-link]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')))).not.toContain('https://datatug.io/');
  });

  test(`platform strip (${locale}): "Three ways" says what the strip does not: no sentence of the card repeats a part's line`, async ({ page }) => {
    await page.goto(path);
    const k = kitStrings(locale).platform;
    const ways = await page.locator('#three-ways').innerText();
    for (const part of PLATFORM_PARTS) expect(ways, part.id).not.toContain(k.parts[part.id].line);
    // AI-specific help stays as supporting content on this page.
    await expect(page.locator('#three-ways .way')).toHaveCount(3);
  });
}

const WIDTHS = [360, 390, 768, 1099, 1100, 1280] as const;
for (const theme of ['light', 'dark'] as const) {
  for (const { locale, path } of LOCALES) {
    test(`platform strip: no horizontal overflow, text stays inside its card (${locale}, ${theme})`, async ({ page }) => {
      const widths = WIDTHS;
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
      await page.setViewportSize({ width: widths[0], height: 900 });
      await page.goto(path);
      for (const width of widths) {
        await test.step(`${width}px`, async () => {
          await page.setViewportSize({ width, height: 900 });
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
          // the address line wraps inside the page's column and stays whole on screen
          const whole = await page.locator('#platform [data-platform-whole]').evaluate((p) => {
            const r = p.getBoundingClientRect();
            const a = p.querySelector('a')!.getBoundingClientRect();
            return { left: r.left, right: r.right, linkLeft: a.left, linkRight: a.right, vw: document.documentElement.clientWidth };
          });
          expect(whole.left).toBeGreaterThanOrEqual(0);
          expect(whole.right).toBeLessThanOrEqual(whole.vw);
          expect(whole.linkLeft).toBeGreaterThanOrEqual(0);
          expect(whole.linkRight).toBeLessThanOrEqual(whole.vw);
          // the layout: one column of compact cards, two by two, then three in a row
          const columns = await page.locator('#platform .dt-platform__part').evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
          expect(columns).toBe(width >= 1100 ? 3 : width >= 600 ? 2 : 1);
        });
      }
    });
    test(`platform strip: axe, no serious or critical violations (${locale}, ${theme})`, async ({ browser }) => {
      for (const width of [390, 1280]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(path);
        const results = await new AxeBuilder({ page }).include('#platform').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id} (${width}px): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        await ctx.close();
      }
    });
  }
}
