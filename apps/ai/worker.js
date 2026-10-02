import { redirectLegacy, localizedNotFound } from '@sneat/astro/scripts/worker.mjs';

/**
 * datatug.ai edge: serve the static build, fold /en/ into the canonical root,
 * and serve a locale's own 404 page for misses under that locale.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const redirect = redirectLegacy(url, { sections: [], defaultLocale: 'en' });
    if (redirect) return redirect;
    const res = await env.ASSETS.fetch(request);
    return localizedNotFound(res, request, env, url, { locales: ['ru'] });
  },
};
