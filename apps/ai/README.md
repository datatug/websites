# datatug.ai

AI + data + meaning: the AI-specific front door of the DataTug platform. Static
[Astro](https://astro.build) site, served by a Cloudflare Worker (`datatug-ai`,
**not deployed yet**), built on `@datatug/site-kit`.

## Run it

```bash
pnpm install                       # once, from the repo root
pnpm --filter datatug-ai dev       # http://localhost:4331
pnpm --filter datatug-ai build     # static output in apps/ai/dist
pnpm --filter datatug-ai preview   # serve the built site on :4331
pnpm --filter datatug-ai check     # astro check (types + diagnostics)
pnpm --filter datatug-ai test      # unit tests (i18n parity, hand-off URL, data)
pnpm --filter datatug-ai test:e2e  # Playwright (starts/reuses the dev server on :4331)
```

### Where "Ask DataTug" goes

The hero composer hands the visitor to the live demo in DataTug.app:

```
${PUBLIC_DATATUG_APP_URL}/demo?scenario=<id>&q=<encoded question>
```

`PUBLIC_DATATUG_APP_URL` defaults to `https://datatug.app`. For local development
against a local DataTug Web UI copy `.env.example` to `.env` (it sets
`http://localhost:4200`). Scenario ids are the contract with the app:
`countries-music-per-capita`, `jazz-artists`, `customer-artist-path`; an edited
question is sent with `scenario=custom`. No account is involved. Without JS the
composer is a plain GET form to the same URL.

## Structure

| path | what |
| ---- | ---- |
| `src/i18n/locales/*.ts` | **all** copy, one dictionary per locale (`en` default, `ru`). `en.ts` defines the `Dict` type every locale must satisfy |
| `src/i18n/config.ts` | the locale list; routes are `/` (English) and `/<code>/` |
| `src/data/structure.ts` | language-neutral page skeleton: items, order, and which registry feature (status) each carries |
| `src/mock/*` | **mock-data boundary**, see `src/mock/README.md` |
| `src/components/sections/*` | one component per page section; islands: `Trace`, `Result`, `Meaning` |
| `src/scripts/*` | island runtime (composer, trace, AG Grid + chart, MeaningGraph inspector) |
| `worker.js`, `wrangler.jsonc` | Cloudflare Worker edge (static assets, `/en/` to `/`, localized 404) |
| `scripts/` | `screenshots.mjs` (visual QA), `make-og.mjs` (social cards), `post-deploy-smoke.mjs` |

### Adding a language

1. Add it to `LANG_CATALOG` in `packages/site-kit/src/i18n.ts` and add a chrome
   dictionary in `packages/site-kit/src/strings.ts`.
2. Add `src/i18n/locales/<code>.ts` (type `Dict`; the unit tests fail until every
   key, list length and placeholder matches English).
3. List the code in `src/i18n/config.ts` and `astro.config.mjs`, and in
   `worker.js` (`locales`).

No component or page changes. Routes, hreflang, the language switcher and the
sitemap follow.

### Honest statuses

Every capability claim is rendered through `<StatusPill feature="...">`, which
reads the typed registry in `packages/site-kit/src/features.ts`. Neither site may
write a status by hand, so datatug.io and datatug.ai cannot contradict each
other. The Status section of the page is generated from the same registry.

### Concept and prepared visuals

- Result grid + chart: **snapshot of the real demo result** (24 countries, Chinook
  sales joined to World Bank SP.POP.TOTL 2025).
- Trace facts (412 invoices, 24 alias rows: 21 exact + 3 matched by hand, 216
  World Bank rows, zero AI tokens, ~4 s) are from the same real run; the trace
  *view* is a prototype.
- MeaningGraph inspector, learning card, UIBubbles chat, terminal/web hand-off and
  the jazz and customer-path previews are prepared illustrations or concepts and
  are labelled so on the page.
