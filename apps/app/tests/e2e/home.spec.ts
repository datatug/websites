import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { databases } from '../../src/data/supported-databases.mjs';
import { HOME_ENTRY, SOLUTIONS, solutionHref } from '../../src/content/solutions';
import { PERSONAS, personaHref } from '../../src/content/personas';
import { LOCALES } from '../../locales.mjs';
import { APP_URL, WIDE_FONT, HANDOFF_PARAMS, HANDOFF_PATH, HOME, LANGS, LIVE, PROJECT_LIVE, QUESTION_PARAM, SCENARIOS, START_CHAT_PATH, captureHandoff, expectNoClipping, failOnConsoleErrors, handoffParams, handoffRaw, handoffUrl, overflowX, scrollThrough, type Lang } from './helpers';

const composer = '#ask [data-ask]';
/** The scenario tab (a radio presented as a tab). */
const tab = (page: Page, id: string) => page.locator(`${composer} input[data-scenario="${id}"]`);

/** What each language's home page says in the places the tests pin. */
const WORDS = {
  en: { h1: /Query multiple\s*databases\s*at once\./, intro: 'data exploration tool', tryDemo: 'Explore the demo project', openApp: 'Open DataTug', openWebUi: 'Open DataTug Web UI', askTitle: 'Ask it in plain words.', capabilities: ['Connect', 'Explore', 'Query', 'Analyse', 'AI Chat', 'Share'], incident: 'Incidents surface the truth. Preserve it.', note: 'Product illustration', signIn: 'Sign in', getStarted: 'Get started' },
  ru: { h1: /Запрос к разным\s*базам данных\s*сразу\./, intro: 'инструмент исследования данных', tryDemo: 'Посмотреть демо-проект', openApp: 'Открыть DataTug', openWebUi: 'Открыть веб-интерфейс DataTug', askTitle: 'Спросите обычными словами.', capabilities: ['Подключение', 'Исследование', 'Запросы', 'Анализ', 'ИИ-чат', 'Общий доступ'], incident: 'Инциденты вскрывают правду. Сохраните её.', note: 'Иллюстрация продукта', signIn: 'Войти', getStarted: 'Начать' },
} as const;

