/**
 * Focus not obscured (WCAG 2.4.11): while the banner is open, a control that takes KEYBOARD focus under it is scrolled clear of
 * it. `scroll-padding-bottom` alone does not do this.
 *
 * Only keyboard-initiated focus is moved. Scrolling between a press and its click would swallow the click, so focus that follows
 * a pointer or touch press is left alone. The flag has no timer (a press held for longer than any timer would be swallowed) and
 * clears on the next key press, which starts every keyboard-driven focus (Tab, Shift+Tab, arrows). Controls inside the banner are
 * never moved. The listeners exist only while the banner is open: `keepFocusClear` returns the function that removes them.
 */
export interface Rect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  height: number;
}
export interface FocusBanner {
  getBoundingClientRect(): Rect;
  contains(node: unknown): boolean;
}
export interface FocusEnv {
  win: {
    scrollBy(options: { top: number; behavior: 'instant' }): void;
    /** The browser scrolls a newly focused control into view AFTER the focus event (smoothly, where the page asks for it), so the control is watched frame by frame for a while. */
    requestAnimationFrame(callback: () => void): unknown;
    innerHeight: number;
    scrollY: number;
  };
  doc: {
    addEventListener(type: string, listener: (event: { target: unknown; key?: string }) => void, capture?: boolean): void;
    removeEventListener(type: string, listener: (event: { target: unknown; key?: string }) => void, capture?: boolean): void;
  };
  /** Whether the banner is on screen right now: it steps aside (visibility:hidden) while a menu is open, and then covers nothing. */
  visible?: (banner: FocusBanner) => boolean;
  /** Other fixed or sticky chrome at the bottom of the page that is on screen right now (datatug.ai's `.dt-bar`): a control must clear it as well as the banner. */
  bottomChrome?: () => Rect[];
  /** The bottom edge of the sticky header, in viewport pixels (0 when there is none): a control must not be pushed up under it. */
  topChrome?: () => number;
  /** Whether a control belongs to that chrome itself (a header link, the bar's own buttons): it is fixed where it is, so it is never scrolled for. */
  inChrome?: (target: unknown) => boolean;
}

/** Room left between a scrolled-clear control and what covers it. */
export const CLEARANCE = 16;
/** Corrective scrolls per focus. Content that moves with the scroll itself (datatug.ai's scroll-linked cards) never holds still, so a push can never be final there: eight are enough for every control that does settle (the focus scroll of the browser, a card sliding in) and for the scroll-linked cards to land clear of the header. */
export const CORRECTIONS = 8;
/** Frames a focused control is watched for at most (about three seconds): a smooth scroll the browser starts, cards that slide into place. */
export const WATCH_FRAMES = 180;
/** Frames the control must hold still, after the helper has looked, before the watch ends. */
export const SETTLE_FRAMES = 20;

export function keepFocusClear(banner: FocusBanner, { win, doc, visible, bottomChrome, topChrome, inChrome }: FocusEnv): () => void {
  let pointer = false;
  // Whether the last key was one that moves focus (Tab, the arrows, Home, End, Page Up and Down): focus that follows Enter or Space is a page script's, after a scroll of its own, and is left alone.
  let navigating = false;
  // The control being watched: until the visitor does something else (a key, a press, the wheel) or focus moves on.
  let last: unknown = null;
  // The scroll position before the last correction: when the next look finds it unchanged, the page cannot scroll that way (at its top or its end, or the control is sticky) and the helper stops pushing.
  let from: number | null = null;
  let left = 0;
  const pointerDown = (): void => {
    pointer = true;
    last = null;
  };
  const keyDown = (event: { key?: string }): void => {
    pointer = false;
    navigating = /^(Tab|Arrow(Up|Down|Left|Right)|Home|End|Page(Up|Down))$/.test(event.key ?? '');
    last = null;
  };
  const wheel = (): void => {
    last = null; // the visitor's own scroll is theirs
  };
  const clear = (target: FocusBanner): void => {
    if (pointer || banner.contains(target) || (visible && !visible(banner))) return;
    const rect = target.getBoundingClientRect();
    // the highest edge among what covers this control's columns: the banner, any fixed bar beside it, and the bottom of the window
    let limit = win.innerHeight;
    for (const cover of [banner.getBoundingClientRect(), ...(bottomChrome?.() ?? [])]) {
      if (rect.right > cover.left && rect.left < cover.right) limit = Math.min(limit, cover.top - CLEARANCE);
    }
    const header = topChrome?.() ?? 0;
    const down = rect.bottom - limit; // least scroll that clears the covers (negative: room to spare)
    const up = rect.top - header; // most scroll that keeps the control's own top clear of the header
    // A control under the header is brought down below it; one under a cover is brought up above it; one taller than the room between them shows its top.
    const delta = down <= up ? Math.min(Math.max(0, down), up) : up;
    if (Math.abs(delta) < 1) return; // already clear (or a sub-pixel off: not worth a scroll)
    if (left <= 0 || from === win.scrollY) return; // out of pushes, or the last one moved nothing
    left--;
    from = win.scrollY;
    win.scrollBy({ top: delta, behavior: 'instant' });
  };
  const watch = (target: FocusBanner): void => {
    let frames = 0;
    let still = 0;
    let seen = '';
    const step = (): void => {
      if (last !== target) return; // the visitor acted, or focus moved on
      clear(target);
      const r = target.getBoundingClientRect();
      const now = `${r.top}|${r.bottom}`;
      still = now === seen ? still + 1 : 0;
      seen = now;
      if (++frames < WATCH_FRAMES && still < SETTLE_FRAMES) win.requestAnimationFrame(step);
    };
    win.requestAnimationFrame(step);
  };
  const focusIn = (event: { target: unknown }): void => {
    const target = event.target as FocusBanner | null;
    last = null;
    // Only focus a key moved, onto something that scrolls with the page: not the chrome itself.
    if (!navigating || !target || typeof target.getBoundingClientRect !== 'function' || inChrome?.(target)) return;
    last = target;
    from = null;
    left = CORRECTIONS;
    clear(target);
    watch(target);
  };
  doc.addEventListener('focusin', focusIn);
  doc.addEventListener('wheel', wheel, true);
  doc.addEventListener('pointerdown', pointerDown, true);
  doc.addEventListener('touchstart', pointerDown, true);
  doc.addEventListener('keydown', keyDown, true);
  return () => {
    last = null;
    doc.removeEventListener('focusin', focusIn);
    doc.removeEventListener('wheel', wheel, true);
    doc.removeEventListener('pointerdown', pointerDown, true);
    doc.removeEventListener('touchstart', pointerDown, true);
    doc.removeEventListener('keydown', keyDown, true);
  };
}
