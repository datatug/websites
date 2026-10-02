import { expect, test, type Page } from '@playwright/test';
import { APP_URL, CHAT_PATH, HANDOFF_PARAMS, HANDOFF_PATH, LIVE, PROJECT_LIVE, QUESTION_PARAM, SCENARIOS, captureHandoff, failOnConsoleErrors, handoffUrl } from './helpers';

const composer = '#ask [data-ask]';
/** The scenario tab (a radio presented as a tab). */
const tab = (page: Page, id: string) => page.locator(`${composer} input[data-scenario="${id}"]`);

test('the hero says what the build can do: live hand-off, or a prototype while the demo is in development', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  const cta = page.locator(`${composer} [data-ask-cta]`);
  const note = page.locator(`${composer} [data-ask-note]`);
  // the composer reads top to bottom: a title line (label + scenario tabs), the question, the button. What a tab shows is its tooltip and its description.
  await expect(page.locator(`${composer} .dt-ask__shows`)).toHaveCount(0);
  await expect(tab(page, 'jazz-artists')).toHaveAccessibleDescription(/join paths/);
  await expect(page.locator(`${composer} .dt-ask__tab`).nth(1)).toHaveAttribute('title', /join paths/);
  await expect(page.locator(`${composer} .dt-ask__chip`)).toHaveCount(0);
  if (LIVE) {
    await expect(cta).toHaveText(/^\s*Ask DataTug\s*$/);
    // a right-pointing arrow, and no "in development" line anywhere in the composer
    await expect(cta.locator('svg path')).toHaveAttribute('d', 'M3 9h12M10 4l5 5-5 5');
    await expect(note).toHaveCount(0);
    await expect(page.locator(composer)).not.toContainText('in development');
  } else {
    await expect(cta).toHaveText(/See how DataTug answers/);
    await expect(cta).toHaveAttribute('href', '#trace');
    await expect(note).toContainText('in development');
    await expect(page.locator('a[href*="/demo?"], a[href*="/project/github.com"]')).toHaveCount(0);
  }
  check();
});