for (const lang of LANGS) {
  const w = WORDS[lang];
  const home = HOME[lang];

  test.describe(`home page, ${lang}`, () => {
    test('hero: the headline, the product window, the tug that tows it and the lighthouse', async ({ page }) => {
      const check = failOnConsoleErrors(page);
      await page.goto(home);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveText(w.h1);
      await expect(page.locator('.hero-intro')).toContainText(w.intro);
      await expect(page.locator('.benefits li')).toHaveCount(4);
      // the first button opens the live demo (DataTug.app/demo/start, the app's short opening address, opens the public demo project); the second opens the app's start page, not the domain's root (which is this landing)
      const demo = 'https://datatug.app/demo/start';
      const actions = page.locator('.hero-cta .home-actions');
      await expect(actions.getByRole('link', { name: w.tryDemo })).toHaveAttribute('href', demo);
      await expect(actions.getByRole('link', { name: w.openWebUi, exact: true })).toHaveAttribute('href', 'https://datatug.app/home');
      // the product picture's caption also leads to the live demo
      await expect(page.locator('.hero-visual .illustration-note a')).toHaveAttribute('href', demo);
      // the painted pieces are decorative (alt="", hidden from assistive technology) and actually load
      await scrollThrough(page);
      for (const sel of ['.tow-tug', '.waterline', '.waterline-lighthouse']) {
        const art = page.locator(`.home-hero ${sel}`);
        await expect(art, sel).toHaveAttribute('aria-hidden', 'true');
        await expect(art.locator('img'), sel).toHaveAttribute('alt', '');
        await expect.poll(() => art.locator('img').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), sel).toBe(true);
      }
      await expect(page.locator('.app-window')).toHaveAttribute('role', 'img');
      await expect(page.locator('.hero-visual .illustration-note')).toContainText(w.note);
      // one column: the tug crosses under the window's corner, so the caption drops its link to stay clear of it
      await page.setViewportSize({ width: 375, height: 812 });
      await expect(page.locator('.hero-visual .illustration-note a')).toBeHidden();
      await expect(page.locator('.hero-visual .illustration-note')).toBeVisible();
      check();
    });

    // Founder, 2026-10-28: under the demo button the fine print is three centred lines, one under another, with no separators; the CLI link sits under
    // the Web UI button. Each button has its own column, and the columns share a row only when they have room.
    test('hero: the fine print stacks under the demo button, centred, without separators, and each note stays with its own button, at every layout', async ({ page }) => {
      await page.goto(home);
      for (const width of [320, 375, 768, 900, 1000, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(() => document.fonts.ready);
        const r = await page.locator('.hero-cta .home-actions').evaluate((actions) => {
          const columns = [...actions.querySelectorAll('.hero-action')];
          const fine = actions.querySelector('.hero-fine') as HTMLElement;
          const items = [...fine.children] as HTMLElement[];
          const tops = items.map((li) => li.getBoundingClientRect().top);
          const box = fine.getBoundingClientRect();
          return {
            columns: columns.length,
            fineInDemoColumn: columns[0].contains(fine) && columns[0].querySelector('.home-button.primary') !== null,
            cliInWebUiColumn: columns[1].querySelector('a.hero-cli') !== null && columns[1].querySelector('.home-button.secondary') !== null,
            count: items.length,
            stacked: tops.every((t, i) => i === 0 || t > tops[i - 1] + 1),
            dots: items.map((li) => getComputedStyle(li, '::before').display),
            centred: getComputedStyle(fine).alignItems === 'center' && getComputedStyle(fine).textAlign === 'center',
            inside: items.every((li) => { const b = li.getBoundingClientRect(); return b.left >= box.left - 0.5 && b.right <= box.right + 0.5; }),
          };
        });
        expect(r.columns, `${width}px`).toBe(2);
        expect(r.fineInDemoColumn, `${width}px: the fine print is under the demo button`).toBe(true);
        expect(r.cliInWebUiColumn, `${width}px: the CLI link is under the Web UI button`).toBe(true);
        expect(r.count, `${width}px`).toBe(2);
        expect(r.stacked, `${width}px: one item per line`).toBe(true);
        expect(r.dots, `${width}px: no separator`).toEqual(['none', 'none']);
        expect(r.centred, `${width}px`).toBe(true);
        expect(r.inside, `${width}px: no item runs out of the list`).toBe(true);
      }
    });

    test('explore: the join note sits with the heavy-lifting card and its arrow points at the tables, at every layout', async ({ browser }) => {
      for (const width of [390, 768, 1000, 1440]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto(home);
        const arrow = (await page.locator('.join-scribble svg').boundingBox())!;
        const tables = (await page.locator('.schema-diagram').boundingBox())!;
        const card = (await page.locator('.lift-card').boundingBox())!;
        if (width > 600) {
          expect(arrow.y, `${width}px: the note is under the card`).toBeGreaterThanOrEqual(card.y + card.height);
          const tip = arrow.x + arrow.width * 6 / 58;
          expect(tip, `${width}px: the arrow's tip stops clear of the tables`).toBeGreaterThanOrEqual(tables.x + tables.width);
          expect(tip, `${width}px: the arrow's tip reaches the gap beside the tables`).toBeLessThanOrEqual(tables.x + tables.width + 28);
        } else {
          expect(arrow.y, `${width}px: the note is right under the tables`).toBeGreaterThanOrEqual(tables.y + tables.height);
          expect(arrow.y + arrow.height, `${width}px: the note comes before the card`).toBeLessThanOrEqual(card.y);
        }
        await ctx.close();
      }
    });

    test('hero: on phones the window fills the column and the tug stays locked to its corner, in the water', async ({ browser }) => {
      for (const width of [320, 360, 390, 430, 500, 600]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto(home);
        const win = (await page.locator('.app-window').boundingBox())!;
        const column = (await page.locator('.hero-visual').boundingBox())!;
        const tug = (await page.locator('.home-hero .tow-tug').boundingBox())!;
        const water = (await page.locator('.home-hero .waterline').boundingBox())!;
        expect(Math.abs(win.width - column.width), `${width}px: the window fills the column`).toBeLessThanOrEqual(1);
        expect(tug.y, `${width}px: the tug is under the window`).toBeGreaterThanOrEqual(win.y + win.height);
        expect(Math.abs(win.x + win.width - (tug.x + tug.width) - 27), `${width}px: the tug keeps its place under the window's right corner`).toBeLessThanOrEqual(2);
        expect(tug.y + tug.height * .9, `${width}px: the keel is in the water`).toBeGreaterThan(water.y);
        expect(tug.y + tug.height * .9, `${width}px: the keel is in the water`).toBeLessThanOrEqual(water.y + water.height);
        await ctx.close();
      }
    });

    test('hero: the tow line stays on the stern through the entrance animation', async ({ page }) => {
      for (const width of [1000, 1920, 2560]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(home);
        const gap = await page.evaluate(() => {
          document.getAnimations().filter((a) => /tow-/.test((a as CSSAnimation).animationName ?? '')).forEach((a) => { a.pause(); a.currentTime = 250; });
          return document.querySelector('.tow-line')!.getBoundingClientRect().left - document.querySelector('.tow-tug')!.getBoundingClientRect().right;
        });
        expect(Math.abs(gap), `${width}px: the line reaches the tug at the animation's start`).toBeLessThanOrEqual(16);
      }
    });

    test('hero: nothing in the illustration covers the "All videos" link (2026-11-05: the tow line swallowed its clicks on wide screens)', async ({ page }) => {
      for (const width of [1000, 1440, 1920, 2560, 3440]) {
        await page.setViewportSize({ width, height: 1000 });
        await page.goto(home);
        const link = page.locator('.intro-all');
        await link.scrollIntoViewIfNeeded();
        // probe the settled layout: the tow line grows during the entrance animation
        await page.evaluate(() => document.getAnimations().forEach((a) => a.finish()));
        const covered = await link.evaluate((a) => {
          const b = a.getBoundingClientRect();
          return [0.1, 0.5, 0.9].map((f) => document.elementFromPoint(b.left + b.width * f, b.top + b.height / 2)).filter((e) => !(e && a.contains(e))).map((e) => e?.getAttribute('class') ?? e?.tagName ?? 'nothing');
        });
        expect(covered, `${width}px: the link is the topmost element across its width`).toEqual([]);
      }
    });

    test('hero: the boat and the water are above the fold on common screens', async ({ browser }) => {
      for (const [width, height] of [[1280, 680], [1440, 790], [1536, 730], [1600, 900], [1720, 1000], [1920, 970]]) {
        const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto(home);
        await page.evaluate(() => document.fonts.ready);
        const tug = (await page.locator('.home-hero .tow-tug').boundingBox())!;
        expect(tug.y + tug.height * .9, `${width}x${height}: the keel is on the first screen`).toBeLessThanOrEqual(height);
        await ctx.close();
      }
    });

    test('hero and builder: illustrations align with their copy and callouts stay clear of pictured controls', async ({ browser }) => {
      for (const width of [390, 600, 601, 768, 881, 1000, 1180, 1280, 1440, 1680, 1920]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto(home);
        await page.evaluate(() => document.fonts.ready);
        const win = (await page.locator('.app-window').boundingBox())!;
        const tug = (await page.locator('.home-hero .tow-tug').boundingBox())!;
        expect(tug.y, `tug is below the window at ${width}px`).toBeGreaterThan(win.y + win.height - 4);
        expect(tug.x, `tug stays on screen at ${width}px`).toBeGreaterThanOrEqual(0);
        if (width > 880) {
          // the headline has its own row across the hero: it may never run into the window below it
          const h1Bottom = await page.locator('.hero-title').evaluate((h) => { const r = document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect().bottom; });
          expect(h1Bottom, `the headline ends above the window at ${width}px`).toBeLessThan(win.y);
          const textBox = (selector: string) => page.locator(selector).evaluate((h) => { const r = document.createRange(); r.selectNodeContents(h); const b = r.getBoundingClientRect(); return { top: b.top, right: b.right, bottom: b.bottom }; });
          const subtitle = await textBox('.hero-subtitle');
          const vision = await textBox('.hero-vision');
          expect(vision.top, `${width}px: the vision line stays clear of the subtitle`).toBeGreaterThanOrEqual(subtitle.bottom - 1);
          const intro = (await page.locator('.hero-intro').boundingBox())!;
          const thumb = (await page.locator('.intro-thumb').boundingBox())!;
          const water = (await page.locator('.home-hero .waterline').boundingBox())!;
          expect(Math.abs(win.y - intro.y), `${width}px: the window starts level with the introduction`).toBeLessThanOrEqual(1);
          expect(Math.abs(win.y + win.height - (thumb.y + thumb.height)), `${width}px: the window ends level with the video`).toBeLessThanOrEqual(2);
          // the tug is part of the painting: the same spot on the same wave, whatever the window above it does
          expect(Math.abs(tug.y + tug.height * .9 - water.y - width * .066), `${width}px: the keel stays at one depth in the painting`).toBeLessThanOrEqual(3);
          expect(Math.abs(tug.x + tug.width / 2 - width * .3), `${width}px: the tug stays at one spot across the painting`).toBeLessThanOrEqual(3);
          const lighthouse = (await page.locator('.home-hero .waterline-lighthouse').boundingBox())!;
          expect(lighthouse.x, `${width}px: the lighthouse is on the right, the tug on the left`).toBeGreaterThan(width / 2);
          expect(tug.x + tug.width, `${width}px: the tug tows from the window's bottom-left corner`).toBeLessThanOrEqual(win.x);
          const arrow = (await page.locator('.hero-scribble svg').boundingBox())!;
          const workspace = (await page.locator('.workspace').boundingBox())!;
          const tip = { x: arrow.x + arrow.width * 12 / 48, y: arrow.y + arrow.height * 43 / 48 };
          expect(tip.x, `${width}px: the callout's arrow points at My Workspace`).toBeGreaterThanOrEqual(workspace.x);
          expect(tip.x, `${width}px: the callout's arrow points at My Workspace`).toBeLessThanOrEqual(workspace.x + workspace.width);
          expect(arrow.x, `${width}px: the callout stays clear of the vision line`).toBeGreaterThan(vision.right);
          expect(Math.abs(tip.y - workspace.y), `${width}px: the arrow ends at the top of My Workspace`).toBeLessThanOrEqual(8);
          const copy = (await page.locator('.hero-copy').boundingBox())!;
          expect(tug.y, `${width}px: the tug clears the copy and video`).toBeGreaterThanOrEqual(copy.y + copy.height);
        }
        if (width <= 600) {
          await expect(page.locator('.builder-scribble')).toBeHidden();
          // The earlier Drag-to-join note is separate from the later decorative builder callout.
          await expect(page.locator('.join-scribble')).toBeVisible();
          await ctx.close();
          continue;
        }
        await expect(page.locator('.builder-scribble')).toBeVisible();
        const layout = await page.locator('.builder-pane').evaluate(pane => {
          const rect = (selector: string) => {
            const r = pane.querySelector(selector)!.getBoundingClientRect();
            return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
          };
          return { note: rect('.builder-scribble'), arrow: rect('.builder-scribble svg'), pair: rect('.builder-tables'), join: rect('.join-line'), settings: rect('.join-dialog'), options: rect('.builder-options'), canvas: rect('.builder-canvas') };
        });
        expect(layout.note.top, `${width}px: the builder note is below the table pair`).toBeGreaterThan(layout.pair.bottom + 20);
        expect(layout.note.bottom, `${width}px: the builder note clears Columns and the other options`).toBeLessThan(layout.options.top - 4);
        expect(layout.note.left, `${width}px: the localized note stays within the canvas`).toBeGreaterThanOrEqual(layout.canvas.left);
        expect(layout.note.right).toBeLessThanOrEqual(layout.canvas.right);
        const overlapsSettings = layout.note.left < layout.settings.right && layout.note.right > layout.settings.left && layout.note.top < layout.settings.bottom && layout.note.bottom > layout.settings.top;
        expect(overlapsSettings, `${width}px: the callout does not cover join settings`).toBe(false);
        const joinCenter = (layout.join.left + layout.join.right) / 2;
        expect(joinCenter, `${width}px: the arrow points toward the table relationship`).toBeGreaterThan(layout.arrow.left);
        expect(joinCenter).toBeLessThan(layout.arrow.right);
        expect(layout.arrow.top).toBeLessThan(layout.join.bottom + 12);
        await ctx.close();
      }
    });

    test('Ask section: the shared composer with its own ids, a title line with the scenario tabs, the question, then the button', async ({ page }) => {
      const check = failOnConsoleErrors(page);
      await page.goto(home);
      await expect(page.locator('#ask-title')).toHaveText(w.askTitle);
      await expect(page.locator(composer)).toHaveCount(1);
      await expect(page.locator('#app-ask-q')).toHaveCount(1);
      await expect(page.locator('[id^="io-ask"]')).toHaveCount(0);
      const tabs = (await page.locator(`${composer} [data-ask-tabs]`).boundingBox())!;
      const question = (await page.locator(`${composer} [data-ask-input]`).boundingBox())!;
      const cta = page.locator(`${composer} [data-ask-cta]`);
      const button = (await cta.boundingBox())!;
      expect(tabs.y + tabs.height).toBeLessThanOrEqual(question.y + 1);
      expect(question.y + question.height).toBeLessThanOrEqual(button.y + 1);
      await expect(page.getByRole('radio')).toHaveCount(3);
      await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(SCENARIOS(lang)[0].q);
      if (LIVE) {
        await expect(page.locator(composer)).not.toContainText(lang === 'ru' ? 'в разработке' : 'in development');
      } else {
        // the fallback is a plain link to the live demo, DataTug.app/demo/start, as a full address (founder 2026-10-23, 2026-10-24)
        await expect(cta).toHaveAttribute('href', 'https://datatug.app/demo/start');
        await expect(page.locator(composer)).toContainText(lang === 'ru' ? 'Живое демо открыто' : 'The live demo is open');
        await expect(page.locator(composer)).not.toContainText(lang === 'ru' ? 'в разработке' : 'in development');
      }
      check();
    });

    for (const s of SCENARIOS(lang)) {
      test(`Ask section hand-off, tab "${s.label}": datatug.app with the question and the language "${lang}"`, async ({ page }) => {
        test.skip(!LIVE, 'the fallback build hands nothing off');
        await page.goto(home);
        await tab(page, s.id).click();
        await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(s.q);
        expect(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click())).toBe(handoffUrl(s.id, s.q, lang));
      });
    }

    test('Ask section hand-off: an edited question goes with the edited text and the page\'s language, also without JavaScript', async ({ page, browser }) => {
      test.skip(!LIVE, 'the fallback build hands nothing off');
      await page.goto(home);
      await page.locator(`${composer} [data-ask-input]`).fill('Какие жанры лучше всего продаются в Канаде & Бразилии?');
      const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
      expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
      expect([...handoffParams(url).keys()]).toEqual(HANDOFF_PARAMS);
      expect(handoffParams(url).get(QUESTION_PARAM)).toBe('Какие жанры лучше всего продаются в Канаде & Бразилии?');
      expect(handoffParams(url).get('lang')).toBe(lang);
      if (PROJECT_LIVE) expect(url.search, 'the question is after #, not in the query').toBe('');
      expect(handoffRaw(url)).toContain(`${QUESTION_PARAM}=%D0%9A%D0%B0%D0%BA`);
      // a viewport tall enough that nothing scrolls: without JavaScript the smooth scroll that follows typing never settles for Playwright's stability check
      const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 2600 } });
      const plain = await ctx.newPage();
      await plain.goto(home);
      const form = plain.locator(`${composer} form`);
      await expect(form).toHaveAttribute('action', `${APP_URL}${HANDOFF_PATH}`);
      await plain.locator(`${composer} [data-ask-input]`).fill('How many tracks are there?');
      const viaForm = new URL(await captureHandoff(plain, () => form.locator('button[type="submit"]').click()));
      expect(viaForm.searchParams.get(QUESTION_PARAM)).toBe('How many tracks are there?');
      expect(viaForm.searchParams.get('lang')).toBe(lang);
      await ctx.close();
    });

    test('Incidentius section: what it is for, its real status and the link', async ({ page }) => {
      await page.goto(home);
      const section = page.locator('.incident-section');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(w.incident);
      await expect(section.getByRole('link', { name: /Incidentius\.com/ })).toHaveAttribute('href', 'https://incidentius.com');
      await expect(section.locator('.incident-status li')).toHaveCount(3);
      await expect(section.locator('.incident-status b.live')).toHaveCount(1);
      await expect(section.locator('picture.illo')).toHaveAttribute('aria-hidden', 'true');
    });

    test('data sources: a titled section with two lists from the catalogue and a support details link', async ({ page }) => {
      await page.goto(home);
      const section = page.locator('.sources-section');
      await expect(section.locator('h2')).toHaveText(lang === 'ru' ? 'Подключайте источники данных, которыми уже пользуетесь' : 'Connect the data sources you already use');
      await expect(section.locator('.sources-group h3')).toHaveText(lang === 'ru' ? ['Уже работает', 'Скоро появятся'] : ['Works today', 'Coming soon']);
      const implemented = databases.filter((db) => db.group === 'implemented');
      const limited = databases.filter((db) => db.group !== 'implemented');
      const localName = (name: string) => lang === 'ru' && name === 'REST APIs' ? 'REST API' : name;
      await expect(section.locator('.sources-group:not(.not-yet) .sources-list')).toHaveText(implemented.map((db) => localName(db.name)).join(', '));
      await expect(section.locator('.sources-group.not-yet .sources-list')).toHaveText(limited.map((db) => localName(db.name)).join(', '));
      await expect(section.locator('a.sources-details')).toHaveAttribute('href', '/en/supported-databases/');
      await expect(page.locator('.proof-strip > .home-wrap > div').first().locator('strong')).toHaveText(String(implemented.length));
    });

    test('the painted capability icons: six, decorative, loaded', async ({ page }) => {
      await page.goto(home);
      await scrollThrough(page);
      // The icons load lazily, as a visitor reaches them: bring them into view, as scrolling to them would (a fast scroll-through can jump past them before the browser starts the loads).
      await page.locator('#capabilities').scrollIntoViewIfNeeded();
      const icons = page.locator('#capabilities .feature-spot');
      await expect(icons).toHaveCount(6);
      await expect(page.locator('#capabilities h3')).toHaveText([...w.capabilities]);
      for (let i = 0; i < 6; i++) {
        await expect(icons.nth(i)).toHaveAttribute('aria-hidden', 'true');
        await expect.poll(() => icons.nth(i).locator('img').evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
    });

    test('platform strip: three interfaces link to the app, terminal and integrated AI agent', async ({ page }) => {
      await page.goto(home);
      const links = page.locator('.dt-platform [data-part-link]');
      await expect(links).toHaveCount(3);
      expect(await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(['https://datatug.app/home', 'https://datatug.io/apps/cli/', lang === 'ru' ? 'https://datatug.ai/ru/skills/' : 'https://datatug.ai/skills/']);
    });

    test('app navigation uses the expected destinations', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(home);
      await expect(page.locator('.brand')).toHaveAttribute('href', lang === 'en' ? '/' : home); // English: the bare root, its canonical address
      await expect(page.locator('.site-header a[href="https://datatug.app/login"]')).toHaveCount(0);
      await expect(page.locator('.header-cta')).toHaveAttribute('href', 'https://datatug.app/home');
      await expect(page.locator('.header-cta')).toContainText(lang === 'en' ? 'Open app' : w.openApp);
      const nav = await page.locator('.site-header .nav a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(nav).toEqual(['/en/features/', '/en/ways-to-use/', '/en/knowledge-graph/', '/en/pricing/', `/${lang}/etl/`, 'https://datatug.io/docs/', 'https://github.com/datatug/']);
    });

    test('header: on a phone the nav and the buttons fold into the menu, and the language switcher stays in view', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 800 });
      await page.goto(home);
      await expect(page.locator('.site-header .nav')).toBeHidden();
      await expect(page.locator('.header-actions')).toBeHidden();
      await expect(page.locator('.site-header .lang-trigger')).toBeVisible();
      await page.locator('.mobile-nav summary').click();
      const menu = await page.locator('.mobile-nav nav a').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(menu).not.toContain('https://datatug.app/login');
      expect(menu).toContain('https://datatug.app/home');
      expect(menu).toHaveLength(8);
      expect(menu).toContain(`/${lang}/etl/`);
    });

    // Open app must remain reachable at every width.

    test('header: Open app is reachable at every width, in the bar or in the menu', async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(home);
      for (const width of [320, 360, 390, 600, 768, 850, 851, 859, 860, 900, 950, 951, 1000, 1024, 1099, 1100, 1101, 1180, 1280, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        for (const [name, href] of [[lang === 'en' ? 'Open app' : w.openApp, 'https://datatug.app/home']] as const) {
          const bar = page.locator(`.header-actions a[href="${href}"]`);
          const menu = page.locator(`.mobile-nav nav a[href="${href}"]`);
          if (await bar.isVisible()) {
            await expect(bar, `${name} in the bar at ${width}px`).toContainText(name);
            continue;
          }
          const summary = page.locator('.mobile-nav summary');
          await expect(summary, `neither "${name}" in the bar nor a menu to find it in at ${width}px`).toBeVisible();
          if (!(await menu.isVisible())) await summary.click();
          await expect(menu, `${name} in the menu at ${width}px`).toBeVisible();
          await expect(menu).toContainText(name);
          await summary.click();
          await expect(menu).toBeHidden();
        }
        // and the page's own navigation is there too, as links, in one place or the other
        const nav = page.locator('.site-header .nav');
        if (!(await nav.isVisible())) await expect(page.locator('.mobile-nav summary'), `no nav and no menu at ${width}px`).toBeVisible();
      }
      await ctx.close();
    });

    // datatug.io's pages have one palette: there is no dark theme, so "dark" is the visitor's OS preference and the page
    // must be exactly as sound under it (no overflow, nothing unreadable).
    for (const scheme of ['light', 'dark'] as const) {
      for (const width of [360, 390, 768, 1280, 1440]) {
        test(`no horizontal overflow at ${width}px (${scheme})`, async ({ browser }) => {
          const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
          const page = await ctx.newPage();
          const check = failOnConsoleErrors(page);
          await page.goto(home);
          await scrollThrough(page);
          expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
          await expectNoClipping(page, `at ${width}px`);
          // nothing in the sections this page adds sticks out of the viewport either
          for (const sel of ['.site-header .container', '.home-hero .hero-copy', ...(lang === 'en' ? ['.home-solutions .home-wrap', '.home-solutions__list li:last-child'] : []), '.ask-section .home-wrap', '.incident-section .home-wrap', '.sources-section .home-wrap', '#capabilities', '.site-footer .container']) {
            const box = (await page.locator(sel).first().boundingBox())!;
            expect(box.x, `${sel} left edge`).toBeGreaterThanOrEqual(-1);
            expect(box.x + box.width, `${sel} right edge`).toBeLessThanOrEqual(width + 1);
          }
          const clipped = await page.locator(`${composer} [data-ask-input]`).evaluate((t: HTMLTextAreaElement) => t.scrollHeight - t.clientHeight);
          expect(clipped, 'the question must wrap, never be cut off').toBeLessThanOrEqual(1);
          check();
          await ctx.close();
        });
      }

      for (const width of [1280, 390]) {
        test(`axe: no serious or critical violations (${scheme}, ${width}px)`, async ({ browser }) => {
          const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
          const page = await ctx.newPage();
          await page.goto(home);
          await scrollThrough(page);
          // The product windows and the schema diagram are pictures of an interface (role="img" with a text alternative), drawn
          // with deliberately faint secondary text: they are the one thing axe is told to skip. All real text is checked.
          const results = await new AxeBuilder({ page }).exclude('[role="img"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
          const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(bad.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
          await ctx.close();
        });
      }
    }

    // the widths between the layouts: the header folds into its menu at 1100px, the headline has its own sizes, and below 380px the header, the Russian
    // footer and the Russian proof strip tighten, below 350px the Russian capability cards go to two columns. No width is allowed a pixel of sideways
    // scroll, and none may cut anything off inside <main>, 320px included.
    test('no horizontal overflow at the widths where a layout changes', async ({ browser }) => {
      // 30 full-page loads and scrolls: with the intro video section the page outgrew the default 45 s budget
      test.slow();
      for (const width of [320, 330, 340, 345, 349, 350, 359, 360, 370, 375, 378, 379, 380, 390, 600, 601, 850, 851, 880, 881, 950, 951, 1000, 1024, 1099, 1100, 1101, 1180, 1181, 1920]) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(home);
        await scrollThrough(page);
        await expectNoClipping(page, `at ${width}px`);
        await ctx.close();
      }
    });

    // The site sets Verdana first and falls back to DejaVu Sans where Verdana is missing, which is what a Linux machine (and CI) has: a few percent
    // wider on Cyrillic than the Mac's Verdana. A layout that fits one system font to the pixel fails on another, so the narrow widths are also
    // held with every font forced a little wider than either (the system's DejaVu Sans or Verdana at 104%, through size-adjust), light and dark.
    for (const scheme of ['light', 'dark'] as const) {
      test(`no horizontal overflow at the narrow widths with a wide system font forced (${scheme})`, async ({ browser }) => {
        for (const width of [320, 345, 350, 360, 375, 390]) {
          const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
          const page = await ctx.newPage();
          await page.goto(home);
          await page.addStyleTag({ content: WIDE_FONT });
          await page.evaluate(() => document.fonts.ready);
          await expectNoClipping(page, `at ${width}px with a wide font`);
          await ctx.close();
        }
      });
    }
  });
}

