import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { GRAPH_EDGES, NARRATIVE, SOLUTIONS, OVERVIEW, OVERVIEW_ART, SOLUTION_CTA, solutionHref, tallies } from '../../src/content/solutions';
import { INDEXABLE, WIDE_FONT, expectNoClipping, failOnConsoleErrors, scrollThrough } from './helpers';
import { graphConflicts } from './graph-geometry.mjs';

// The five solution landings and their overview (/en/solutions/), English only.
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

// The Solution Graph (SolutionGraph.astro): five watercolor medallions that are links, six wake lines, a scroll-in sequence that is skipped under
// reduced motion and without JS, hover / focus highlighting, and a stacked version on phones.
const EDGE_KEYS = GRAPH_EDGES.map((e) => `${e.from}>${e.to}`);
const edgesOf = (slug: string) => EDGE_KEYS.filter((k) => k.split('>').includes(slug));
const restingState = async (page: import('@playwright/test').Page) => {
  await expect(page.locator('.sg')).not.toHaveClass(/is-armed/);
  for (const node of await page.locator('.sg-node').all()) await expect(node).toHaveCSS('opacity', '1');
  for (const line of await page.locator('.sg-edge__line').all()) expect(await line.evaluate((el) => getComputedStyle(el).strokeDashoffset)).toMatch(/^0(px)?$/);
};

test('the overview: the Solution Graph draws six wakes between five medallions that link to their pages; on phones it stacks; the edges are also listed in words', async ({ page, request }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/solutions/');
  const graph = page.locator('svg.solution-graph__svg');
  await expect(graph).toBeVisible();
  await expect(graph).toHaveAttribute('aria-hidden', 'true');
  await expect(graph.locator('.sg-edge')).toHaveCount(GRAPH_EDGES.length);
  await expect(graph.locator('a, [tabindex]')).toHaveCount(0);
  const nodes = page.locator('.sg-node a');
  await expect(nodes).toHaveCount(SOLUTIONS.length);
  for (const [i, s] of SOLUTIONS.entries()) {
    await expect(nodes.nth(i)).toHaveAttribute('href', solutionHref(s.slug));
    await expect(nodes.nth(i)).toContainText(s.parts);
    expect((await request.get(solutionHref(s.slug))).status()).toBe(200);
  }
  await page.locator('.sg').scrollIntoViewIfNeeded();
  await expect(page.locator('.sg-node img'), 'plain discs, no pictures').toHaveCount(0);
  await expect(page.locator('.sg-node__disc svg')).toHaveCount(SOLUTIONS.length);
  // Safe Data Access sits in the middle and is the larger medallion
  const disc = async (slug: string) => (await page.locator(`.sg-node[data-slug="${slug}"] .sg-node__disc`).boundingBox())!;
  const core = await disc('safe-data-access');
  expect(core.width).toBeGreaterThan((await disc('data-monitoring')).width * 1.15);
  const box = (await page.locator('.sg').boundingBox())!;
  expect(Math.abs(core.x + core.width / 2 - (box.x + box.width / 2))).toBeLessThan(4);
  await expect(page.locator('.solution-graph__edges li')).toHaveCount(6);
  await expect(page.locator('.solutions-story__label')).toHaveText(/Illustrative vision · not a live demo/);
  await expect(page.locator('.solutions-story__steps li')).toHaveCount(6);
  await page.setViewportSize({ width: 390, height: 900 });
  await expect(graph).toBeHidden();
  // one column of medallions (polled: a scale transition from the wide layout may still be settling)
  await expect.poll(() => page.locator('.sg-node__disc').evaluateAll((els) => { const c = els.map((e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }); return Math.max(...c) - Math.min(...c); }), 'one column of medallions').toBeLessThanOrEqual(2);
  for (const node of await page.locator('.sg-node').all()) await expect(node, 'visible on a phone even if the sequence was armed on a wide screen').toHaveCSS('opacity', '1');
  await expect(page.locator('.sg-node__links').first()).toBeVisible();
  // the text alternative is folded into a <details>, in the DOM either way
  await expect(page.locator('details.solution-graph__text summary')).toHaveText('Read the connections as text');
  await expect(page.locator('details.solution-graph__text .solution-graph__edges li')).toHaveCount(GRAPH_EDGES.length);
  await page.locator('details.solution-graph__text summary').click();
  await expect(page.locator('.solution-graph__edges li').first()).toBeVisible();
});

