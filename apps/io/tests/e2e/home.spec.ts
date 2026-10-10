import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { APP_URL, HANDOFF_PARAMS, HANDOFF_PATH, LIVE, PROJECT_LIVE, QUESTION_PARAM, SCENARIOS, START_CHAT_PATH, captureHandoff, failOnConsoleErrors, handoffParams, handoffRaw, handoffUrl, overflowX, scrollThrough } from './helpers';

const composer = '#ask [data-ask]';
/** The scenario tab (a radio presented as a tab). */
const tab = (page: Page, id: string) => page.locator(`${composer} input[data-scenario="${id}"]`);

// "Sign in" (/login) and "Get started" (/home) lead to different pages, so at no width may the header lose either of them: they are in the
// bar when it has room and in the menu when it does not (the landing's rule, apps/app/tests/e2e/home.spec.ts), and a keyboard reaches them.
test('header: "Sign in" and "Get started" are reachable at every width, in the bar or in the menu, by keyboard, with no sideways scroll', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const width of [320, 360, 390, 600, 768, 850, 851, 859, 860, 900, 1000, 1024, 1099, 1100, 1101, 1180, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await overflowX(page), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    for (const [name, href] of [['Sign in', `${APP_URL}/login`], ['Get started', `${APP_URL}/home`]] as const) {
      const bar = page.locator(`.header-actions a[href="${href}"]`);
      const menu = page.locator(`.mobile-nav nav a[href="${href}"]`);
      let link = bar;
      if (await bar.isVisible()) {
        await expect(bar, `${name} in the bar at ${width}px`).toContainText(name);
      } else {
        const summary = page.locator('.mobile-nav summary');
        await expect(summary, `neither "${name}" in the bar nor a menu to find it in at ${width}px`).toBeVisible();
        await summary.focus();
        await page.keyboard.press('Enter'); // opens the <details>
        await expect(menu, `${name} in the menu at ${width}px`).toBeVisible();
        await expect(menu).toContainText(name);
        expect(await overflowX(page), `sideways scroll with the menu open at ${width}px`).toBeLessThanOrEqual(0);
        link = menu;
      }
      // Tab from the brand until the link has focus: it is in the tab order, not hidden from the keyboard
      await page.locator('.site-header .brand').focus();
      let reached = false;
      for (let i = 0; i < 20 && !reached; i++) {
        await page.keyboard.press('Tab');
        reached = await link.evaluate((el) => el === document.activeElement);
      }
      expect(reached, `${name} cannot be reached by keyboard at ${width}px`).toBe(true);
      if (link === menu) await page.locator('.mobile-nav summary').click();
    }
    // the page's own navigation is in the bar or in the menu
    if (!(await page.locator('.site-header .nav').isVisible())) await expect(page.locator('.mobile-nav summary'), `no nav and no menu at ${width}px`).toBeVisible();
  }
  await ctx.close();
});

test('hero: the headline, the product window, the tug that tows it and the lighthouse', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  // the headline is kept as on the live site; only "from any source" in the intro became "across your sources"
  await expect(page.locator('h1')).toHaveText(/Any data\.\s*Your questions\.\s*Real answers\./);
  await expect(page.locator('.hero-intro')).toContainText('explore, connect and analyse data across your sources');
  await expect(page.locator('.hero-intro')).not.toContainText('from any source');
  await expect(page.locator('.benefits li')).toHaveText(['Connect to anything', 'Join data in seconds', 'Visualise and explore', 'AI-powered insights', 'Open and extensible', 'Cloud or self-host']);
  await expect(page.getByRole('link', { name: /Try DataTug free/ })).toHaveAttribute('href', `${APP_URL}/home`);
  await expect(page.locator('.hero-fine')).toContainText('No credit card required');
  // the painted pieces are decorative (alt="", hidden from assistive technology) and actually load
  await scrollThrough(page);
  for (const sel of ['.tow-tug', '.waterline', '.waterline-lighthouse']) {
    const art = page.locator(`.home-hero ${sel}`);
    await expect(art, sel).toHaveAttribute('aria-hidden', 'true');
    await expect(art.locator('img'), sel).toHaveAttribute('alt', '');
    await expect.poll(() => art.locator('img').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), sel).toBe(true);
  }
  await expect(page.locator('.app-window')).toHaveAttribute('role', 'img');
  await expect(page.locator('.tow-line')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.hero-visual .illustration-note')).toHaveText('Product illustration');
  check();
});