// The hero's two buttons wrap onto two rows when they do not fit side by side, and a label never spills out of its button: swept from 320 to 1920px
// in steps of about 40px, in English, Russian and German (the long labels), against the home page of each.
for (const [lang, path] of [['en', '/en/'], ['ru', '/ru/'], ['de', '/de/']] as const) {
  test(`hero buttons: no label is clipped by its button from 320 to 1920px (${lang})`, async ({ browser }) => {
    test.slow();
    const ctx = await browser.newContext({ viewport: { width: 320, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(path);
    for (let width = 320; width <= 1920; width += 40) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      const clipped = await page.locator('.hero-cta .home-button').evaluateAll((buttons) => buttons.map((b) => ({ text: (b.textContent ?? '').trim(), over: b.scrollWidth - b.clientWidth })).filter((b) => b.over > 0));
      expect(clipped, `${lang} at ${width}px`).toEqual([]);
    }
    await ctx.close();
  });
}

test('language switcher: English to Russian and back keeps the visitor on the home page, with real links and the language declared', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  // every alternate is a real link in the page, whether the menu is open or not
  const items = page.locator('.site-header .lang-menu a');
  await expect(items).toHaveCount(14);
  const hrefs = await items.evaluateAll((els) => els.map((e) => [e.getAttribute('hreflang'), e.getAttribute('href')]));
  expect(hrefs).toContainEqual(['en', '/']); // the English home page's address is the bare root, its canonical one
  expect(hrefs).toContainEqual(['ru', '/ru/']);
  await page.locator('.site-header .lang-trigger').click();
  await page.locator('.site-header .lang-menu a[hreflang="ru"]').click();
  await expect(page).toHaveURL(/\/ru\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('h1')).toContainText('Запрос к разным');
  await expect(page.locator('.site-header .lang-trigger')).toContainText('Русский');
  await page.locator('.site-header .lang-trigger').click();
  await page.locator('.site-header .lang-menu a[hreflang="en"]').click();
  await expect(page).toHaveURL((u) => u.pathname === '/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('Query multiple');
});

test('language switcher: by keyboard, and without JavaScript', async ({ page, browser }) => {
  await page.goto('/ru/');
  await page.locator('.site-header .lang-trigger').focus();
  await expect(page.locator('.site-header .lang-menu a[hreflang="en"]')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL((u) => u.pathname === '/');
  // a viewport tall enough that nothing scrolls: without JavaScript the page's smooth scroll never settles for Playwright's stability check
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 2600 } });
  const plain = await ctx.newPage();
  await plain.goto('/en/');
  await plain.locator('.site-header .lang-trigger').focus();
  // forced: with JavaScript off Playwright's stability check (it waits for animation frames) never settles on an element that is fading in
  await plain.locator('.site-header .lang-menu a[hreflang="ru"]').click({ force: true });
  await expect(plain).toHaveURL(/\/ru\/$/);
  await ctx.close();
});

