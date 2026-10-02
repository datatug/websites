import { expect, test } from '@playwright/test';
import { APP_URL, LIVE, SCENARIOS, captureHandoff, demoUrl, failOnConsoleErrors } from './helpers';

const composer = '#ask [data-ask]';

test('the hero says what the build can do: live hand-off, or a prototype while the demo is in development', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/');
  const cta = page.locator(`${composer} [data-ask-cta]`);
  const note = page.locator(`${composer} [data-ask-note]`);
  // the composer is a label, the question, the chips and the button: no "what it shows" line
  await expect(page.locator(`${composer} .dt-ask__shows`)).toHaveCount(0);
  await expect(page.locator(`${composer} [data-scenario="jazz-artists"]`)).toHaveAttribute('title', /join paths/);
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
    await expect(page.locator('a[href*="/demo?"]')).toHaveCount(0);
  }
  check();
});

for (const s of SCENARIOS) {
  test(`golden path "${s.label}": the chip fills the question and the call to action follows it`, async ({ page }) => {
    await page.goto('/');
    await page.locator(`${composer} [data-scenario="${s.id}"]`).click();
    await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(s.q);
    await expect(page.locator(`${composer} [data-scenario="${s.id}"]`)).toHaveAttribute('aria-pressed', 'true');
    const cta = page.locator(`${composer} [data-ask-cta]`);
    if (LIVE) {
      expect(await captureHandoff(page, () => cta.click())).toBe(demoUrl(s.id, s.q));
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
  for (const s of SCENARIOS) await expect(page.locator(`${composer} [data-scenario="${s.id}"]`)).toHaveAttribute('aria-pressed', 'false');
  if (LIVE) {
    expect(await captureHandoff(page, () => page.keyboard.press('Enter'))).toBe(demoUrl('custom', 'Which genre sells best in Canada?'));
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
  page.on('request', (r) => { if (r.url().startsWith(`${APP_URL}/demo`)) left = true; });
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
  await page.locator(`${composer} [data-scenario="jazz-artists"]`).click();
  const q = await input.inputValue();
  expect(q).toMatch(/[А-Яа-я]/);
  const cta = page.locator(`${composer} [data-ask-cta]`);
  if (LIVE) {
    expect(await captureHandoff(page, () => cta.click())).toBe(demoUrl('jazz-artists', q, 'ru'));
  } else {
    await expect(cta).toHaveText(/Посмотреть, как отвечает DataTug/);
    await cta.click();
    await expect(page.locator('[data-trace-asked]')).toContainText(q);
  }
});

test('the closing call to action and the persistent bar follow the same mode as the hero', async ({ page }) => {
  await page.goto('/');
  const expected = LIVE ? demoUrl(SCENARIOS[0].id, SCENARIOS[0].q) : '#trace';
  await expect(page.locator('[data-start-cta]')).toHaveAttribute('href', expected);
  await expect(page.locator('[data-bar-cta]')).toHaveAttribute('href', expected);
  await expect(page.locator('#start')).toContainText(LIVE ? 'no account and no install' : 'The live demo is in development');
});

test('without JavaScript the composer still works', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator(`${composer} [data-ask-input]`)).toHaveValue(SCENARIOS[0].q);
  // chips need JavaScript, so they are not shown as dead controls
  await expect(page.locator(`${composer} [data-scenario]`).first()).toBeHidden();
  if (LIVE) {
    const form = page.locator(`${composer} form`);
    await expect(form).toHaveAttribute('action', `${APP_URL}/demo`);
    await expect(form).toHaveAttribute('method', 'get');
    await expect(form.locator('button[type="submit"]')).toBeVisible();
    await expect(form.locator('input[name="scenario"]')).toHaveValue(SCENARIOS[0].id);
    await expect(form.locator('textarea[name="q"]')).toHaveCount(1);
  } else {
    await page.locator(`${composer} [data-ask-cta]`).click();
    await expect(page).toHaveURL(/#trace$/);
  }
  await ctx.close();
});

test('the composer is reusable: it renders with datatug.io tokens on a page without the kit styles', async ({ page }) => {
  const check = failOnConsoleErrors(page);
  await page.goto('/kit/ask-io/');
  const form = page.locator('#io-demo .dt-ask__form');
  await expect(form).toHaveCSS('background-color', 'rgb(16, 32, 71)'); // --home-navy
  await expect(page.locator('#io-demo [data-ask-cta]')).toHaveCSS('background-color', 'rgb(8, 101, 233)'); // --home-blue
  await page.locator('#io-demo [data-scenario="customer-artist-path"]').click();
  await expect(page.locator('#io-demo [data-ask-input]')).toHaveValue(SCENARIOS[2].q);
  await expect(page.locator('#io-demo [data-panel="customer-artist-path"]')).toBeVisible();
  await expect(page.locator('#io-demo [data-panel="countries-music-per-capita"]')).toBeHidden();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  check();
});
