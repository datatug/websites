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
}

/** Room left between a scrolled-clear control and the banner. */
export const CLEARANCE = 16;

export function keepFocusClear(banner: FocusBanner, { win, doc, visible }: FocusEnv): () => void {
  let pointer = false;
  // The control that last took focus, until the visitor does something else (a key, a press, the wheel) or the scroll that focus started ends.
  let last: Partial<FocusBanner> | null = null;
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
    const bar = banner.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    if (rect.right <= bar.left || rect.left >= bar.right) return; // beside the card, not under it
    const excess = rect.bottom - (bar.top - CLEARANCE);
    if (excess <= 0) return;
    // Never push the control's own top out of view: a control taller than the room above the banner shows its top.
    win.scrollBy({ top: Math.max(0, Math.min(excess, rect.top)), behavior: 'instant' });
  };
  const focusIn = (event: { target: unknown }): void => {
    const target = event.target as Partial<FocusBanner> | null;
    if (!target) return;
    last = target;
    clear(target);
    // The browser scrolls a newly focused control into view AFTER this event, and smoothly where the page asks for smooth scrolling (it ignores the banner either way, and a smooth scroll may start many frames later): look again two frames on, and again when the scroll ends.
    win.requestAnimationFrame(() => win.requestAnimationFrame(() => last === target && clear(target)));
  };
  const scrollEnd = (): void => {
    const target = last;
    last = null; // once per focus
    if (target) clear(target);
  };
  const wheel = (): void => {
    last = null; // the visitor's own scroll is theirs: not undone
  };
  doc.addEventListener('focusin', focusIn);
  doc.addEventListener('scrollend', scrollEnd, true);
  doc.addEventListener('wheel', wheel, true);
  doc.addEventListener('pointerdown', pointerDown, true);
  doc.addEventListener('touchstart', pointerDown, true);
  doc.addEventListener('keydown', keyDown, true);
  return () => {
    last = null;
    doc.removeEventListener('focusin', focusIn);
    doc.removeEventListener('scrollend', scrollEnd, true);
    doc.removeEventListener('wheel', wheel, true);
    doc.removeEventListener('pointerdown', pointerDown, true);
    doc.removeEventListener('touchstart', pointerDown, true);
    doc.removeEventListener('keydown', keyDown, true);
  };
}
