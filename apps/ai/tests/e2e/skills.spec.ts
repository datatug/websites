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
  { skill: 'datatug-query-builder', status: 'planned', feature: 'mcp-server' },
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
    expect(codes.slice(0, 2)).toEqual(['/plugin marketplace add sneat-co/ai-marketplace', '/plugin install datatug@sneat-co']);
    await expect(page.locator('[data-no-cli] code')).toHaveText('/datatug:datatug-install');
    await expect(page.locator('#skills-cli .sk-code')).toHaveText('datatug --help');
    // the CLI link goes to the install page; the source links go to the plugin and the marketplace
    await expect(page.locator('#skills-cli a.dt-btn')).toHaveAttribute('href', 'https://datatug.io/install/');
    await expect(page.locator('#skills-source a[href="https://github.com/datatug/ai-plugin"]')).toHaveCount(1);
    await expect(page.locator('#skills-source a[href="https://github.com/sneat-co/ai-marketplace"]')).toHaveCount(1);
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
    for (const width of [360, 390, 768, 1099, 1100, 1280, 1440]) {
      test(`skills: no horizontal overflow, nothing sticks out of its box (${locale}, ${theme}, ${width}px)`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.addInitScript((t) => localStorage.setItem('dt-theme', t), theme);
        await page.goto(path);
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
        await ctx.close();
      });
    }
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
