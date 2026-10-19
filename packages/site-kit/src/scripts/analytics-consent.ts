/**
 * Page runtime of the analytics banner (components/AnalyticsBanner.astro). It is a bundled external script, never inline
 * in the HTML, and it fetches gtag.js only after "Accept analytics".
 */
import { OPEN_MENUS } from '../analytics/menu.ts';
import { mountAnalytics, type PageRoot } from '../analytics/mount.ts';
import type { ConsentEnv } from '../analytics/consent.ts';
import type { ObserverConstructor } from '../analytics/reserve.ts';

mountAnalytics(document as unknown as PageRoot, {
  win: window as unknown as ConsentEnv['win'],
  doc: document as unknown as ConsentEnv['doc'],
  storage: () => window.localStorage,
}, {
  // the banner's height, for the padding that keeps the end of the page clear of it
  setReserve: (px) => document.documentElement.style.setProperty('--dt-consent-h', `${px}px`),
  Observer: (globalThis as { ResizeObserver?: ObserverConstructor }).ResizeObserver,
  // The banner steps aside (data-dt-menu-shown on <html>, see AnalyticsBanner.astro) only while a mobile menu is on screen: a menu left open across a resize past its breakpoint is not.
  menu: {
    panels: () => document.querySelectorAll(OPEN_MENUS),
    setShown: (shown) => document.documentElement.toggleAttribute('data-dt-menu-shown', shown),
    onChange: (refresh) => {
      window.addEventListener('resize', refresh);
      new MutationObserver(refresh).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['open', 'data-open'] });
    },
  },
});

export {};
