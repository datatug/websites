/**
 * The banner's behaviour, apart from the page: which elements it drives is the caller's business (`scripts/analytics-consent.ts`
 * finds them in the DOM), so the logic runs under node:test with plain objects.
 *
 * The banner is non-modal and closes only on a choice. It is shown while there is no choice, and again whenever a visitor
 * reopens it from the footer or from the privacy notice; reopening changes nothing until they choose.
 */
import type { Consent } from './consent.ts';

export interface BannerElement {
  hidden: boolean;
  /** Always called with `preventScroll`: moving focus after a choice must not move the page. */
  focus(options?: { preventScroll: boolean }): void;
}
export interface ClickTarget extends BannerElement {
  addEventListener(type: 'click', listener: () => void): void;
}

export interface BannerParts {
  consent: Consent;
  banner: BannerElement;
  accept: ClickTarget;
  reject: ClickTarget;
  /** The "Analytics choices" buttons (footer, privacy notice). */
  reopeners: ClickTarget[];
  /** Where focus goes after a choice when no control opened the banner (the main landmark), so it does not fall back to the top of the page. */
  fallback?: { focus(): void } | null;
  /** Whether keyboard focus is inside the banner right now. */
  focusInside?: () => boolean;
  /** Called when the banner opens (true) or closes (false): whatever only matters while it is open (the focus helper, the reserved space) follows it. */
  onToggle?: (open: boolean) => void;
}

export function bindBanner({ consent, banner, accept, reject, reopeners, fallback, focusInside, onToggle }: BannerParts): void {
  let reopened = false;
  let opener: BannerElement | null = null;
  let choosing = false;
  let open = false;
  const sync = (): void => {
    banner.hidden = consent.choice() !== null && !reopened;
    if (open === banner.hidden) {
      open = !banner.hidden;
      onToggle?.(open);
    }
  };
  const choose = (pick: () => void): void => {
    choosing = true;
    try {
      pick();
    } finally {
      choosing = false; // also when pick() throws, or other tabs' choices would be ignored from here on
    }
    reopened = false;
    sync();
    // Back to the control that opened the banner, or to the main landmark when it showed itself: a keyboard visitor keeps their place and does not restart from the top of the page.
    if (opener) opener.focus({ preventScroll: true });
    else fallback?.focus();
    opener = null;
  };
  accept.addEventListener('click', () => choose(() => consent.accept()));
  reject.addEventListener('click', () => choose(() => consent.reject()));
  for (const button of reopeners) {
    button.addEventListener('click', () => {
      reopened = true;
      opener = button;
      sync();
      banner.focus({ preventScroll: true });
    });
  }
  // Another tab chose: this page follows.
  consent.subscribe(() => {
    if (choosing) return; // this page's own choice: `choose` handles focus
    const hadFocus = focusInside?.() ?? false;
    reopened = false;
    sync();
    // A keyboard visitor whose focus was in the banner would fall to <body> when it closes: same place as after their own choice.
    if (hadFocus && banner.hidden) {
      opener = null;
      fallback?.focus();
    }
  });
  sync();
}