test('language switcher: on a not-found page it leads to the other language\'s not-found page', async ({ page }) => {
  await page.goto('/ru/net-takoj-stranicy/');
  const items = page.locator('.site-header .lang-menu a');
  expect(await items.evaluateAll((els) => els.map((e) => e.getAttribute('href')))).toEqual(LOCALES.map((l) => `/${l}/404/`));
  await page.locator('.site-header .lang-trigger').click();
  await items.first().click();
  await expect(page).toHaveURL(/\/en\/404\/$/);
  await expect(page.locator('h1')).toHaveText('This page is not here.');
});

test('the pictured product windows follow the language and keep their data', async ({ page }) => {
  await page.goto('/ru/');
  const win = page.locator('.app-window');
  await expect(win).toContainText('Источники данных');
  await expect(win).toContainText('Сумма покупок');
  await expect(win).toContainText('США');
  await expect(win.locator('code')).toContainText('join Customer as c on i.CustomerId = c.Id');
  await expect(page.locator('.builder-window')).toContainText('Helena Holý');
  await expect(page.locator('.builder-window')).toContainText('Customer.Id = Invoice.CustomerId');
  await page.goto('/en/');
  await expect(page.locator('.app-window')).toContainText('USA');
  await expect(page.locator('.app-window')).toContainText('320,421.18');
});

