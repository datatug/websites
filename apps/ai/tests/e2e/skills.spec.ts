import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { statusOf } from '@datatug/site-kit/features';
import { kitStrings } from '@datatug/site-kit/strings';
import { LIVE, failOnConsoleErrors, overflowX } from './helpers';

/** The skills in the DataTug plugin (datatug/ai-plugin skills/), with the status each carries. Written out here, not imported, so a change to the skeleton fails this test until someone confirms it. */
const SKILLS = [
  { skill: 'datatug-install', status: 'available' },
  { skill: 'datatug-init', status: 'available' },
  { skill: 'datatug-projects', status: 'available' },
  { skill: 'datatug-scan', status: 'available' },
  { skill: 'datatug-validate', status: 'available' },
  { skill: 'datatug-serve', status: 'available' },
  { skill: 'datatug-datasets', status: 'in-development' },
  { skill: 'datatug-queries', status: 'in-development' },
  { skill: 'datatug-query-builder', status: 'planned', feature: 'query-builder-ai' },
] as const;
const LOCALES = [
  { locale: 'en', home: '/', path: '/skills/', h1: /Give your coding agent\s+DataTug skills\./, link: /See the skills and how to install them/ },
  { locale: 'ru', home: '/ru/', path: '/ru/skills/', h1: /Дайте вашему агенту\s+навыки DataTug\./, link: /Какие есть навыки и как их установить/ },
] as const;

for (const { locale, home, path, h1, link } of LOCALES) {
  test(`skills (${locale}): the page renders, each skill carries its honest status, the plugin commands are the verified ones`, async ({ page }) => {
    const check = failOnConsoleErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveText(h1);
    const k = kitStrings(locale);
    const skills = page.locator('.sk-skill');
    await expect(skills).toHaveCount(SKILLS.length);
    for (const [i, x] of SKILLS.entries()) {
      const item = skills.nth(i);
      await expect(item).toHaveAttribute('data-skill', x.skill);
      await expect(item.locator('.sk-skill__name')).toHaveText(`/datatug:${x.skill}`);
      const pill = item.locator('.dt-status');
      await expect(pill).toHaveAttribute('data-status', x.status);
      await expect(pill.locator('.dt-status__text')).toHaveText(k.status[x.status]);
      // a skill that is not ready says why; a ready one has no caveat
      await expect(item.locator('.sk-skill__note')).toHaveCount(x.status === 'available' ? 0 : 1);
      if ('feature' in x) {
        await expect(pill).toHaveAttribute('data-feature', x.feature);
        expect(statusOf(x.feature, LIVE)).toBe('planned');
        await expect(item.locator('.sk-skill__note')).toContainText(k.features[x.feature]);
      }
    }
    // the install commands, character for character
    const codes = await page.locator('.sk-step .sk-code').allInnerTexts();
    expect(codes.slice(0, 2)).toEqual(['/plugin marketplace add datatug/ai-marketplace', '/plugin install datatug@datatug']);
    await expect(page.locator('[data-no-cli] code')).toHaveText('/datatug:datatug-install');
    await expect(page.locator('#skills-cli .sk-code')).toHaveText('datatug --help');
    // the CLI link goes to the install page; the source links go to the plugin and the marketplace
    await expect(page.locator('#skills-cli a.dt-btn')).toHaveAttribute('href', 'https://datatug.io/install/');
    await expect(page.locator('#skills-source a[href="https://github.com/datatug/ai-plugin"]')).toHaveCount(1);
    await expect(page.locator('#skills-source a[href="https://github.com/datatug/ai-marketplace"]')).toHaveCount(1);
    // Codex and Cursor are not offered as installable
    for (const id of ['codex', 'cursor']) await expect(page.locator(`[data-agent="${id}"] .dt-status`)).toHaveAttribute('data-status', 'planned');
    await expect(page.locator('[data-agent="claude"] .dt-status')).toHaveAttribute('data-status', statusOf('skills-plugin', LIVE));
    check();
  });

  test(`skills (${locale}): the "Inside your own agent" card links here, and the page links back to the three ways`, async ({ page }) => {
    await page.goto(home);
    const card = page.locator('#three-ways .way--agent');
    const more = card.locator('a[data-skills-link]');
    await expect(more).toHaveText(link);
    await expect(more).toHaveAttribute('href', path);
    // only the first way links to it
    await expect(page.locator('#three-ways a[data-skills-link]')).toHaveCount(1);
    await more.click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('h1')).toHaveText(h1);
    await page.locator('a[data-skills-back]').click();
    await expect(page).toHaveURL(new RegExp(`${home}#three-ways$`));
    await expect(page.locator('#three-ways')).toBeVisible();
    // the footer carries the page too
    await expect(page.locator('.dt-footer a[href$="/skills/"]')).toHaveAttribute('href', path);
  });
}