for (const how of ['hover', 'focus'] as const) {
  test(`the Solution Graph: ${how} on a node highlights its edges and dims the others`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/solutions/');
    for (const s of SOLUTIONS) {
      const link = page.locator(`.sg-node[data-slug="${s.slug}"] a`);
      if (how === 'hover') await link.hover(); else { await page.keyboard.press('Shift'); await link.focus(); }
      for (const key of EDGE_KEYS) {
        const edge = page.locator(`.sg-edge[data-edge="${key}"]`);
        if (edgesOf(s.slug).includes(key)) await expect(edge, `${s.slug}: ${key} highlighted`).toHaveCSS('opacity', '1');
        else await expect.poll(() => edge.evaluate((el) => Number(getComputedStyle(el).opacity)), `${s.slug}: ${key} dimmed`).toBeLessThan(0.5);
      }
      if (how === 'focus') await expect(link.locator('.sg-node__disc')).toHaveCSS('box-shadow', /rgb\(8, 101, 233\)/);
    }
  });
}

// "All clean and non conflicting" (founder 2026-11-06, after "reader's access" ran behind the "Data Exploration" label): from the widest layout
// down to the narrowest one that draws the graph (720px), no wake, arrowhead or edge label touches a node label or a medallion, the centre's
// included, and no edge label overlaps another or has a wake through it. Wakes are sampled along their paths (getPointAtLength).
test('the Solution Graph: no wake, arrowhead or edge label touches a node label or medallion, and edge labels stay apart, from 1440 to 720px', async ({ browser }) => {
  for (const width of [1440, 1280, 1100, 960, 800, 720]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/en/solutions/');
    await page.locator('.sg').scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(graphConflicts), `${width}px`).toEqual([]);
    await ctx.close();
  }
});

test('the Solution Graph: with reduced motion nothing animates and the final state shows at once; without JS too', async ({ browser }) => {
  for (const opts of [{ reducedMotion: 'reduce' as const }, { javaScriptEnabled: false }]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
    const page = await ctx.newPage();
    await page.goto('/en/solutions/');
    await page.locator('.sg').scrollIntoViewIfNeeded();
    await restingState(page);
    await expect(page.locator('.sg-tug.is-running')).toHaveCount(0);
    if (opts.reducedMotion) expect(await page.locator('.sg').evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    await ctx.close();
  }
});

test('the Solution Graph: with motion it plays once on scroll-in (nodes, wakes, a tug) and ends at rest within about 3.5 s', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/solutions/');
  await expect(page.locator('.sg')).toHaveClass(/is-armed/);
  await page.locator('.sg').scrollIntoViewIfNeeded();
  await expect(page.locator('.sg')).toHaveClass(/is-playing/);
  await expect(page.locator('.sg-tug.is-running')).toHaveCount(1, { timeout: 2500 });
  await expect(page.locator('.sg')).not.toHaveClass(/is-armed/, { timeout: 4000 });
  await restingState(page);
});

// The narrative (founder 2026-11-06: "It's not obvious why image changes ... connect item and illustration"): one active step at a time, nearest
// a reading line at 40% of the viewport, marked aria-current; the picture panel sits at the active step's top, never above it; clicking or
// focusing a step activates it; reduced motion swaps without transitions; no JS dims nothing; phones attach a picture to the first and last steps.
const toReadingLine = (page: import('@playwright/test').Page, i: number) => page.locator(`[data-step="${i}"]`).evaluate((li) => { const r = li.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight * 0.4, behavior: 'instant' }); });
const panelVsStep = (page: import('@playwright/test').Page, i: number) => page.evaluate((i) => { const p = document.querySelector('.solutions-story__panel')!.getBoundingClientRect(); const s = document.querySelector(`[data-step="${i}"]`)!.getBoundingClientRect(); return Math.round(p.top - s.top); }, i);