// ---- the old links the CLI wrote into README files ----

test('old CLI links: / with a fragment that names nothing on the page goes to the app\'s start page with the same fragment', async ({ page }) => {
  for (const fragment of ['project=github.com/owner/repo/path', 'some-project-id']) {
    await page.goto(`/#${fragment}`);
    await page.waitForURL((u) => u.pathname === '/home');
    expect(new URL(page.url()).hash).toBe(`#${fragment}`);
  }
});

test('old CLI links: a fragment that names a section of the page scrolls to it and does not forward', async ({ page }) => {
  await page.goto('/#explore');
  await page.waitForTimeout(500);
  expect(new URL(page.url()).pathname).toBe('/');
  expect(new URL(page.url()).hash).toBe('#explore');
  await expect(page.locator('#explore h2')).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(300);
});

test('old CLI links: /en/#x and /ru/#x are the landing\'s own addresses and never forward; neither does / with no fragment', async ({ page }) => {
  for (const url of ['/en/#project=github.com/owner/repo/path', '/ru/#some-project-id', '/en/#nothing-here', '/']) {
    await page.goto(url);
    await page.waitForTimeout(400);
    expect(new URL(page.url()).pathname, url).toBe(url.split('#')[0]);
    await expect(page.locator('h1')).toBeVisible();
  }
});