test('hero: the tug sits under the window and the lighthouse stays inside the page, at every layout', async ({ browser }) => {
  for (const width of [390, 768, 1024, 1280, 1440, 1920]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    const win = (await page.locator('.app-window').boundingBox())!;
    const tug = (await page.locator('.home-hero .tow-tug').boundingBox())!;
    const house = (await page.locator('.home-hero .waterline-lighthouse').boundingBox())!;
    expect(tug.y, `tug is below the window at ${width}px`).toBeGreaterThan(win.y + win.height - 4);
    expect(tug.x, `tug stays on screen at ${width}px`).toBeGreaterThanOrEqual(0);
    expect(house.x + house.width, `lighthouse stays on screen at ${width}px`).toBeLessThanOrEqual(width + 1);
    expect(house.x, `lighthouse stays on screen at ${width}px`).toBeGreaterThanOrEqual(0);
    if (width > 880) {
      const wrap = (await page.locator('.home-hero .home-wrap').boundingBox())!;
      expect(house.x + house.width, `lighthouse stays inside the content column at ${width}px`).toBeLessThanOrEqual(wrap.x + wrap.width + 1);
      // the window keeps its natural height (main's is 530 to 540px at these widths), however tall the copy is
      expect(win.height, `window height at ${width}px`).toBeLessThan(560);
    }
    await ctx.close();
  }
});

test('Ask section: the shared composer, a title line with the scenario tabs, the question, then the button', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  await expect(page.locator('#ask-title')).toHaveText('Ask it in plain words.');
  await expect(page.locator(composer)).toHaveCount(1);
  // the label and the three scenarios share the title line, above the question; the button is below it
  const tabs = (await page.locator(`${composer} [data-ask-tabs]`).boundingBox())!;
  const label = (await page.locator(`${composer} .dt-ask__label`).boundingBox())!;
  const question = (await page.locator(`${composer} [data-ask-input]`).boundingBox())!;
  const cta = page.locator(`${composer} [data-ask-cta]`);
  const button = (await cta.boundingBox())!;
  expect(tabs.y + tabs.height).toBeLessThanOrEqual(question.y + 1);
  expect(label.y + label.height).toBeLessThanOrEqual(question.y + 1);
  expect(question.y + question.height).toBeLessThanOrEqual(button.y + 1);
  await expect(page.getByRole('radio')).toHaveCount(3);
  await expect(page.locator(`${composer} .dt-ask__tab`)).toHaveText(SCENARIOS.map((s) => new RegExp(s.label)));
  await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(SCENARIOS[0].q);
  if (LIVE) {
    await expect(cta).toHaveText(/^\s*Ask DataTug\s*$/);
    await expect(page.locator(composer)).not.toContainText('in development');
  } else {
    // the fallback links to a page of this site that is built (datatug.ai has no address yet), never to another host
    await expect(cta).toHaveAttribute('href', '/ai/');
    await expect(page.locator(composer)).toContainText('in development');
    expect((await page.request.get('/ai/')).status()).toBe(200);
  }
  check();
});