test('the narrative: scrolling makes each step current, with its picture beside it and never above it; clicking a step activates it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/solutions/');
  await expect(page.locator('.solutions-story__steps h3').first()).toHaveText(NARRATIVE[0].title);
  await expect(page.locator('.solutions-story__art')).toHaveAttribute('aria-hidden', 'true');
  const pics = page.locator('.solutions-story__art img');
  await expect(pics).toHaveCount(NARRATIVE.length);
  for (const [i, step] of NARRATIVE.entries()) {
    await toReadingLine(page, i);
    await expect(page.locator(`[data-step="${i}"]`)).toHaveAttribute('aria-current', 'step');
    await expect(page.locator('[aria-current="step"]')).toHaveCount(1);
    await expect(pics.nth(i)).toHaveClass(/is-active/);
    await expect(page.locator('.solutions-story__caption .is-active')).toHaveText(`${i + 1} · ${step.title}`);
    await expect.poll(() => panelVsStep(page, i), `step ${i + 1}: the picture's top is at the step's top, never above it`).toBeGreaterThanOrEqual(-4);
    await expect.poll(() => panelVsStep(page, i)).toBeLessThanOrEqual(4);
    await expect.poll(() => pics.nth(i).evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    // the picture is on the left; the connector runs from the frame's right edge to the active step's number badge
    const geo = await page.evaluate((i) => {
      const r = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
      return { frame: r('.solutions-story__frame'), line: r('.solutions-story__pointer'), badge: r(`[data-step="${i}"] .solutions-story__n`), step: r(`[data-step="${i}"]`) };
    }, i);
    expect(geo.frame.right, 'the picture is left of the steps').toBeLessThan(geo.step.left);
    expect(Math.abs(geo.line.left - geo.frame.right), 'the connector starts at the frame').toBeLessThanOrEqual(4);
    expect(geo.line.right, 'the connector reaches the badge').toBeGreaterThanOrEqual(geo.badge.left - 2);
    expect(geo.line.right).toBeLessThanOrEqual(geo.badge.right + 2);
    const mid = geo.line.top + geo.line.height / 2;
    expect(mid, 'level with the badge').toBeGreaterThan(geo.badge.top);
    expect(mid).toBeLessThan(geo.badge.bottom);
  }
  // click: step 4 becomes current and comes to the reading line; the steps are focusable
  await toReadingLine(page, 0);
  await expect(page.locator('[data-step="0"]')).toHaveAttribute('aria-current', 'step');
  await page.locator('[data-step="3"] h3').click();
  await expect(page.locator('[data-step="3"]')).toHaveAttribute('aria-current', 'step');
  await expect(pics.nth(3)).toHaveClass(/is-active/);
  await expect(page.locator('[data-step="3"]')).toHaveAttribute('tabindex', '0');
  await page.locator('[data-step="1"]').focus();
  await expect(page.locator('[data-step="1"]')).toHaveAttribute('aria-current', 'step');
});

test('the narrative: hovering a step selects it and shows its picture within 500ms, without scrolling; it stays selected when the pointer leaves', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/solutions/');
  await toReadingLine(page, 3);
  await expect(page.locator('[data-step="3"]')).toHaveAttribute('aria-current', 'step');
  const y = await page.evaluate(() => scrollY);
  const start = Date.now();
  await page.locator('[data-step="4"] h3').hover();
  await expect(page.locator('[data-step="4"]')).toHaveAttribute('aria-current', 'step', { timeout: 500 });
  await expect(page.locator('.solutions-story__art img').nth(4)).toHaveClass(/is-active/, { timeout: 500 });
  expect(Date.now() - start).toBeLessThan(900);
  await expect.poll(() => panelVsStep(page, 4)).toBeGreaterThanOrEqual(-4);
  expect(await page.evaluate(() => scrollY), 'hover does not scroll').toBe(y);
  await page.mouse.move(5, 5);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-step="4"]'), 'still selected after the pointer leaves').toHaveAttribute('aria-current', 'step');
});

test('the narrative: with reduced motion the swap has no transition; without JS nothing is dimmed and the first picture shows; phones attach pictures to steps', async ({ browser }) => {
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/en/solutions/');
    await toReadingLine(page, 2);
    await expect(page.locator('[data-step="2"]')).toHaveAttribute('aria-current', 'step');
    for (const sel of ['.solutions-story__frame img', '.solutions-story__panel', '.solutions-story__steps li']) {
      expect(await page.locator(sel).first().evaluate((el) => getComputedStyle(el).transitionDuration), sel).toMatch(/^0s(, 0s)*$/);
    }
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/en/solutions/');
    await expect(page.locator('[aria-current="step"]')).toHaveCount(0);
    await expect(page.locator('.solutions-story__art img.is-active')).toHaveAttribute('data-step-art', '0');
    const colours = await page.locator('.solutions-story__steps li h3').evaluateAll((els) => [...new Set(els.map((e) => getComputedStyle(e).color))]);
    expect(colours.length, 'every step reads the same').toBe(1);
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    await page.goto('/en/solutions/');
    await expect(page.locator('.solutions-story__art')).toBeHidden();
    const inline = page.locator('.solutions-story__inline');
    await expect(inline).toHaveCount(2);
    for (const i of [0, NARRATIVE.length - 1]) {
      const img = page.locator(`[data-step="${i}"] .solutions-story__inline`);
      await expect(img).toBeVisible();
      // directly under the step's title
      expect(await img.evaluate((el) => el.previousElementSibling?.tagName)).toBe('H3');
      await expect(img).toHaveCSS('border-top-style', 'solid');
    }
    await ctx.close();
  }
});

