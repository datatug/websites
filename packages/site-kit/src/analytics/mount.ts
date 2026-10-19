/**
 * Finds the banner in a page and wires it to the consent core. A page with no banner (a site with no measurement ID)
 * does nothing, and neither does a banner without an ID: no listeners, no storage read, no request.
 */
import { createConsent, type ConsentEnv } from './consent.ts';
import { bindBanner, type ClickTarget } from './banner.ts';

export interface BannerRoot extends ClickTarget {
  dataset: { measurementId?: string };
  querySelector(selector: string): ClickTarget | null;
}
export interface PageRoot {
  querySelector(selector: string): BannerRoot | null;
  querySelectorAll(selector: string): Iterable<ClickTarget>;
}

export function mountAnalytics(page: PageRoot, env: ConsentEnv): void {
  const banner = page.querySelector('[data-analytics-consent]');
  if (!banner) return;
  const consent = createConsent(banner.dataset.measurementId, env);
  const accept = banner.querySelector('[data-consent-accept]');
  const reject = banner.querySelector('[data-consent-reject]');
  if (!consent.enabled || !accept || !reject) return;
  consent.start();
  bindBanner({ consent, banner, accept, reject, reopeners: [...page.querySelectorAll('[data-analytics-reopen]')] });
}