test('Ask section type: the label, tabs and button keep the kit\'s sizes and weights, and the title row stays compact', async ({ browser }) => {
  // Regression: a host without --font-sans used to drop the kit's whole `font` shorthand (browser-default 16px/400, a
  // label wrapping to three lines at 1024px).
  for (const width of [768, 1024, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    const px = (sel: string) => page.locator(`${composer} ${sel}`).first().evaluate((e) => { const c = getComputedStyle(e); return { size: parseFloat(c.fontSize), weight: Number(c.fontWeight), family: c.fontFamily }; });
    const label = await px('.dt-ask__label');
    const tab = await px('.dt-ask__tabtext');
    const cta = await px('.dt-ask__cta');
    expect(label, `label at ${width}px`).toMatchObject({ size: 12.8, weight: 600 });
    expect(tab, `tab at ${width}px`).toMatchObject({ size: 12.48, weight: 600 });
    expect(cta, `button at ${width}px`).toMatchObject({ size: 14.72, weight: 700 });
    for (const f of [label, tab, cta]) expect(f.family, 'the host\'s body font reaches the composer').toContain('Verdana');
    const labelBox = (await page.locator(`${composer} .dt-ask__label`).boundingBox())!;
    const lines = Math.round((labelBox.height - 0.75 * 16 - 0.6 * 16) / (12.8 * 1.25)); // minus the label's padding, over its line height
    const row = (await page.locator(`${composer} .dt-ask__top`).boundingBox())!;
    // one line (about 41px) or, where the tabs take the width, two (about 57px): never three
    expect(lines, `label lines at ${width}px`).toBeLessThanOrEqual(2);
    expect(row.height, `title row at ${width}px`).toBeLessThanOrEqual(width === 1024 ? 60 : 45);
    await ctx.close();
  }
});

for (const s of SCENARIOS) {
  test(`Ask section hand-off, tab "${s.label}": datatug.app with the question and the language (and, on /demo, the scenario)`, async ({ page }) => {
    test.skip(!LIVE, 'the fallback build hands nothing off');
    await page.goto('/');
    await tab(page, s.id).click();
    await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(s.q);
    await expect(tab(page, s.id)).toBeChecked();
    expect(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click())).toBe(handoffUrl(s.id, s.q));
  });
}

test('Ask section hand-off: an edited question goes with the edited text (on /demo as scenario=custom; the project hand-off has no scenario)', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await input.fill('Which genre sells best in Canada & Brazil?');
  for (const s of SCENARIOS) await expect(tab(page, s.id)).not.toBeChecked();
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect([...handoffParams(url).keys()]).toEqual(HANDOFF_PARAMS);
  if (!PROJECT_LIVE) expect(url.searchParams.get('scenario')).toBe('custom');
  expect(handoffParams(url).get(QUESTION_PARAM)).toBe('Which genre sells best in Canada & Brazil?');
  expect(handoffParams(url).get('lang')).toBe('en');
  if (PROJECT_LIVE) expect(url.search, 'the question is after #, not in the query').toBe('');
  // keyboard: Enter in the question asks it
  await page.goto('/');
  await page.locator(`${composer} [data-ask-input]`).fill('How many tracks are there?');
  expect(await captureHandoff(page, () => page.keyboard.press('Enter'))).toBe(handoffUrl('custom', 'How many tracks are there?'));
});

test('Ask section: an empty question is refused with a message, not sent', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  const error = page.locator(`${composer} [data-ask-error]`);
  await input.fill('   ');
  let left = false;
  page.on('request', (r) => {
    if (r.url().startsWith(`${APP_URL}/`)) left = true; // nothing goes to the app, whichever address the build uses
  });
  await page.locator(`${composer} [data-ask-cta]`).click();
  await expect(error).toBeVisible();
  await expect(input).toBeFocused();
  expect(left).toBe(false);
});

test('Ask section without JavaScript: the form still hands off the question and lang in the query (on /demo as q and lang; the receiver infers the scenario)', async ({ browser }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  // a viewport tall enough that nothing scrolls: without JavaScript the smooth scroll that follows typing never settles for Playwright's stability check
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 2600 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(SCENARIOS[0].q);
  await expect(page.locator(`${composer} [data-ask-tabs]`)).toBeHidden();
  const form = page.locator(`${composer} form`);
  await expect(form).toHaveAttribute('action', `${APP_URL}${HANDOFF_PATH}`);
  await expect(form).toHaveAttribute('method', 'get');
  await expect(form.locator('[name="scenario"]')).toHaveCount(0);
  await page.locator(`${composer} [data-ask-input]`).fill('Which genre sells best in Canada?');
  const url = new URL(await captureHandoff(page, () => form.locator('button[type="submit"]').click()));
  // a plain GET of the form: the question field is named `msg` in the project hand-off, `q` on /demo; no scenario in either.
  // A form cannot fill a fragment, so without JavaScript the question is in the query, even in the project hand-off.
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect([...url.searchParams.keys()].sort()).toEqual([QUESTION_PARAM, 'lang'].sort());
  expect(url.searchParams.get(QUESTION_PARAM)).toBe('Which genre sells best in Canada?');
  expect(url.searchParams.get('lang')).toBe('en');
  // the browser writes a plain form submission as application/x-www-form-urlencoded: spaces are `+` (the app reads both the same way)
  if (PROJECT_LIVE) {
    expect(url.pathname + url.search + url.hash).toBe(`${START_CHAT_PATH}?msg=Which+genre+sells+best+in+Canada%3F&lang=en`);
    expect(url.hash).toBe('');
  }
  await ctx.close();
});

