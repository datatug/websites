import type { Locator, Page, expect as Expect, test as Test } from '@playwright/test';

/**
 * The consent banner's layout contract (4b), the same checks for every site that renders it (datatug.app's landing, datatug.io,
 * datatug.ai). Each app's `tests/e2e/analytics.spec.ts` calls `bannerLayoutTests` with its own pages. `test` and `expect` are
 * passed in, never imported here: a second copy of Playwright loaded from this package would not register the tests.
 *
 *  - corner card on wide screens (<= 28rem, bottom-right, 16px gutter), a bar with a 16px gutter on phones (<= 35% of the height)
 *  - while the banner is open a control that takes KEYBOARD focus is never left under it (Tab and Shift+Tab, five viewports)
 *  - a pointer press near the banner's edge still reaches click (mouse, touch, and a touch held for 700 ms)
 *  - a first-visit choice does not scroll the page, and releases the reserved space
 */
export interface BannerLayoutConfig {
  test: typeof Test;
  expect: typeof Expect;
  /** The main pages (the English ones and the Russian landing), walked with Tab at every viewport. */
  pages: string[];
  /** The Russian page: its banner text is the longest. */
  ru: string;
  /** Controls near the banner for the press tests: [path, how to find the control]. */
  near: Array<[string, (page: Page) => Locator]>;
  /** The page used for the "a choice does not scroll" test: long enough to scroll. */
  long: string;
}

/**
 * The tag on the Tab walks (every control of every page, at five viewports, both directions) and their positive control: the slowest
 * tests of every site by far (about 85 to 120 s each). CI runs them as their own sharded group (`--grep @tab-walk`) beside the rest
 * (`--grep-invert @tab-walk`), so together the groups run every test exactly once; a plain `--shard` would leave them all in one shard.
 */
export const TAB_WALK = '@tab-walk';

const GOOGLE = (url: URL) => /(^|\.)(googletagmanager\.com|google-analytics\.com|analytics\.google\.com)$/.test(url.hostname);
export const VIEWPORTS = [
  [320, 568],
  [375, 667],
  [390, 844],
  [1280, 800],
  [1366, 768],
] as const;

