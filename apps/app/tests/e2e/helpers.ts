import { expect, type Page } from '@playwright/test';
import { en as kitEn, ru as kitRu } from '@datatug/site-kit/strings';

/** Same defaults the site uses (packages/site-kit/src/ask.ts). */
export const APP_URL = (process.env.PUBLIC_DATATUG_APP_URL || 'https://datatug.app').replace(/\/+$/, '');
/** The fallback is the default until the live app demo is verified; set true/1 for the launch mode. */
export const LIVE = ['true', '1'].includes(process.env.PUBLIC_DEMO_LIVE ?? '');
/** The cutover configuration: indexable (no noindex header, no robots meta). Off until then. */
export const INDEXABLE = ['true', '1'].includes(process.env.PUBLIC_SITE_INDEXABLE ?? '');
/** PUBLIC_DEMO_PROJECT_LIVE: the hand-off goes to the demo project's start-chat page instead of /demo. */
export const PROJECT_LIVE = ['true', '1'].includes(process.env.PUBLIC_DEMO_PROJECT_LIVE ?? '');

export const LANGS = ['en', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
/** The two home pages. (`/` is the English one too: tests/e2e/site.spec.ts.) */
export const HOME: Record<Lang, string> = { en: '/en/', ru: '/ru/' };

const IDS = ['countries-music-per-capita', 'jazz-artists', 'customer-artist-path'] as const;
/** The three scenarios of the Ask section, in each language, as the kit words them. */
export const SCENARIOS = (lang: Lang) => IDS.map((id) => ({ id, q: (lang === 'ru' ? kitRu : kitEn).ask.scenarios[id].q, label: (lang === 'ru' ? kitRu : kitEn).ask.scenarios[id].label }));

export const START_CHAT_PATH = '/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat';
/** Where the hand-off lands, without its query or fragment. */
export const HANDOFF_PATH = PROJECT_LIVE ? START_CHAT_PATH : '/demo';
/** The name of the question field of the form and of the address: `msg` in the project hand-off, `q` on /demo. */
export const QUESTION_PARAM = PROJECT_LIVE ? 'msg' : 'q';
/** The parameters of a hand-off, in the order the kit writes them: `scenario` exists only on /demo. */
export const HANDOFF_PARAMS = PROJECT_LIVE ? ['msg', 'lang'] : ['scenario', 'q', 'lang'];
/** The address the hand-off must produce for a tab (`custom` for edited text); the project hand-off has no scenario and puts the question after `#`. */
export const handoffUrl = (id: string, q: string, lang: Lang) =>
  PROJECT_LIVE ? `${APP_URL}${START_CHAT_PATH}#${new URLSearchParams({ msg: q, lang })}` : `${APP_URL}/demo?scenario=${encodeURIComponent(id)}&q=${encodeURIComponent(q)}&lang=${lang}`;
/** Where the parameters of a captured hand-off are written (the no-JavaScript form cannot fill a fragment, so it uses the query). */
export const handoffRaw = (url: URL, via: 'script' | 'form' = 'script') => (PROJECT_LIVE && via === 'script' ? url.hash : url.search).slice(1);
export const handoffParams = (url: URL, via: 'script' | 'form' = 'script') => new URLSearchParams(handoffRaw(url, via));

/** Fails the test on any console error or uncaught exception. Call before navigating. */
export function failOnConsoleErrors(page: Page): () => void {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return () => expect(errors, 'console errors').toEqual([]);
}

/** In live mode the call to action leaves for DataTug.app. Intercept that navigation (the app is not part of this test) and return the address it ended on, fragment included. */
export async function captureHandoff(page: Page, act: () => Promise<void>): Promise<string> {
  await page.route(`${APP_URL}/**`, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>demo stub</title>' }));
  const req = page.waitForRequest((r) => r.url().startsWith(`${APP_URL}${HANDOFF_PATH}`));
  await act();
  await req;
  await page.waitForURL((u) => u.href.startsWith(`${APP_URL}${HANDOFF_PATH}`));
  return page.url();
}

export const overflowX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/**
 * What the document's scroll width cannot see. `<main>` clips its sections (`overflow: hidden`, home.css), so content that sticks out of
 * the viewport inside it never scrolls the page: it is just cut off. Two measures, both in pixels, both 0 on a sound page:
 *   mainClip   how far `<main>`'s content is wider than `<main>` itself;
 *   textOver   how far the right edge of the furthest-out text a visitor can read is past the viewport (and `textUnder`, the left edge before 0).
 * Text that is not meant to be read in place is skipped: the pictured interface (`role="img"`: its text is a drawing, and the builder window
 * scrolls sideways on purpose), decorative `aria-hidden` notes, the screen-reader-only descriptions, and anything not displayed. The `worst`
 * list names the offenders (the text and by how many pixels), so a failure says what is cut.
 */
export type ClipReport = { mainClip: number; textOver: number; textUnder: number; worst: string[] };
export const clippedInMain = (page: Page): Promise<ClipReport> =>
  page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const main = document.querySelector('main')!;
    const skip = '[role="img"], [aria-hidden="true"], .dt-ask__sr, .sr-only, [hidden], script, style, noscript';
    const found: { text: string; over: number; under: number }[] = [];
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = (node.textContent ?? '').replace(/\s+/g, ' ').trim();
      const el = node.parentElement;
      if (!text || !el || el.closest(skip)) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        if (r.width === 0 || r.height === 0) continue;
        found.push({ text: text.slice(0, 48), over: r.right - vw, under: -r.left });
      }
    }
    const round = (n: number) => Math.max(0, Math.round(n));
    const textOver = round(Math.max(0, ...found.map((f) => f.over)));
    const textUnder = round(Math.max(0, ...found.map((f) => f.under)));
    const worst = found.filter((f) => Math.round(f.over) > 0 || Math.round(f.under) > 0).sort((a, b) => b.over - a.over).slice(0, 6).map((f) => `"${f.text}" ${Math.round(Math.max(f.over, f.under))}px`);
    return { mainClip: round(main.scrollWidth - main.clientWidth), textOver, textUnder, worst };
  });

