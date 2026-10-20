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
    /** The browser scrolls a newly focused control into view AFTER the focus event, so the control is looked at again once it has. */
    requestAnimationFrame(callback: () => void): unknown;
  };
  doc: {
    addEventListener(type: string, listener: (event: { target: unknown }) => void, capture?: boolean): void;
    removeEventListener(type: string, listener: (event: { target: unknown }) => void, capture?: boolean): void;
  };
  /** Whether the banner is on screen right now: it steps aside (visibility:hidden) while a menu is open, and then covers nothing. */
  visible?: (banner: FocusBanner) => boolean;
  /** Other fixed or sticky chrome at the bottom of the page that is on screen right now (datatug.ai's `.dt-bar`): a control must clear it as well as the banner. */
  bottomChrome?: () => Rect[];
  /** The bottom edge of the sticky header, in viewport pixels (0 when there is none): a control must not be pushed up under it. */
  topChrome?: () => number;
}

/** Room left between a scrolled-clear control and the banner. */
export const CLEARANCE = 16;
/** Corrective scrolls allowed per focus (the first at the focus event, the rest as the browser's own scroll and the page's own motion settle). A page that keeps scrolling for its own reasons cannot make the helper fight it for ever. */
export const CORRECTIONS = 4;

export function keepFocusClear(banner: FocusBanner, { win, doc, visible, bottomChrome, topChrome }: FocusEnv): () => void {
  let pointer = false;
  // The control that last took focus, until the visitor does something else (a key, a press, the wheel): while it is the last, whatever the page does next (scroll, slide, rise) is followed by a look at it.
  let last: Partial<FocusBanner> | null = null;
  let left = 0;
  const pointerDown = (): void => {
    pointer = true;
    last = null;
  };
  const keyDown = (): void => {
    pointer = false;
    last = null;
  };
  const clear = (target: Partial<FocusBanner>): void => {
    if (pointer || typeof target.getBoundingClientRect !== 'function') return;
    if (banner.contains(target) || (visible && !visible(banner))) return;
    const rect = target.getBoundingClientRect();
    // the highest edge among what covers this control's columns: the banner, and any fixed bar beside it
    let limit = Infinity;
    for (const cover of [banner.getBoundingClientRect(), ...(bottomChrome?.() ?? [])]) {
      if (rect.right > cover.left && rect.left < cover.right) limit = Math.min(limit, cover.top - CLEARANCE);
    }
    const header = topChrome?.() ?? 0;
    const down = rect.bottom - limit; // least scroll that clears the covers (negative: room to spare)
    const up = rect.top - header; // most scroll that keeps the control's own top clear of the header
    // A control under the header is brought down below it; one under a cover is brought up above it; one taller than the room between them shows its top.
    const delta = down <= up ? Math.min(Math.max(0, down), up) : up;
    if (Math.abs(delta) < 1) return; // already clear (or a sub-pixel off: not worth a scroll)
    if (left <= 0) return;
    left--;
    win.scrollBy({ top: delta, behavior: 'instant' });
  };
  const focusIn = (event: { target: unknown }): void => {
    const target = event.target as Partial<FocusBanner> | null;
    if (!target) return;
    last = target;
    left = CORRECTIONS;
    clear(target);
    // The browser scrolls a newly focused control into view AFTER this event, and smoothly where the page asks for smooth scrolling (it ignores the banner either way, and a smooth scroll may start many frames later): look again two frames on, and again whenever the scroll or the page's own motion ends.
    win.requestAnimationFrame(() => win.requestAnimationFrame(() => last === target && clear(target)));
  };
  const scrollEnd = (): void => {
    if (last) clear(last);
  };
  // Cards that slide into place, a bar that rises: the page moves things after the scroll too, so the control is looked at when that settles too.
  const settled = scrollEnd;
  const wheel = (): void => {
    last = null; // the visitor's own scroll is theirs: not undone
  };
  doc.addEventListener('focusin', focusIn);
  doc.addEventListener('scrollend', scrollEnd, true);
  doc.addEventListener('transitionend', settled, true);
  doc.addEventListener('animationend', settled, true);
  doc.addEventListener('wheel', wheel, true);
  doc.addEventListener('pointerdown', pointerDown, true);
  doc.addEventListener('touchstart', pointerDown, true);
  doc.addEventListener('keydown', keyDown, true);
  return () => {
    last = null;
    doc.removeEventListener('focusin', focusIn);
    doc.removeEventListener('scrollend', scrollEnd, true);
    doc.removeEventListener('transitionend', settled, true);
    doc.removeEventListener('animationend', settled, true);
    doc.removeEventListener('wheel', wheel, true);
    doc.removeEventListener('pointerdown', pointerDown, true);
    doc.removeEventListener('touchstart', pointerDown, true);
    doc.removeEventListener('keydown', keyDown, true);
  };
}
