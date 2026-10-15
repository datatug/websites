import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { failOnConsoleErrors, overflowX } from './helpers';

/** The commands the page promotes, in order, with the label that says whether a plugin skill wraps each. Written out, not imported, so a change to the skeleton fails here until someone confirms it. */
const COMMANDS = ['compare', 'copy', 'queryRun', 'scanShow'] as const;
const LOCALES = [
  { locale: 'en', home: '/', path: '/commands/', h1: /Commands your agent can run\s+with or without a skill\./, link: /Commands an agent can run/, labels: ['No skill yet', 'No skill yet', 'No skill yet', 'Scan has a skill; show does not'], io: 'https://datatug.io/en/apps/cli/compare/' },
  { locale: 'ru', home: '/ru/', path: '/ru/commands/', h1: /Команды, которые может запускать ваш агент\s+с навыком и без него\./, link: /Команды, которые может запускать агент/, labels: ['Навыка пока нет', 'Навыка пока нет', 'Навыка пока нет', 'У scan есть навык, у show нет'], io: 'https://datatug.io/ru/apps/cli/compare/' },
] as const;

for (const { locale, home, path, h1, link, labels, io } of LOCALES) {
  test(`commands (${locale}): the page renders, each command says honestly whether a skill covers it, and links to its datatug.io page`, async ({ page }) => {
    const check = failOnConsoleErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveText(h1);
    const cards = page.locator('.cm-card');
    await expect(cards).toHaveCount(COMMANDS.length);
    for (const [i, id] of COMMANDS.entries()) {
      await expect(cards.nth(i)).toHaveAttribute('data-command', id);
      await expect(cards.nth(i).locator('.cm-skill')).toHaveText(labels[i]);
    }
    await expect(cards.nth(0).locator('a[href^="https://datatug.io/"]')).toHaveAttribute('href', io);
    // the captured compare JSON is on the page, character for character where it matters
    await expect(page.locator('#commands-json .cm-code').nth(1)).toContainText('"afterAbsent": true');
    await expect(page.locator('#commands-json .cm-code').nth(0)).toContainText('--json --details --limit 20');
    await expect(page.locator('#commands-gap a.dt-btn')).toHaveAttribute('href', locale === 'en' ? '/skills/' : '/ru/skills/');
    check();
  });

  test(`commands (${locale}): the three-ways card and the skills page link here`, async ({ page }) => {
    await page.goto(home);
    const more = page.locator('#three-ways .way--agent a[data-commands-link]');
    await expect(more).toHaveText(link);
    await expect(more).toHaveAttribute('href', path);
    await more.click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await page.goto(locale === 'en' ? '/skills/' : '/ru/skills/');
    await expect(page.locator('a[data-commands-link]')).toHaveAttribute('href', path);
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const width of [375, 768, 1280]) {
      test(`commands (${locale}, ${theme}, ${width}px): no horizontal overflow, no accessibility violations`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', colorScheme: theme });
        const page = await ctx.newPage();
        await page.goto(path);
        expect(await overflowX(page)).toBeLessThanOrEqual(0);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
        await ctx.close();
      });
    }
  }
}