test('"Where it meets the other solutions": each card is one link to its target, with the target\'s own picture, loaded', async ({ page }) => {
  for (const s of SOLUTIONS) {
    await page.goto(solutionHref(s.slug));
    const cards = page.locator('.solution-meets__list a');
    await expect(cards).toHaveCount(s.intersections.length);
    for (const [i, link] of s.intersections.entries()) {
      const card = cards.nth(i);
      await expect(card).toHaveAttribute('href', solutionHref(link.slug));
      const img = card.locator('img');
      await expect(img).toHaveAttribute('src', `/static/illustrations/solution-${link.slug}-480.webp`);
      await expect(img).toHaveAttribute('alt', '');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), `${s.slug} → ${link.slug}`).toBeGreaterThan(0);
    }
  }
});

// The before/after card stack (BeforeAfter.astro; founder 2026-11-06: "overlapping cards ... When you click background card they swap"):
// tallies counted from the steps' metadata; the back card is the control; reduced motion swaps instantly; without JS both cards show.
const frontOf = (page: import('@playwright/test').Page) => page.locator('.ba__stage').first().getAttribute('data-front');
const running = (page: import('@playwright/test').Page) => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);

test('before/after: the tallies match the steps; clicking the back card brings it forward and the old front turns grey, with no layout shift', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const s of SOLUTIONS) {
    await page.goto(solutionHref(s.slug));
    for (const [side, steps] of [['before', s.before], ['after', s.after]] as const) {
      const shown = await page.locator(`.ba [data-side="${side}"] [data-tally]`).allTextContents();
      expect(shown, `${s.slug} ${side}`).toEqual(tallies(steps).items.map((i) => i.text));
      await expect(page.locator(`.ba [data-side="${side}"] .ba__steps > li`)).toHaveCount(steps.length);
    }
  }
  await page.goto(solutionHref('incident-investigation'));
  await expect(page.locator('.ba')).toHaveClass(/is-stack/);
  expect(await frontOf(page)).toBe('before');
  const after = page.locator('.ba__after');
  const before = page.locator('.ba__before');
  await expect(after).toHaveAttribute('role', 'button');
  await expect(page.getByRole('button', { name: /^With DataTug .*Click to see/ })).toHaveCount(1);
  // 60 / 40 (founder: "card uses like 60% and bg card uses the rest 40% of content width"): the front card is 60% of the width, the visible
  // part of the back card the other 40%, and that part holds the back card's title
  const geometry = () => page.evaluate(() => {
    const st = document.querySelector('.ba__stage')!;
    const cs = getComputedStyle(st);
    const r = st.getBoundingClientRect();
    const left = r.left + parseFloat(cs.paddingLeft), width = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const front = st.querySelector(`[data-side="${(st as HTMLElement).dataset.front}"]`)!.getBoundingClientRect();
    const backEl = st.querySelector(`[data-side]:not([data-side="${(st as HTMLElement).dataset.front}"])`)!;
    const back = backEl.getBoundingClientRect();
    const title = backEl.querySelector('.ba__peek-title')!.getBoundingClientRect();
    return { front: (front.right - left) / width, frontLeft: front.left - left, visible: (back.right - front.right) / width, backRight: back.right - (left + width), titleInView: title.left >= front.right - 1 && title.width > 0 };
  });
  for (const g of [await geometry()]) {
    expect(Math.abs(g.front - 0.6), 'the front card is 60%').toBeLessThanOrEqual(0.03);
    expect(Math.abs(g.frontLeft)).toBeLessThanOrEqual(2);
    expect(Math.abs(g.visible - 0.4), 'the back card shows 40%').toBeLessThanOrEqual(0.03);
    expect(Math.abs(g.backRight), 'the back card meets the right edge').toBeLessThanOrEqual(2);
    expect(g.titleInView, 'the back card\'s title is in its visible part').toBe(true);
  }
  await expect(after.locator('.ba__inner')).toHaveAttribute('aria-hidden', 'true');
  const stage = page.locator('.ba__stage');
  await stage.scrollIntoViewIfNeeded();
  // the stage is as tall as the front card: no dead space (design review)
  const fit = async () => Math.abs((await stage.boundingBox())!.height - (await page.locator(`.ba__${await frontOf(page)}`).boundingBox())!.height);
  expect(await fit(), 'the stage is the front card\'s height').toBeLessThanOrEqual(2);
  // click the back card where it peeks out: its "Show …" strip (in the middle of the screen, clear of the floating feedback button)
  await after.locator('.ba__peek').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const peek = (await after.locator('.ba__peek').boundingBox())!;
  await page.mouse.click(peek.x + peek.width / 2, peek.y + peek.height / 2);
  expect(await frontOf(page)).toBe('after');
  await expect.poll(() => running(page)).toBe(0);
  expect(await fit(), 'after the swap, the stage is the new front card\'s height').toBeLessThanOrEqual(2);
  await page.mouse.move(5, 5);
  await expect(before).toHaveAttribute('role', 'button');
  await expect(before).toHaveCSS('background-color', 'rgb(238, 241, 245)');
  // the back card's visible 40% carries its title, its tally and its first steps
  await expect(before.locator('.ba__peek-steps span')).toHaveCount(3);
  await expect(before.locator('.ba__peek-steps span').first()).toBeVisible();
  expect(Number(await after.evaluate((el) => getComputedStyle(el).zIndex))).toBeGreaterThan(Number(await before.evaluate((el) => getComputedStyle(el).zIndex)));
  await expect(page.locator('[data-ba-status]')).toHaveText('Showing: With DataTug');
  await expect(after.locator('.ba__inner')).not.toHaveAttribute('aria-hidden', 'true');
  await expect(after).not.toHaveAttribute('role', 'button');
  // swapped: the same 60 / 40, now with "Today" behind
  const g2 = await geometry();
  expect(Math.abs(g2.front - 0.6)).toBeLessThanOrEqual(0.03);
  expect(Math.abs(g2.visible - 0.4)).toBeLessThanOrEqual(0.03);
  expect(g2.titleInView).toBe(true);
});

