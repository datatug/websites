/**
 * Finds the banner in a page and wires it to the consent core. A page with no banner (a site with no measurement ID)
 * does nothing, and neither does a banner without an ID: no listeners, no storage read, no request.
 */
import { createConsent, type ConsentEnv } from './consent.ts';
import { bindBanner, type ClickTarget } from './banner.ts';
import { trackOpenMenu, type MenuWatch } from './menu.ts';
import { reserveBannerSpace, type Measurable, type ObserverConstructor } from './reserve.ts';

export interface BannerRoot extends ClickTarget, Measurable {
  dataset: { measurementId?: string };
  contains(node: unknown): boolean;
  querySelector(selector: string): ClickTarget | null;
}
export interface MainLandmark {
  focus(options?: { preventScroll: boolean }): void;
  hasAttribute(name: string): boolean;
  setAttribute(name: string, value: string): void;
}
export interface PageRoot {
  /** The focused element. */
  activeElement: unknown;
  querySelector(selector: string): (BannerRoot & MainLandmark) | null;
  querySelectorAll(selector: string): Iterable<ClickTarget>;
}

export interface Extras {
  /** Hands the banner's measured height to the page (`--dt-consent-h`). */
  setReserve: (px: number) => void;
  Observer?: ObserverConstructor;
  /** How to find the open menus of the page, so that the banner steps aside only while one is really on screen. */
  menu?: MenuWatch;
}

export function mountAnalytics(page: PageRoot, env: ConsentEnv, extras?: Extras): void {
  const banner = page.querySelector('[data-analytics-consent]');
  if (!banner) return;
  const consent = createConsent(banner.dataset.measurementId, env);
  const accept = banner.querySelector('[data-consent-accept]');
  const reject = banner.querySelector('[data-consent-reject]');
  if (!consent.enabled || !accept || !reject) return;
  consent.start();
  const reopeners = [...page.querySelectorAll('[data-analytics-reopen]')];
  // The "Analytics choices" buttons are rendered hidden: without JavaScript they would do nothing.
  for (const button of reopeners) button.hidden = false;
  const main = page.querySelector('main');
  const fallback = main
    ? {
        focus: () => {
          if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
          main.focus({ preventScroll: true });
        },
      }
    : null;
  bindBanner({ consent, banner, accept, reject, reopeners, fallback, focusInside: () => banner.contains(page.activeElement) });
  if (extras) reserveBannerSpace(banner, extras.setReserve, extras.Observer);
  if (extras?.menu) trackOpenMenu(extras.menu);
}
