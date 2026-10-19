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
  focus(): void;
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
}

export function bindBanner({ consent, banner, accept, reject, reopeners }: BannerParts): void {
  let reopened = false;
  let opener: BannerElement | null = null;
  const sync = (): void => {
    banner.hidden = consent.choice() !== null && !reopened;
  };
  const choose = (pick: () => void): void => {
    pick();
    reopened = false;
    sync();
    // Back to the control that opened the banner, so a keyboard visitor does not lose their place.
    opener?.focus();
    opener = null;
  };
  accept.addEventListener('click', () => choose(() => consent.accept()));
  reject.addEventListener('click', () => choose(() => consent.reject()));
  for (const button of reopeners) {
    button.addEventListener('click', () => {
      reopened = true;
      opener = button;
      sync();
      banner.focus();
    });
  }
  // Another tab chose: this page follows.
  consent.subscribe(() => {
    reopened = false;
    sync();
  });
  sync();
}