for (const s of SCENARIOS) {
  test(`golden path "${s.label}": the chip fills the question and the call to action follows it`, async ({ page }) => {
    await page.goto('/');
    await tab(page, s.id).click();
    await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(s.q);
    await expect(tab(page, s.id)).toBeChecked();
    for (const other of SCENARIOS.filter((x) => x.id !== s.id)) await expect(tab(page, other.id)).not.toBeChecked();
    const cta = page.locator(`${composer} [data-ask-cta]`);
    if (LIVE) {
      expect(await captureHandoff(page, () => cta.click())).toBe(handoffUrl(s.id, s.q));
    } else {
      await cta.click();
      await expect(page).toHaveURL(/#trace$/);
      await expect(page.locator('#trace')).toBeInViewport();
      const asked = page.locator('[data-trace-asked]');
      if (s.id === SCENARIOS[0].id) await expect(asked).toBeHidden();
      // The prototype shows one prepared investigation; for any other question it says so, quoting the question.
      else await expect(asked).toContainText(s.q);
    }
  });
}

test('keyboard only: Tab reaches the question, typing makes it a custom question, Enter asks it', async ({ page }) => {
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  for (let i = 0; i < 25 && !(await input.evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.type('Which genre sells best in Canada?');
  await expect(page.locator(composer)).toHaveAttribute('data-scenario', 'custom');
  for (const s of SCENARIOS) await expect(tab(page, s.id)).not.toBeChecked();
  if (LIVE) {
    expect(await captureHandoff(page, () => page.keyboard.press('Enter'))).toBe(handoffUrl('custom', 'Which genre sells best in Canada?'));
  } else {
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-trace-asked]')).toContainText('Which genre sells best in Canada?');
    await expect(page.locator('#trace')).toBeFocused();
  }
});

test('an empty question is refused with a message, not sent', async ({ page }) => {
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  const error = page.locator(`${composer} [data-ask-error]`);
  await expect(error).toBeHidden();
  await input.fill('   ');
  let left = false;
  page.on('request', (r) => { if (r.url().startsWith(`${APP_URL}/`)) left = true; }); // nothing goes to the app, whichever address the build uses
  await page.locator(`${composer} [data-ask-cta]`).click();
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Type a question first.');
  await expect(input).toBeFocused();
  await expect(page).not.toHaveURL(/#trace$/);
  expect(left).toBe(false);
  await input.fill('Anything');
  await expect(error).toBeHidden();
});

test('Russian: the composer is in Russian and the hand-off carries the language', async ({ page }) => {
  await page.goto('/ru/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await expect(input).toHaveValue('Какие страны покупают больше всего музыки в расчёте на душу населения?');
  await tab(page, 'jazz-artists').click();
  const q = await input.inputValue();
  expect(q).toMatch(/[А-Яа-я]/);
  const cta = page.locator(`${composer} [data-ask-cta]`);
  if (LIVE) {
    expect(await captureHandoff(page, () => cta.click())).toBe(handoffUrl('jazz-artists', q, 'ru'));
  } else {
    await expect(cta).toHaveText(/Посмотреть, как отвечает DataTug/);
    await cta.click();
    await expect(page.locator('[data-trace-asked]')).toContainText(q);
  }
});

test('the closing call to action and the persistent bar follow the same mode as the hero', async ({ page }) => {
  await page.goto('/');
  const expected = LIVE ? handoffUrl(SCENARIOS[0].id, SCENARIOS[0].q) : '#trace';
  await expect(page.locator('[data-start-cta]')).toHaveAttribute('href', expected);
  await expect(page.locator('[data-bar-cta]')).toHaveAttribute('href', expected);
  await expect(page.locator('#start')).toContainText(LIVE ? 'no account and no install' : 'The live demo is in development');
});

test('without JavaScript the composer still works', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(SCENARIOS[0].q);
  // the tabs need JavaScript (a static page cannot render another question per link), so they are not shown as dead controls
  await expect(page.locator(`${composer} [data-scenario]`).first()).toBeHidden();
  await expect(page.locator(`${composer} [data-ask-tabs]`)).toBeHidden();
  if (LIVE) {
    const form = page.locator(`${composer} form`);
    await expect(form).toHaveAttribute('action', `${APP_URL}${HANDOFF_PATH}`);
    await expect(form).toHaveAttribute('method', 'get');
    await expect(form.locator('button[type="submit"]')).toBeVisible();
    // no scenario field: a form cannot know that the text was edited, so the receiving side infers the scenario from `q`
    // (the project chat has no scenario at all: the question is `msg`)
    await expect(form.locator('[name="scenario"]')).toHaveCount(0);
    await expect(form.locator(`textarea[name="${QUESTION_PARAM}"]`)).toHaveCount(1);
    await expect(form.locator(`textarea[name="${PROJECT_LIVE ? 'q' : 'msg'}"]`)).toHaveCount(0);
  } else {
    await page.locator(`${composer} [data-ask-cta]`).click();
    await expect(page).toHaveURL(/#trace$/);
  }
  await ctx.close();
});

test('without JavaScript an edited question is handed off as the question and lang only (q on /demo, msg in the project chat)', async ({ browser }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator(`${composer} [data-ask-input]`).fill('Which genre sells best in Canada?');
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} button[type="submit"]`).click()));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect([...url.searchParams.keys()].sort(), 'no scenario: the contract is the question and lang').toEqual([QUESTION_PARAM, 'lang'].sort());
  expect(url.searchParams.get(QUESTION_PARAM)).toBe('Which genre sells best in Canada?');
  expect(url.searchParams.get('lang')).toBe('en');
  // the browser writes a plain form submission as application/x-www-form-urlencoded: spaces are `+` (the app reads both the same way)
  if (PROJECT_LIVE) expect(url.pathname + url.search).toBe(`${CHAT_PATH}?msg=Which+genre+sells+best+in+Canada%3F&lang=en`);
  // the same page, question left as it was: the same two parameters, and the receiver matches the text to the curated scenario
  await page.goto('/ru/');
  const ru = new URL(await captureHandoff(page, () => page.locator(`${composer} button[type="submit"]`).click()));
  expect([...ru.searchParams.keys()].sort()).toEqual([QUESTION_PARAM, 'lang'].sort());
  expect(ru.searchParams.get('lang')).toBe('ru');
  expect(ru.searchParams.get(QUESTION_PARAM)).toBe('Какие страны покупают больше всего музыки в расчёте на душу населения?');
  await ctx.close();
});

test('hand-off: edited Cyrillic text from the Russian page goes as UTF-8 with lang=ru, with and without JavaScript', async ({ page, browser }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  const text = 'Какие жанры лучше всего продаются в Канаде & Бразилии?';
  await page.goto('/ru/');
  await page.locator(`${composer} [data-ask-input]`).fill(text);
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect(url.searchParams.get(QUESTION_PARAM)).toBe(text);
  expect(url.searchParams.get('lang')).toBe('ru');
  expect(url.search).toContain(`${QUESTION_PARAM}=%D0%9A%D0%B0%D0%BA`);
  if (PROJECT_LIVE) expect([...url.searchParams.keys()]).toEqual(['msg', 'lang']);
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const plain = await ctx.newPage();
  await plain.goto('/ru/');
  await plain.locator(`${composer} [data-ask-input]`).fill(text);
  const viaForm = new URL(await captureHandoff(plain, () => plain.locator(`${composer} button[type="submit"]`).click()));
  expect(viaForm.searchParams.get(QUESTION_PARAM)).toBe(text);
  expect(viaForm.searchParams.get('lang')).toBe('ru');
  await ctx.close();
});

test('hand-off: the question is capped at 400 characters and the address carries all of them', async ({ page }) => {
  test.skip(!LIVE, 'the fallback build hands nothing off');
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await expect(input).toHaveAttribute('maxlength', '400');
  await input.fill('');
  await input.pressSequentially('жz'.repeat(225)); // 450 characters typed; the field stops at 400
  expect((await input.inputValue()).length).toBe(400);
  const url = new URL(await captureHandoff(page, () => page.locator(`${composer} [data-ask-cta]`).click()));
  expect(url.searchParams.get(QUESTION_PARAM)).toBe('жz'.repeat(200));
  expect(url.origin + url.pathname).toBe(`${APP_URL}${HANDOFF_PATH}`);
  expect([...url.searchParams.keys()]).toEqual(HANDOFF_PARAMS);
});

test('the tabs are one radio group: arrow keys move and select, editing the question deselects without moving focus', async ({ page }) => {
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  const group = page.locator(`${composer} [role="radiogroup"]`);
  await expect(group).toHaveAccessibleName(/./);
  await expect(page.getByRole('radio')).toHaveCount(3);
  await expect(tab(page, SCENARIOS[0].id)).toBeChecked();
  await tab(page, SCENARIOS[0].id).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tab(page, SCENARIOS[1].id)).toBeChecked();
  await expect(tab(page, SCENARIOS[1].id)).toBeFocused();
  await expect(input).toHaveValue(SCENARIOS[1].q);
  await page.keyboard.press('ArrowLeft');
  await expect(tab(page, SCENARIOS[0].id)).toBeChecked();
  await expect(input).toHaveValue(SCENARIOS[0].q);
  // a hand edit deselects every tab and focus stays in the field
  await input.click();
  await page.keyboard.press('End');
  await page.keyboard.type(' (edited)');
  for (const s of SCENARIOS) await expect(tab(page, s.id)).not.toBeChecked();
  await expect(input).toBeFocused();
  // choosing a tab again brings the curated question back
  await tab(page, SCENARIOS[2].id).click();
  await expect(input).toHaveValue(SCENARIOS[2].q);
  await expect(tab(page, SCENARIOS[2].id)).toBeChecked();
});

test('the question field and the tabs have a visible focus indicator', async ({ page }) => {
  await page.goto('/');
  const input = page.locator(`${composer} [data-ask-input]`);
  await input.focus();
  const outline = await input.evaluate((e) => { const s = getComputedStyle(e); return { w: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
  expect(outline.style).not.toBe('none');
  expect(outline.w).toBeGreaterThanOrEqual(2);
  await tab(page, SCENARIOS[0].id).focus();
  await page.keyboard.press('Tab'); // leave and come back with the keyboard so :focus-visible applies
  await page.keyboard.press('Shift+Tab');
  const ring = await page.locator(`${composer} .dt-ask__radio:focus-visible + .dt-ask__tabtext`).evaluate((e) => getComputedStyle(e).outlineStyle).catch(() => 'none');
  expect(ring).not.toBe('none');
});

test('the composer is reusable: it renders with datatug.io tokens on a page without the kit styles', async ({ page }) => {
  test.skip(process.env.PREVIEW_ROUTES !== '1', '/kit/ask-io/ is built only with PREVIEW_ROUTES=1 (CI runs it once)');
  const check = failOnConsoleErrors(page);
  await page.goto('/kit/ask-io/');
  const form = page.locator('#io-demo .dt-ask__form');
  await expect(form).toHaveCSS('background-color', 'rgb(16, 32, 71)'); // --home-navy
  await expect(page.locator('#io-demo [data-ask-cta]')).toHaveCSS('background-color', 'rgb(8, 101, 233)'); // --home-blue
  await page.locator('#io-demo input[data-scenario="customer-artist-path"]').click();
  await expect(page.locator('#io-demo [data-ask-input]')).toHaveValue(SCENARIOS[2].q);
  await expect(page.locator('#io-demo [data-panel="customer-artist-path"]')).toBeVisible();
  await expect(page.locator('#io-demo [data-panel="countries-music-per-capita"]')).toBeHidden();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  check();
});