test('before/after: the back card swaps by keyboard (Enter and Space); with reduced motion instantly, with no animations', async ({ browser }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion });
    const page = await ctx.newPage();
    await page.goto(solutionHref('safe-data-access'));
    await page.locator('.ba__after').focus();
    await page.keyboard.press('Enter');
    expect(await frontOf(page)).toBe('after');
    if (reducedMotion === 'reduce') expect(await page.evaluate(() => document.getAnimations().length), 'no animations under reduced motion').toBe(0);
    await expect.poll(() => running(page)).toBe(0);
    // focus stays on the control, which is now the other card
    await expect(page.locator('.ba__before')).toBeFocused();
    await page.keyboard.press(' ');
    expect(await frontOf(page)).toBe('before');
    await ctx.close();
  }
});

test('before/after: without JS, and on any screen narrower than 900px, there is no stack: both cards show in full, Today first', async ({ browser }) => {
  for (const [viewport, javaScriptEnabled] of [[{ width: 1440, height: 900 }, false], [{ width: 375, height: 812 }, false], [{ width: 375, height: 812 }, true], [{ width: 768, height: 900 }, true]] as const) {
    const ctx = await browser.newContext({ viewport, javaScriptEnabled });
    const page = await ctx.newPage();
    await page.goto(solutionHref('safe-data-access'));
    await expect(page.locator('.ba')).not.toHaveClass(/is-stack/);
    await expect(page.locator('.ba__side[role="button"]')).toHaveCount(0);
    await expect(page.locator('.ba__peek').first()).toBeHidden();
    const [b, a] = [(await page.locator('.ba__before').boundingBox())!, (await page.locator('.ba__after').boundingBox())!];
    if (viewport.width > 960) expect(a.x, 'side by side').toBeGreaterThan(b.x + b.width - 1); else expect(a.y, 'stacked, Today first').toBeGreaterThan(b.y + b.height - 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await ctx.close();
  }
});

test('"The problem" has its own picture, not the hero\'s: loaded, with alt text, left of the copy at 1440 and above it on a phone', async ({ page }) => {
  for (const s of SOLUTIONS) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(solutionHref(s.slug));
    const img = page.locator('.solution-pain__art img');
    await expect(img).toHaveAttribute('alt', s.problemAlt);
    const src = await img.getAttribute('src');
    expect(src).toBe(`/static/illustrations/problem-${s.slug}-960.webp`);
    expect(src, 'not the hero picture').not.toBe(await page.locator('.solution-hero__art img').getAttribute('src'));
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    const pic = (await img.boundingBox())!;
    const copy = (await page.locator('.solution-pain__copy').boundingBox())!;
    expect(pic.x + pic.width, 'the picture is left of the copy').toBeLessThanOrEqual(copy.x + 1);
    await page.setViewportSize({ width: 375, height: 812 });
    const [pic2, copy2] = [(await img.boundingBox())!, (await page.locator('.solution-pain__copy').boundingBox())!];
    expect(pic2.y + pic2.height, 'above the copy on a phone').toBeLessThanOrEqual(copy2.y + 1);
  }
});