test('skills: the language switcher keeps you on the skills page', async ({ page }) => {
  await page.goto('/skills/');
  await page.locator('.lang-trigger').first().click();
  await page.locator('.lang-menu a[hreflang="ru"]').first().click();
  await expect(page).toHaveURL(/\/ru\/skills\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.locator('.lang-trigger').first().click();
  await page.locator('.lang-menu a[hreflang="en"]').first().click();
  await expect(page).toHaveURL(/\/skills\/$/);
  await expect(page).not.toHaveURL(/\/ru\//);
});

for (const theme of ['light', 'dark'] as const) {
  for (const { locale, path } of LOCALES) {
    test(`skills: no horizontal overflow, nothing sticks out of its box (${locale}, ${theme})`, async ({ page }) => {
      const widths = [360, 390, 768, 1099, 1100, 1280, 1440];
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
      await page.setViewportSize({ width: widths[0], height: 900 });
      await page.goto(path);
      for (const width of widths) {
        await test.step(`${width}px`, async () => {
          await page.setViewportSize({ width, height: 900 });
          expect(await overflowX(page)).toBeLessThanOrEqual(0);
          const stray = await page.locator('.sk-step, .sk-agent, .sk-skill').evaluateAll((boxes) =>
            boxes.flatMap((box) => {
              const b = box.getBoundingClientRect();
              return [...box.querySelectorAll('*')]
                .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > b.right + 1 || r.left < b.left - 1); })
                .map((e) => `${e.tagName.toLowerCase()}.${(e as HTMLElement).className}`);
            }),
          );
          expect(stray, 'elements wider than their box').toEqual([]);
        });
      }
    });
    test(`skills: axe, no serious or critical violations (${locale}, ${theme})`, async ({ browser }) => {
      for (const width of [390, 1280]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(bad.map((v) => `${v.id} (${width}px): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        await ctx.close();
      }
    });
  }
}

/** The header's Skills item (datatug.ai's own navigation: Perimeter, Skills, ETL (English and Russian only), App, Pricing, Get started): what it says, how it links, and what is current. */
const HEADER = [
  { locale: 'en', home: '/', skills: '/skills/', label: 'Skills', doors: ['Perimeter', 'Skills', 'ETL', 'App', 'Pricing', 'Get started'] },
  { locale: 'ru', home: '/ru/', skills: '/ru/skills/', label: 'Навыки', doors: ['Perimeter', 'Навыки', 'ETL', 'Приложение', 'Цены', 'Начать'] },
] as const;

for (const { locale, home, skills, label, doors } of HEADER) {
  for (const from of [home, skills]) {
    test(`header (${locale}): the Skills item is on ${from}, second after Perimeter, linking to ${skills}`, async ({ page }) => {
      await page.goto(from);
      const nav = page.locator('nav.dt-doors');
      await expect(nav.locator('a')).toHaveText([...doors]);
      const item = nav.locator('a[data-door="skills"]');
      await expect(item).toHaveText(label);
      await expect(item).toHaveAttribute('href', skills);
      await expect(nav.locator('a[data-door="perimeter"]')).toHaveAttribute('href', `${home}perimeter/`);
      await expect(nav.locator('a[data-door="pricing"]')).toHaveAttribute('href', 'https://datatug.app/en/pricing/');
      // no Platform, AI or Docs door any more; the docs are in the footer
      await expect(nav.locator('a[data-door="io"], a[data-door="ai"], a[data-door="docs"]')).toHaveCount(0);
      // nothing in the header is a bare fragment link, so no item can be a dead anchor on the skills page
      const hrefs = await page.locator('.dt-header a').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
      expect(hrefs.filter((h) => h.startsWith('#'))).toEqual([]);
    });
  }

  test(`header (${locale}): on the skills page Skills is the one current page; on the home page no item is`, async ({ page }) => {
    await page.goto(skills);
    for (const scope of ['nav.dt-doors', 'nav.dt-mobile-menu']) {
      const nav = page.locator(scope);
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(nav.locator(`a[href="${skills}"]`)).toHaveAttribute('aria-current', 'page');
    }
    await page.goto(home);
    for (const scope of ['nav.dt-doors', 'nav.dt-mobile-menu']) {
      const nav = page.locator(scope);
      await expect(nav.locator('[aria-current]')).toHaveCount(0);
    }
  });
  test(`header (${locale}): the item works as a link: from the home page to the skills page, and back through the brand`, async ({ page }) => {
    await page.goto(home);
    await page.locator('nav.dt-doors a[data-door="skills"]').click();
    await expect(page).toHaveURL(new RegExp(`${skills}$`));
    await expect(page.locator('h1')).toHaveText(LOCALES.find((l) => l.locale === locale)!.h1);
    await page.locator('.dt-header .dt-brand').click();
    await expect(page).toHaveURL(new RegExp(`${home}$`));
  });

  test(`header (${locale}): mobile menu lists Skills, opens by keyboard, and the item is reachable with Tab`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(skills);
    const btn = page.locator('[data-menu-btn]');
    const menu = page.locator('nav.dt-mobile-menu');
    await expect(btn).toBeVisible();
    await expect(page.locator('nav.dt-doors')).toBeHidden();
    await expect(menu).toBeHidden();
    await btn.focus();
    await page.keyboard.press('Enter');
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.locator('a')).toHaveText([...doors]);
    const item = menu.locator(`a[href="${skills}"]`);
    await expect(item).toBeVisible();
    await expect(item).toHaveAttribute('aria-current', 'page');
    let reached = false;
    for (let i = 0; i < 8 && !reached; i++) {
      await page.keyboard.press('Tab');
      reached = await item.evaluate((el) => el === document.activeElement);
    }
    expect(reached, 'Tab from the menu button reaches the Skills item').toBe(true);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${skills}$`));
    await ctx.close();
  });
}

for (const theme of ['light', 'dark'] as const) {
  for (const { home, skills } of HEADER) {
    for (const from of [home, skills]) {
      test(`header: fits on one row, no horizontal overflow (${from}, ${theme})`, async ({ page }) => {
        const widths = [360, 390, 768, 899, 900, 950, 1000, 1099, 1100, 1249, 1250, 1280];
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.setViewportSize({ width: widths[0], height: 900 });
        await page.goto(from);
        const menuButton = page.locator('[data-menu-btn]');
        for (const width of widths) await test.step(`${width}px`, async () => {
          await page.setViewportSize({ width, height: 900 });
          expect(await overflowX(page)).toBeLessThanOrEqual(0);
          // Six items in English and Russian (ETL among them; the last a button) fit beside the tools from 1250px; the header folds to its menu below that.
          const wide = width >= 1250;
          await expect(page.locator('nav.dt-doors')).toBeVisible({ visible: wide });
          await expect(menuButton).toBeVisible({ visible: !wide });
          if (!wide) await menuButton.click();
          const links = page.locator(wide ? 'nav.dt-doors a' : 'nav.dt-mobile-menu a');
          await expect(links).toHaveCount(6);
          const boxes = await links.evaluateAll((as) => as.map((a) => { const r = a.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right }; }));
          for (const b of boxes) {
            expect(b.right, 'link inside the viewport').toBeLessThanOrEqual(width);
            expect(b.x).toBeGreaterThanOrEqual(0);
          }
          if (wide) {
            // one row: no link wrapped below the others, and the doors stop before the tools (language, theme) begin
            expect(new Set(boxes.map((b) => Math.round(b.y))).size, 'doors on one row').toBe(1);
            const tools = await page.locator('.dt-header__tools').evaluate((el) => el.getBoundingClientRect().left);
            expect(Math.max(...boxes.map((b) => b.right)), 'doors end before the tools').toBeLessThanOrEqual(tools);
          } else {
            await menuButton.click();
            await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
          }
        });
      });
    }
  }
}

