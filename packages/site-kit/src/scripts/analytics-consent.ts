/**
 * Page runtime of the analytics banner (components/AnalyticsBanner.astro). It is a bundled external script, never inline
 * in the HTML, and it fetches gtag.js only after "Accept analytics".
 */
import { mountAnalytics, type PageRoot } from '../analytics/mount.ts';
import type { ConsentEnv } from '../analytics/consent.ts';

mountAnalytics(document as unknown as PageRoot, {
  win: window as unknown as ConsentEnv['win'],
  doc: document as unknown as ConsentEnv['doc'],
  storage: () => window.localStorage,
});

export {};