test('a solution page shows each step\'s status and links to its neighbours', async ({ page }) => {
  await page.goto(solutionHref('safe-data-access'));
  await expect(page.locator('.ba__after .dt-status')).toHaveCount(5);
  // masking, approvals and the audit trail are planned (the registry), and say so
  for (const name of ['Meaning-driven masking on the server', 'Approve an investigation step', 'Audit trail merged with provenance']) {
    await expect(page.locator('.solution-needs', { hasText: name }).locator('.dt-status')).toHaveAttribute('data-status', 'planned');
  }
  await expect(page.locator('.solution-meets__list a')).toHaveCount(3);
});

// The watercolors (image-prompts.md, "Solutions"): every page has its hero picture and the overview's five cards theirs, each with alt text that
// says what it shows, and each loads. (The home page's gate is tested in home.spec.ts.)
const loaded = (img: import('@playwright/test').Locator) => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth);

test('pictures: the overview has its hero and a picture on each of the five cards, with alt text, loaded', async ({ page }) => {
  await page.goto('/en/solutions/');
  const hero = page.locator('.solutions-overview__art img');
  await expect(hero).toHaveAttribute('alt', OVERVIEW_ART.alt);
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
  await expect.poll(() => loaded(hero)).toBeGreaterThan(0);
  const cards = page.locator('.solutions-card');
  await expect(cards).toHaveCount(SOLUTIONS.length);
  for (const [i, s] of SOLUTIONS.entries()) {
    const img = cards.nth(i).locator('img.solutions-card__art');
    await expect(img).toHaveAttribute('alt', s.alt);
    await expect(img).toHaveAttribute('loading', 'lazy');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => loaded(img), s.slug).toBeGreaterThan(0);
  }
});

for (const s of SOLUTIONS) {
  test(`pictures: ${solutionHref(s.slug)} has its hero picture with alt text, loaded, beside the h1 on wide screens and after the actions on phones; one signature section`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(solutionHref(s.slug));
    const img = page.locator('.solution-hero__art img');
    await expect(img).toHaveCount(1);
    await expect(img).toHaveAttribute('alt', s.alt);
    expect(s.alt.length).toBeGreaterThan(20);
    await expect.poll(() => loaded(img)).toBeGreaterThan(0);
    const h1 = (await page.locator('h1').boundingBox())!;
    const pic = (await img.boundingBox())!;
    expect(pic.x, 'beside the h1').toBeGreaterThan(h1.x + h1.width - 1);
    await page.setViewportSize({ width: 375, height: 812 });
    const actions = (await page.locator('.solution-hero .features-hero__actions').boundingBox())!;
    const pic2 = (await img.boundingBox())!;
    // design review: on a phone the lede and the actions come first, above the fold, then the picture
    expect(pic2.y, 'after the lede and the actions').toBeGreaterThan(actions.y + actions.height - 1);
    expect(actions.y + actions.height, 'the actions are above the fold').toBeLessThanOrEqual(812);
    // one bold audience line above the h1, no "Solution n of 5" eyebrow
    await expect(page.locator('.solution-hero .solution-audience')).toHaveText(/^For /);
    await expect(page.locator('.solution-hero .eyebrow')).toHaveCount(0);
    // the page's one signature section, in place of the small flow
    await expect(page.locator('.sig')).toHaveCount(1);
    await expect(page.locator('.sig')).toContainText(/illustrat/i);
  });
}