/** The hero lede names the skills as a text link. */
for (const { locale, home, skills, text } of [
  { locale: 'en', home: '/', skills: '/skills/', text: 'DataTug AI skills' },
  { locale: 'ru', home: '/ru/', skills: '/ru/skills/', text: 'навыков DataTug для ИИ' },
] as const) {
  test(`hero lede (${locale}): the skills are a visible, keyboard-reachable text link to the skills page`, async ({ page }) => {
    await page.goto(home);
    const lede = page.locator('.hero__lede');
    const link = lede.locator('a');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveText(text);
    await expect(link).toHaveAttribute('href', skills);
    await expect(lede).not.toContainText(/[{}]/);
    // it reads as a link: underlined, and not the colour of the surrounding text
    const style = await link.evaluate((a) => ({ line: getComputedStyle(a).textDecorationLine, color: getComputedStyle(a).color, around: getComputedStyle(a.parentElement!).color }));
    expect(style.line).toContain('underline');
    expect(style.color).not.toBe(style.around);
    // it takes focus and Enter follows it
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${skills}$`));
    await expect(page.locator('h1')).toHaveText(LOCALES.find((l) => l.locale === locale)!.h1);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`hero lede (${locale}, ${theme}): the link passes axe (contrast, link in text block) at 390 and 1280`, async ({ browser }) => {
      for (const width of [390, 1280]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(home);
        const results = await new AxeBuilder({ page }).include('.hero__lede').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations.map((v) => `${v.id} (${width}px)`)).toEqual([]);
        expect(await overflowX(page)).toBeLessThanOrEqual(0);
        await ctx.close();
      }
    });
  }
}