test('Ask section hand-off: Cyrillic text is sent as UTF-8 in the question and the language stays that of the page', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  const text = 'Какие жанры лучше всего продаются в Канаде & Бразилии?';
  await page.locator(`${composer} [data-ask-input]`).fill(text);
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect(handoffParams(url).get(QUESTION_PARAM)).toBe(text);
  expect(handoffParams(url).get('lang')).toBe('en'); // datatug.io has no Russian page: the page's language, not the script of the text
  expect(handoffRaw(url)).toContain(`${QUESTION_PARAM}=%D0%9A%D0%B0%D0%BA`);
  // the same text through the plain form (no JavaScript)
  const ctx = await page.context().browser()!.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 2600 } });
  const plain = await ctx.newPage();
  await plain.goto('/');
  await plain.locator(`${composer} [data-ask-input]`).fill(text);
  const viaForm = new URL(await captureHandoff(plain, () => plain.locator(`${composer} form button[type="submit"]`).click()));
  expect(viaForm.searchParams.get(QUESTION_PARAM)).toBe(text);
  await ctx.close();
});

/** A question that needs every kind of escaping: Cyrillic, `&`, `#`, `+`, `%`, `=`, `?`, an emoji and quotes. */
const AWKWARD = 'Кто покупает больше? A&B #1, 100% of a+b=c ?msg=x 🎵 "q"';

test('Ask section hand-off round trip: an awkward question reaches the app after # (project) or in the query (/demo), and the fragment never goes to a server', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  await page.locator(`${composer} [data-ask-input]`).fill(AWKWARD);
  const requested: string[] = [];
  page.on('request', (r) => { if (r.resourceType() === 'document' && r.url().startsWith(`${APP_URL}/`)) requested.push(r.url()); });
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  expect(handoffParams(url).get(QUESTION_PARAM)).toBe(AWKWARD);
  expect(handoffParams(url).get('lang')).toBe('en');
  if (PROJECT_LIVE) {
    expect(url.pathname).toBe(START_CHAT_PATH);
    expect(url.search, 'nothing in the query').toBe('');
    // what the browser put on the wire: the path only; no part of the question went to the app's server
    expect(requested.length).toBeGreaterThan(0);
    for (const r of requested) expect(r, 'the question is after #, so no request carries it').toBe(`${APP_URL}${START_CHAT_PATH}`);
  }
});