async function quiet(page: Page): Promise<void> {
  await page.route(GOOGLE, (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* stub gtag.js */' }));
}

/** Smooth scrolling moves the page after the event that started it: wait until it stops. */
export async function settledScrollY(page: Page): Promise<number> {
  let last = -1;
  let still = 0;
  for (let i = 0; i < 60 && still < 3; i++) {
    const y = await page.evaluate(() => Math.round(window.scrollY));
    still = y === last ? still + 1 : 0;
    last = y;
    await page.waitForTimeout(80);
  }
  return last;
}

/** Whether a control sits under the banner: it overlaps it, bar a control taller than the room above it (it cannot be both on screen and clear). */
const UNDER_BANNER = () => {
  const el = document.activeElement as HTMLElement | null;
  const bar = document.querySelector('[data-analytics-consent]') as HTMLElement | null;
  if (!el || el === document.body || !bar || bar.hidden || el.closest('[data-analytics-consent]')) return null;
  if (getComputedStyle(bar).visibility === 'hidden') return null;
  const r = el.getBoundingClientRect();
  const b = bar.getBoundingClientRect();
  const name = (el.textContent || el.getAttribute('aria-label') || el.id || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  if (r.width === 0 || r.height === 0) return { under: false, name };
  const overlaps = r.bottom > b.top && r.top < b.bottom && r.right > b.left && r.left < b.right;
  // the room between the sticky header and the banner: a control taller than that cannot be both clear of the banner and below the header
  const headerBottom = Math.max(0, ...Array.from(document.querySelectorAll('header.dt-header, header.site-header')).map((h) => h.getBoundingClientRect().bottom));
  const tall = r.height > b.top - 16 - headerBottom;
  // Nothing fixed or sticky (the banner, datatug.ai's bottom bar, the sticky header) may sit on the control: the topmost element at a point of
  // the control must be the control, a descendant, or an ancestor that is not itself fixed/sticky chrome. A control taller than the room is sampled just below its top.
  const x = Math.min(Math.max((r.left + r.right) / 2, 1), innerWidth - 1);
  const y = tall ? Math.min(Math.max(r.top + 8, 1), innerHeight - 1) : Math.min(Math.max((r.top + r.bottom) / 2, 1), innerHeight - 1);
  const top = document.elementFromPoint(x, y);
  let chrome: string | null = null;
  for (let n: Element | null = top; n && !el.contains(n) && !n.contains(el); n = n.parentElement) {
    const position = getComputedStyle(n).position;
    if (position === 'fixed' || position === 'sticky') chrome = `${n.tagName.toLowerCase()}.${String(n.className).split(' ')[0]}`;
  }
  const covered = !!top && !el.contains(top) && !top.contains(el) && !!chrome;
  const where = `<${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}> rect ${[r.left, r.top, r.right, r.bottom].map(Math.round)} banner ${[b.left, b.top, b.right, b.bottom].map(Math.round)} scrollY ${Math.round(scrollY)}${covered ? ` under ${chrome}` : ''}`;
  const stop = (window as unknown as { __stop?: { clear: boolean; bys: () => number; by0: number } }).__stop;
  return { under: (overlaps && !tall) || covered, name: `${name} ${where}`, scrolledForClear: !!stop && stop.clear && stop.bys() > stop.by0, corrections: stop ? stop.bys() - stop.by0 : 0 };
};

/** Presses Tab (or Shift+Tab) and returns the controls that were focused while under the banner. */
export async function walk(page: Page, key: 'Tab' | 'Shift+Tab', maxSteps = 220): Promise<string[]> {
  const under: string[] = [];
  // what the page did around each focus change, for the failure message: where the control was when it took focus, and where it was two frames later
  await page.evaluate(() => {
    const w = window as unknown as { __focusLog: string[]; __bys: number; __stop: { clear: boolean; bys: () => number; by0: number } };
    w.__focusLog = [];
    // every scroll the page's scripts (the focus helper) make by hand
    w.__bys = 0;
    const scrollBy = window.scrollBy.bind(window) as (...a: unknown[]) => void;
    (window as unknown as { scrollBy: (...a: unknown[]) => void }).scrollBy = (...a) => {
      w.__bys++;
      scrollBy(...a);
    };
    document.addEventListener('focusin', (e) => {
      const t = e.target as HTMLElement;
      const at = t.getBoundingClientRect();
      // is the control part of the chrome itself (a header link, the bar's own buttons)? then nothing may scroll the page for it
      const chromeEl = t.closest('header.dt-header, header.site-header, .dt-bar');
      w.__stop = { clear: !!chromeEl, bys: () => w.__bys, by0: w.__bys };
      const y = scrollY;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const r = t.getBoundingClientRect();
        w.__focusLog.push(`${t.tagName.toLowerCase()}.${String(t.className).split(' ')[0]} at-focus bottom ${Math.round(at.bottom)} y ${Math.round(y)} -> bottom ${Math.round(r.bottom)} y ${Math.round(scrollY)} max ${Math.round(document.documentElement.scrollHeight - innerHeight)}`);
      }));
    }, true);
  });
  for (let i = 0; i < maxSteps; i++) {
    await page.keyboard.press(key);
    if (i > 0 && (await page.evaluate(() => document.activeElement === document.body))) break;
    // a bar that slides in (datatug.ai's) is measured where it ends up, not mid-transition
    await page.evaluate(async () => {
      // the browser's own scroll (smooth, where the page asks for it), cards that slide into place and the focus helper's later looks all finish before the control is measured
      for (let round = 0; round < 3; round++) {
        const running = document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
        await Promise.all(running.map((a) => a.finished.catch(() => undefined)));
        let last = -1;
        for (let still = 0, i = 0; still < 3 && i < 200; i++) {
          await new Promise((done) => requestAnimationFrame(done));
          still = scrollY === last ? still + 1 : 0;
          last = scrollY;
        }
        if (running.length === 0) break; // nothing was moving: settled
      }
    });
    const state = await page.evaluate(UNDER_BANNER);
    if (state?.scrolledForClear) under.push(`${key} #${i + 1}: the page was scrolled for a control of the header or the bar: ${state.name}`);
    if (state && state.corrections > 8) under.push(`${key} #${i + 1}: ${state.corrections} corrections for one focus (a loop): ${state.name}`);
    if (state?.under) {
      const log = await page.evaluate(() => (window as unknown as { __focusLog: string[] }).__focusLog.slice(-2).join(' | '));
      under.push(`${key} #${i + 1}: ${state.name} [${log}]`);
    }
  }
  return under;
}