/** The assertion every overflow test makes: nothing scrolls the page, and nothing inside `<main>` is cut off either. */
export async function expectNoClipping(page: Page, what: string, known: KnownClip = {}) {
  // `known` is an upper bound for a defect that is already there and is being fixed elsewhere (see PRICING_KNOWN_CLIP in inner-pages.spec.ts): the page may be no worse than it, in any of the three measures
  const overflow = await overflowX(page);
  expect(overflow, `the page scrolls sideways ${what}${known.overflow ? ` (by more than the known ${known.overflow}px)` : ''}`).toBeLessThanOrEqual(known.overflow ?? 0);
  const clip = await clippedInMain(page);
  expect(clip.mainClip, `<main> is wider than its box ${what}: ${clip.worst.join('; ')}`).toBeLessThanOrEqual(known.mainClip ?? 0);
  expect(clip.textOver, `content is cut off inside <main> ${what}: ${clip.worst.join('; ')}`).toBeLessThanOrEqual(known.textOver ?? 0);
  expect(clip.textUnder, `content is cut off on the left inside <main> ${what}: ${clip.worst.join('; ')}`).toBe(0);
}
/** An upper bound, in pixels, for each measure of `expectNoClipping`; a measure left out must be 0. */
export type KnownClip = { overflow?: number; mainClip?: number; textOver?: number };

/** Scroll the whole page once so lazy images load and nothing is measured half-loaded. */
export const scrollThrough = (page: Page) =>
  page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    scrollTo(0, 0);
  });

/** Every font of the page replaced by DejaVu Sans (what a Linux runner falls back to) or Verdana, at 104%: wider on Cyrillic than either. */
export const WIDE_FONT = `@font-face { font-family: 'Wide'; src: local('DejaVu Sans'), local('Verdana'), local('Arial'); size-adjust: 104%; }
  @font-face { font-family: 'Wide'; font-weight: 700; src: local('DejaVu Sans Bold'), local('Verdana Bold'), local('Arial Bold'); size-adjust: 104%; }
  html, html *, html *::before, html *::after { font-family: 'Wide', sans-serif !important; }`;