// Every language's home page, not only English and Russian (founder's coordinator, 2026-11-05): the longer words of the other twelve hit the header
// (the tagline beside the switcher on a phone; the nav, the switcher and "Open app" just above the 1100px fold) and the footer's columns (a long
// link with its EnOnly mark). Live /de/ scrolled sideways by 146px at 390px and by 8px at 881px before this check covered it.
// The sorting gate (founder 2026-11-06: "the sorting gate we should funnel users through"): "What do you need to do?" directly after the hero on the
// English home, five large cards to the solution landings, each with its picture, its job as the headline, one line of pain and "Start here"; the hero's
// "Find your starting point" jumps to it. Not on the other languages' homes (the landings are English).
test.describe('home page, en: the "What do you need to do?" gate', () => {
  for (const path of ['/', '/en/']) {
    test(`${path}: right after the hero, five cards with a loaded picture and alt text, each a link to its solution page`, async ({ page, request }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(path);
      const gate = page.locator(`section#${HOME_ENTRY.id}`);
      await expect(gate).toHaveCount(1);
      expect(await page.locator('.home-hero').evaluate((hero) => hero.nextElementSibling?.id), 'the section after the hero').toBe(HOME_ENTRY.id);
      await expect(gate.locator('h2')).toHaveText(HOME_ENTRY.title);
      const cards = gate.locator('.home-solutions__list a');
      await expect(cards).toHaveCount(SOLUTIONS.length);
      await gate.scrollIntoViewIfNeeded();
      for (const [i, s] of SOLUTIONS.entries()) {
        const card = cards.nth(i);
        await expect(card).toHaveAttribute('href', solutionHref(s.slug));
        await expect(card).toHaveAttribute('data-funnel', 'solutions-gate');
        await expect(card).toHaveAttribute('data-solution', s.slug);
        await expect(card.locator('.home-solutions__job')).toHaveText(s.job);
        await expect(card.locator('.home-solutions__pitch')).toHaveText(s.pitch);
        await expect(card.locator('.home-solutions__start')).toContainText(HOME_ENTRY.start);
        const img = card.locator('img');
        await expect(img).toHaveAttribute('alt', s.alt);
        expect(s.alt.length).toBeGreaterThan(20);
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), s.slug).toBeGreaterThan(0);
        expect((await request.get(solutionHref(s.slug))).status(), s.slug).toBe(200);
      }
    });
  }

  test('the hero\'s "Find your starting point" jumps to the gate; the primary action stays the demo', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    const jump = page.locator('.home-hero a.hero-jump');
    await expect(jump).toHaveCount(1);
    await expect(jump).toHaveAttribute('href', `#${HOME_ENTRY.id}`);
    await expect(jump).toContainText(HOME_ENTRY.jump);
    await expect(page.locator('.home-hero .home-button.primary')).toHaveText(new RegExp(WORDS.en.tryDemo));
    await jump.click();
    await expect(page).toHaveURL(new RegExp(`#${HOME_ENTRY.id}$`));
    await expect(page.locator(`#${HOME_ENTRY.id} h2`)).toBeInViewport();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'no smooth scroll under reduced motion').toBe('auto');
  });

  test('five across at 1440px, 3 + 2 at 1024px, one column on a phone with all five within three screens', async ({ page }) => {
    const tops = async () => page.locator('.home-solutions__list li').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
    await page.goto('/en/');
    await page.setViewportSize({ width: 1440, height: 900 });
    expect(new Set(await tops()).size, 'one row').toBe(1);
    await page.setViewportSize({ width: 1024, height: 900 });
    const t = await tops();
    expect(new Set(t).size, 'two rows').toBe(2);
    expect(t.filter((v) => v === t[0]).length, 'three in the first row').toBe(3);
    await page.setViewportSize({ width: 375, height: 812 });
    expect(new Set(await tops()).size, 'one column').toBe(5);
    const span = await page.locator('.home-solutions__list').evaluate((el) => el.getBoundingClientRect().height);
    expect(span, 'the five cards fit in about three phone screens').toBeLessThan(812 * 3);
  });

  test('"For your role": eight role links in one compact row right after the gate, each to its persona page', async ({ page, request }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    expect(await page.locator(`#${HOME_ENTRY.id}`).evaluate((gate) => gate.nextElementSibling?.className)).toBe('home-roles');
    const links = page.locator('.home-roles li a');
    await expect(links).toHaveCount(PERSONAS.length);
    for (const [i, p] of PERSONAS.entries()) {
      await expect(links.nth(i)).toHaveAttribute('href', personaHref(p.slug));
      expect((await request.get(personaHref(p.slug))).status()).toBe(200);
    }
    // compact: one row at 1440, and far less tall than the gate
    const tops = await links.evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().top))).size);
    expect(tops, 'one row').toBe(1);
    await expect(page.locator('.home-roles__all')).toHaveAttribute('href', '/en/for/');
    const row = (await page.locator('.home-roles').boundingBox())!;
    const gate = (await page.locator(`#${HOME_ENTRY.id}`).boundingBox())!;
    expect(row.height).toBeLessThan(gate.height / 5);
  });

  test('every other language: no gate, no jump link', async ({ page }) => {
    for (const l of LOCALES.filter((l) => l !== 'en')) {
      await page.goto(`/${l}/`);
      await expect(page.locator('.home-solutions'), l).toHaveCount(0);
      await expect(page.locator('.hero-jump'), l).toHaveCount(0);
      await expect(page.locator('.home-roles'), l).toHaveCount(0);
    }
  });
});

test.describe('every language: no horizontal overflow on the home page', () => {
  for (const locale of LOCALES) {
    test(`/${locale === 'en' ? '' : locale + '/'} at the widths where the header or the footer changes`, async ({ browser }) => {
      // one page per language, resized: lazy images are loaded once by the first scroll, and they never change the page's width
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(locale === 'en' ? '/' : `/${locale}/`);
      await scrollThrough(page);
      for (const width of [320, 360, 390, 768, 881, 1101, 1180, 1260, 1320, 1321, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expectNoClipping(page, `/${locale}/ at ${width}px`);
        // what the header and the footer hold, not their containers (a container is as wide as its parent, whatever sticks out of it)
        for (const sel of ['.site-header .header-tools', '.site-header .brand', '.site-footer .footer-grid > *']) {
          for (const box of await page.locator(sel).evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => r.right))) {
            expect(box, `/${locale}/ at ${width}px: ${sel} right edge`).toBeLessThanOrEqual(width + 1);
          }
        }
      }
      await ctx.close();
    });
  }
});