export function bannerLayoutTests({ test, expect, pages, ru, near, long }: BannerLayoutConfig): void {
  const banner = (page: Page) => page.locator('[data-analytics-consent]');
  const open = async (page: Page, path: string) => {
    await quiet(page);
    await page.goto(path);
    await expect(banner(page)).toBeVisible();
  };

  for (const [w, h] of [[375, 667], [1280, 800]] as const) {
    test(`keyboard smoke: focus stays clear of fixed controls at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      for (const key of ['Tab', 'Shift+Tab'] as const) {
        await open(page, long);
        expect(await walk(page, key, 12), key).toEqual([]);
      }
    });
  }

  for (const [w, h] of VIEWPORTS) {
    test(`layout at ${w}x${h}: ${w >= 768 ? 'a corner card, bottom-right, at most 28rem wide' : 'a bar with a 16px gutter, at most 35% of the height'}, and the end of the page is reserved`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      for (const path of pages) {
        await open(page, path);
        const b = (await banner(page).boundingBox())!;
        expect(Math.abs(b.y + b.height - (h - 16)), `${path}: 16px bottom gutter`).toBeLessThanOrEqual(1);
        expect(Math.abs(b.x + b.width - (w - 16)), `${path}: 16px right gutter`).toBeLessThanOrEqual(1);
        if (w >= 768) expect(b.width, `${path}: a corner card`).toBeLessThanOrEqual(448 + 1);
        else {
          expect(Math.abs(b.x - 16), `${path}: 16px left gutter`).toBeLessThanOrEqual(1);
          expect(b.height, `${path}: at most 35% of the viewport`).toBeLessThanOrEqual(h * 0.35 + 1);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path}: no horizontal scroll`).toBeLessThanOrEqual(w);
        // everything at the end of the page stays reachable: the reserve is the banner's height plus its gutter
        expect(await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom)), `${path}: reserve`).toBeGreaterThanOrEqual(b.height + 16);
      }
    });
  }

  // short viewports: the wording no longer fits in 35%, so the cap itself (max-height with an inner scroll) is what holds
  for (const [w, h] of [
    [320, 480],
    [568, 320],
  ] as const) {
    test(`the Russian banner stays within 35% of a short viewport (${w}x${h}) by scrolling inside, with both choices reachable`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, ru);
      const b = (await banner(page).boundingBox())!;
      expect(b.height).toBeLessThanOrEqual(h * 0.35 + 1);
      expect(await banner(page).evaluate((el) => el.scrollHeight > el.clientHeight), 'the cap is what holds it').toBe(true);
      for (const choice of ['[data-consent-accept]', '[data-consent-reject]']) {
        await banner(page).locator(choice).scrollIntoViewIfNeeded();
        const c = (await banner(page).locator(choice).boundingBox())!;
        expect(c.y).toBeGreaterThanOrEqual(b.y - 1);
        expect(c.y + c.height).toBeLessThanOrEqual(b.y + b.height + 1);
      }
    });
  }

  for (const [w, h] of [
    [320, 568],
    [375, 667],
  ] as const) {
    test(`the Russian banner is at most 35% of the viewport's height at ${w}x${h}, both choices on one row, and nothing overflows`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, ru);
      const b = (await banner(page).boundingBox())!;
      expect(b.height).toBeLessThanOrEqual(h * 0.35 + 1);
      const [accept, reject] = [(await banner(page).locator('[data-consent-accept]').boundingBox())!, (await banner(page).locator('[data-consent-reject]').boundingBox())!];
      expect(Math.abs(accept.y - reject.y), 'one row').toBeLessThanOrEqual(1);
      expect(Math.abs(accept.height - reject.height), 'equal weight').toBeLessThanOrEqual(1);
      expect(accept.height).toBeGreaterThanOrEqual(24);
      // the whole text is on screen without scrolling inside the banner
      expect(await banner(page).evaluate((el) => el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    });
  }

  for (const [w, h] of VIEWPORTS) {
    for (const key of ['Tab', 'Shift+Tab'] as const) {
      test(`${key} never leaves a focused control under the banner at ${w}x${h}`, { tag: TAB_WALK }, async ({ page }) => {
        test.setTimeout(240_000); // every control of every page, each looked at after the page has settled
        await page.setViewportSize({ width: w, height: h });
        for (const path of pages) {
          await open(page, path);
          expect(await walk(page, key), path).toEqual([]);
        }
      });
    }
  }

  for (const [w, h] of [
    [375, 667],
    [1280, 800],
  ] as const) {
    test(`keyboard focus on a header control, mid-page, never scrolls the page at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, long);
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight / 3, behavior: 'instant' }));
      await settledScrollY(page);
      const controls = page.locator('header.dt-header, header.site-header').locator('a[href], button, summary').filter({ visible: true });
      expect(await controls.count(), 'the header has controls').toBeGreaterThan(0);
      await page.evaluate(() => {
        const w = window as unknown as { __bys: number };
        w.__bys = 0;
        const scrollBy = window.scrollBy.bind(window) as (...a: unknown[]) => void;
        window.scrollBy = ((...a: unknown[]) => {
          w.__bys++;
          scrollBy(...a);
        }) as typeof window.scrollBy;
      });
      for (const control of await controls.all()) {
        await page.keyboard.press('ArrowDown'); // a key that moves focus: the helper takes the next focus for the visitor's
        await control.focus();
        await settledScrollY(page);
        expect(await page.evaluate(() => (window as unknown as { __bys: number }).__bys), `a header control (${(await control.textContent())?.trim()}) is scrolled for`).toBe(0);
        await expect(control).toBeFocused();
      }
    });
  }

  test('positive control: without the focus helper the same walk does find controls under the banner', { tag: TAB_WALK }, async ({ page }) => {
    test.setTimeout(240_000);
    await page.setViewportSize({ width: 320, height: 568 });
    // the helper's only effect is window.scrollBy; the browser's own scroll-into-view leaves the control under the banner
    await page.addInitScript(() => {
      window.scrollBy = () => {};
    });
    let found = 0;
    for (const path of pages) {
      await open(page, path);
      found += (await walk(page, 'Tab')).length;
    }
    expect(found, 'the detector finds covered controls').toBeGreaterThan(0);
  });

  // A pointer press must reach click: focus that follows it may not scroll the page.
  async function press(page: Page, locator: Locator, gap: number, how: 'mouse' | 'tap' | 'held'): Promise<void> {
    const pos = await locator.evaluate((el, gap) => {
      el.scrollIntoView({ block: 'end', behavior: 'instant' });
      const bannerTop = (document.querySelector('[data-analytics-consent]') as HTMLElement).getBoundingClientRect().top;
      window.scrollBy({ top: el.getBoundingClientRect().bottom - (bannerTop + gap), behavior: 'instant' });
      (window as unknown as { __clicked: boolean }).__clicked = false;
      el.addEventListener('click', (e) => { (window as unknown as { __clicked: boolean }).__clicked = true; e.preventDefault(); }, { once: true });
      const r = el.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }, gap);
    const before = await settledScrollY(page);
    if (how === 'held') {
      // a press held for 700 ms: raw touch start, wait, touch end
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pos.x, y: pos.y }] });
      await page.waitForTimeout(700);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else if (how === 'tap') await page.touchscreen.tap(pos.x, pos.y);
    else await page.mouse.click(pos.x, pos.y);
    await page.waitForTimeout(150);
    expect(await page.evaluate(() => (window as unknown as { __clicked: boolean }).__clicked), 'the click fired').toBe(true);
    expect(await settledScrollY(page), 'the page did not jump').toBe(before);
  }

  test.describe('mouse click at 1280x800', () => {
    for (const gap of [-4, 6]) {
      test(`controls whose edge is ${gap < 0 ? '4 px above' : '6 px under'} the banner's edge still receive the click`, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 800 });
        for (const [path, pick] of near) {
          await open(page, path);
          await press(page, pick(page), gap, 'mouse');
        }
      });
    }
  });

  test.describe('touch at 375x667', () => {
    test.use({ hasTouch: true, viewport: { width: 375, height: 667 } });
    for (const gap of [-4, 6]) {
      for (const how of ['tap', 'held'] as const) {
        test(`controls whose edge is ${gap < 0 ? '4 px above' : '6 px under'} the banner's edge still receive the ${how === 'held' ? 'held (700 ms) ' : ''}tap`, async ({ page }) => {
          for (const [path, pick] of near) {
            await open(page, path);
            await press(page, pick(page), gap, how);
          }
        });
      }
    }
  });

  for (const [w, h] of VIEWPORTS) {
    test(`a first-visit choice does not scroll the page, releases the space and leaves no handler behind at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      for (const label of ['[data-consent-reject]', '[data-consent-accept]']) {
        await open(page, long);
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight / 2, behavior: 'instant' }));
        const before = await settledScrollY(page);
        expect(before).toBeGreaterThan(0);
        await banner(page).locator(label).click();
        await expect(banner(page)).toBeHidden();
        expect(await settledScrollY(page), 'no scroll after the choice').toBe(before);
        expect(await page.evaluate(() => document.activeElement?.tagName), 'focus goes to main').toBe('MAIN');
        expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--dt-consent-h')), 'the variable is gone').toBe('');
        expect(await page.evaluate(() => getComputedStyle(document.body).paddingBottom)).toBe('0px');
        // the focus helper is gone with the banner: keyboard focus on a control near the bottom edge scrolls nothing
        await page.keyboard.press('Shift');
        await page.evaluate(() => {
          const probe = document.createElement('button');
          probe.textContent = 'probe';
          probe.style.cssText = 'position:fixed;left:8px;bottom:20px;z-index:1';
          document.body.append(probe);
          probe.focus({ preventScroll: true });
        });
        expect(await settledScrollY(page), 'no handler left to scroll on focus').toBe(before);
        await page.evaluate(() => localStorage.clear());
      }
    });
  }

  /** Reopens the banner from the footer at the end of the page, scrolls back up, and chooses: focus returns to the footer control, far below. */
  async function reopenAndChoose(page: Page): Promise<{ before: number; after: number }> {
    await open(page, long);
    await banner(page).locator('[data-consent-reject]').click();
    await expect(banner(page)).toBeHidden();
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await page.getByRole('contentinfo').getByRole('button', { name: 'Analytics choices' }).click();
    await expect(banner(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
    const before = await settledScrollY(page);
    await banner(page).locator('[data-consent-accept]').click();
    await expect(banner(page)).toBeHidden();
    return { before, after: await settledScrollY(page) };
  }

  test('a choice on a banner reopened from the footer does not scroll the page either', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const { before, after } = await reopenAndChoose(page);
    expect(before).toBe(200);
    expect(after).toBe(before);
    expect(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'focus is back on the footer control').toMatch(/Analytics choices|Настройки аналитики/);
  });

  test('positive control: plain focus() after the choice does move the page, so the scroll assertion can fail', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    // the revert: focus without preventScroll
    await page.addInitScript(() => {
      const focus = HTMLElement.prototype.focus;
      HTMLElement.prototype.focus = function () {
        return focus.call(this);
      };
    });
    const { before, after } = await reopenAndChoose(page);
    expect(after, 'plain focus() scrolls to the footer control').not.toBe(before);
  });
}
