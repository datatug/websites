/**
 * Page runtime of the analytics banner (components/AnalyticsBanner.astro). It is a bundled external script, never inline
 * in the HTML, and it fetches gtag.js only after "Accept analytics".
 */
import { OPEN_MENUS } from '../analytics/menu.ts';
import { mountAnalytics, type PageRoot } from '../analytics/mount.ts';
import type { ConsentEnv } from '../analytics/consent.ts';
import type { FocusEnv } from '../analytics/focus.ts';
import type { ObserverConstructor } from '../analytics/reserve.ts';

/** The elements matching `selector` that are displayed and not hidden right now (a bar that has not slid in is `visibility:hidden`). */
const onScreen = (selector: string): HTMLElement[] =>
  [...document.querySelectorAll<HTMLElement>(selector)].filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');

mountAnalytics(document as unknown as PageRoot, {
  win: window as unknown as ConsentEnv['win'],
  doc: document as unknown as ConsentEnv['doc'],
  storage: () => window.localStorage,
}, {
  // the banner's height, for the padding that keeps the end of the page clear of it
  setReserve: (px) => document.documentElement.style.setProperty('--dt-consent-h', `${px}px`),
  clearReserve: () => document.documentElement.style.removeProperty('--dt-consent-h'),
  // while the banner is open, a control that takes keyboard focus under it is scrolled clear (analytics/focus.ts)
  focus: {
    win: window,
    doc: document as unknown as FocusEnv['doc'],
    // Fixed feedback and the AI site's persistent bar can sit above the banner: focused page controls clear all three.
    bottomChrome: () => onScreen('.dt-bar, [data-feedback-launcher]').map((el) => el.getBoundingClientRect()),
    // the sticky page header: a control is never scrolled up under it
    topChrome: () => Math.max(0, ...onScreen('header.dt-header, header.site-header').map((el) => el.getBoundingClientRect().bottom)),
    // The chrome's own controls are fixed where they are: never scroll the page for them.
    inChrome: (target) => (target as Element).closest?.('header.dt-header, header.site-header, .dt-bar, [data-feedback-launcher]') != null,
    visible: (banner) => getComputedStyle(banner as unknown as Element).visibility !== 'hidden',
  },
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
