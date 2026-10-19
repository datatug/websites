/**
 * The Google Analytics 4 measurement IDs of the DataTug sites (property 544342519, "DataTug"). Plain .mjs so that
 * astro.config.mjs (which builds each site's Content-Security-Policy) and the pages read the same list.
 *
 * `null` means the site has no stream yet: no banner, no tag, no CSP change. Giving datatug.ai its stream later is ONE
 * edit: put the ID here (the founder creates a datatug.ai web stream in the GA property first).
 *
 * datatug.app: the Angular app and the /en, /ru landing are one origin and share this one stream.
 */
export const MEASUREMENT_IDS = {
  app: 'G-DESWRP39RY',
  io: 'G-KG408HDWJX',
  ai: null,
};

/** The sources Google Analytics needs in a Content-Security-Policy; empty for a site with no measurement ID. */
export function analyticsCsp(measurementId) {
  if (!measurementId) return { script: [], connect: [], img: [] };
  return {
    script: ['https://www.googletagmanager.com'],
    connect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com'],
    img: ['https://*.google-analytics.com', 'https://www.googletagmanager.com'],
  };
}

/**
 * Vite `build.assetsInlineLimit` for a site that carries the banner. Astro inlines a small bundled script into every page that
 * uses it; the consent script must stay an external file so that no page's HTML mentions Google, and so that the one file can
 * be audited (the dist tests do exactly that). Everything else keeps Vite's default limit (`undefined` = default).
 * @param {string} path
 * @returns {boolean | undefined}
 */
export function keepConsentScriptExternal(path) {
  return /AnalyticsBanner\.astro_astro_type_script/.test(path) ? false : undefined;
}