test('Ask section without JavaScript: an awkward question goes in the query of start-chat (a form cannot fill a fragment), and still round-trips', async ({ browser }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 2600 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator(`${composer} [data-ask-input]`).fill(AWKWARD);
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} form button[type="submit"]`).click()));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect(handoffParams(url, 'form').get(QUESTION_PARAM)).toBe(AWKWARD);
  expect(handoffParams(url, 'form').get('lang')).toBe('en');
  expect(url.hash).toBe('');
  await ctx.close();
});

test('Ask section hand-off: the question is capped at 400 characters and the address carries all of them', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await expect(input).toHaveAttribute('maxlength', '400');
  await input.fill('');
  await input.pressSequentially('жz'.repeat(225)); // 450 characters typed; the field stops at 400
  expect((await input.inputValue()).length).toBe(400);
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  const msg = handoffParams(url).get(QUESTION_PARAM)!;
  expect(msg.length).toBe(400);
  expect(msg).toBe('жz'.repeat(200));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
});

test('Ask section: the tabs are one radio group; arrow keys move and select; editing the question deselects them', async ({ page }) => {
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await expect(page.locator(`${composer} [role="radiogroup"]`)).toHaveAccessibleName(/./);
  await tab(page, SCENARIOS[0].id).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tab(page, SCENARIOS[1].id)).toBeChecked();
  await expect(input).toHaveValue(SCENARIOS[1].q);
  await input.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' (edited)');
  for (const s of SCENARIOS) await expect(tab(page, s.id)).not.toBeChecked();
  await expect(input).toBeFocused();
});

test('Incidentius section: what it is for, its real status and the link', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('.incident-section');
  await expect(section.getByRole('heading', { level: 2 })).toHaveText('Incidents surface the truth. Preserve it.');
  await expect(section).toContainText('Incidentius keeps the incident, its evidence and the resolution');
  await expect(section.getByRole('link', { name: /Visit Incidentius\.com/ })).toHaveAttribute('href', 'https://incidentius.com');
  const rows = section.locator('.incident-status li');
  await expect(rows).toHaveText([/Incidentius landing page\s*Live/, /Incident workspace\s*In development/, /DataTug integration\s*Planned/]);
  // the painted logbook is decorative
  await expect(section.locator('picture.illo')).toHaveAttribute('aria-hidden', 'true');
});

test('sources strip: two groups, what works today and what is not supported yet', async ({ page }) => {
  await page.goto('/');
  const strip = page.locator('.sources-strip');
  await expect(strip.locator('.strip-label')).toHaveText(['Works today', 'Not supported yet']);
  const items = await strip.locator('.integrations-inner > *').evaluateAll((els) => els.map((e) => ({ label: e.classList.contains('strip-label'), notYet: e.classList.contains('not-yet'), text: [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() })));
  const split = items.findIndex((n) => n.label && n.notYet);
  expect(items.slice(1, split).map((n) => n.text)).toEqual(['SQLite', 'SQL Server', 'Firestore', 'inGitDB', 'HTTP / REST APIs']);
  expect(items.slice(split + 1).map((n) => n.text)).toEqual(['PostgreSQL', 'MySQL', 'BigQuery', 'Snowflake', 'Databricks', 'Airtable', 'Google Sheets']);
  expect(items.slice(split + 1).every((n) => n.notYet)).toBe(true);
  expect(items.slice(1, split).some((n) => n.notYet)).toBe(false);
  // the proof strip counts what the first group lists
  await expect(page.locator('.proof-strip')).toContainText('5Source types the CLI reads today');
});

test('the painted capability icons: six, decorative, loaded', async ({ page }) => {
  await page.goto('/');
  await scrollThrough(page);
  const icons = page.locator('#capabilities .feature-spot');
  await expect(icons).toHaveCount(6);
  await expect(page.locator('#capabilities h3')).toHaveText(['Connect', 'Explore', 'Query', 'Analyse', 'AI Chat', 'Share']);
  for (let i = 0; i < 6; i++) {
    await expect(icons.nth(i)).toHaveAttribute('aria-hidden', 'true');
    await expect.poll(() => icons.nth(i).locator('img').evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

// datatug.io's pages have one palette: there is no dark theme, so "dark" is the visitor's OS preference and the page
// must be exactly as sound under it (no overflow, nothing unreadable).
for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 390, 768, 1280, 1440]) {
    test(`no horizontal overflow at ${width}px (${scheme})`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      const check = failOnConsoleErrors(page);
      await page.goto('/');
      await scrollThrough(page);
      expect(await overflowX(page), 'the page scrolls sideways').toBeLessThanOrEqual(0);
      // nothing in the sections this page adds sticks out of the viewport either
      for (const sel of ['.home-hero .hero-copy', '.ask-section .home-wrap', '.incident-section .home-wrap', '.sources-strip .home-wrap', '#capabilities']) {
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
      await page.goto('/');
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

test('production surface: no review pages, a real 404, the sitemap and the installer intact', async ({ request }) => {
  expect((await request.get('/directions/current/')).status()).toBe(404);
  expect((await request.get('/directions/platform/')).status()).toBe(404);
  expect((await request.get('/kit/ask-io/')).status()).toBe(404);
  const home = await (await request.get('/')).text();
  expect(home).not.toMatch(/name="robots"/);
  expect(home).not.toContain('preview-switcher');
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('<loc>https://datatug.io/</loc>');
  expect(xml).not.toContain('/directions/');
  const installer = await request.get('/install/get-cli');
  expect(installer.status()).toBe(200);
  expect(await installer.text()).toMatch(/^#!\/bin\/sh/);
});
