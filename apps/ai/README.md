# datatug.ai

AI, data and meaning: the AI front door of the DataTug platform. A static
[Astro](https://astro.build) site in English and Russian, served by Cloudflare
Workers static assets (`datatug-ai`), built on `@datatug/site-kit`.

**Not live yet.** Deploying is a manual GitHub Actions run that refuses to publish the
live hand-off before someone confirms the demo exists; the worker has no public address
until the domain is attached; and every response says `noindex` until the launch flag is
set. See [Deploy](#deploy).

## Run it

```bash
pnpm install                        # once, from the repo root
pnpm --filter datatug-ai dev        # http://localhost:4331 (dev server)
pnpm --filter datatug-ai check      # astro check (types and diagnostics)
pnpm --filter datatug-ai build      # static output in apps/ai/dist
pnpm --filter datatug-ai serve:edge # serve dist the way production does (wrangler dev, :4331)
pnpm --filter datatug-ai test       # unit tests (dictionaries, data, built output)
pnpm --filter datatug-ai test:e2e   # Playwright: builds, serves with wrangler dev, tests
```

## Build flags

All optional; copy `.env.example` to `.env` for local values.

| variable | default | effect |
| -------- | ------- | ------ |
| `PUBLIC_DEMO_LIVE` | **on** | **On (default):** "Ask DataTug" hands off to the demo in DataTug.app (below). **`false`:** the fallback while DataTug.app has no `/demo` route: every call to action opens the labelled prototype on the page (`#trace`) and the copy says the live demo is in development. |
| `PUBLIC_DATATUG_APP_URL` | `https://datatug.app` | where the hand-off goes (`http://localhost:4200` for a local web UI) |
| `PUBLIC_SITE_INDEXABLE` | off | **Off:** `X-Robots-Tag: noindex` on every response and a robots meta tag. Set `true` in the launch build. |
| `PREVIEW_ROUTES` | off | `1` also builds the design prototypes under `/directions/` with their photoreal artwork. Never in production. |
| `GITHUB_TOKEN` | none | build only: avoids GitHub API rate limits when reading the star count and CLI version |

### The hand-off (live mode)

```
${PUBLIC_DATATUG_APP_URL}/demo?scenario=<id>&q=<encoded question>&lang=<locale>
```

Scenario ids are the contract with the app: `countries-music-per-capita`,
`jazz-artists`, `customer-artist-path`; an edited question is sent as
`scenario=custom`. An empty question is refused on the page. Without JavaScript the
composer is a plain GET form to the same URL. The logic is one function
(`askTarget` in `@datatug/site-kit/ask`) shared by the server markup, the browser
script and the tests.

For whoever builds `/demo`: the question arrives in a URL (so it reaches logs and
history), and `scenario=custom` means a GET would start a model run. The route needs
rate limits and should not execute a custom question without a click.

## Structure

| path | what |
| ---- | ---- |
| `locales.mjs` | the locale list: the single place it is declared |
| `src/i18n/locales/*.ts` | **all** page copy, one dictionary per locale. `en.ts` defines the `Dict` type every locale must satisfy |
| `src/i18n/grid-locale*.ts` | AG Grid's own text per locale (AG Grid ships no Russian, so `grid-locale-ru.ts` is ours) |
| `src/data/structure.ts` | language-neutral page skeleton: items, order, and which registry feature (status) each carries |
| `src/mock/*` | the data boundary: what is real, what is prototype. See `src/mock/README.md` |
| `src/components/sections/*` | one component per page section, in the order `HomePage.astro` lists them |
| `src/components/Flow.astro`, `Views.astro` | the hero's chain/graph and its three views of the answer (carousel on phones) |
| `src/scripts/*` | island runtime (trace, AG Grid and chart, meaning inspector, carousel) |
| `src/styles/art.css`, `public/img/` | section artwork; how it was made is in `image-prompts.md` |
| `src/pages/kit/ask-io.astro` | reuse proof: the kit's composer themed with datatug.io tokens (not linked, noindex) |
| `src/previews/`, `preview/img/` | design prototypes, built only with `PREVIEW_ROUTES=1` |
| `astro.config.mjs` | also writes the edge rules into `dist/`: `_headers`, `_redirects`, per-locale `404.html` |
| `scripts/` | `make-og.mjs` (social cards), `make-images.mjs` (artwork), `screenshots.mjs` (visual QA), `post-deploy-smoke.mjs` |

### Adding a language

1. `locales.mjs`: add the code. Routes, hreflang, the sitemap, the language
   switcher, the `/xx/404.html` page and the tests follow from it.
2. `packages/site-kit/src/i18n.ts`: add it to `LANG_CATALOG`; and in
   `packages/site-kit/src/strings.ts` add the kit dictionary (chrome, statuses,
   feature names, the composer, country names).
3. `src/i18n/locales/<code>.ts`: the page dictionary (type `Dict`; it registers itself by file name, see
   `src/i18n/index.ts`. A locale without a dictionary fails the build; it never
   falls back to English silently.
4. `src/i18n/grid-locale-<code>.ts`, listed in `src/i18n/grid-locale.ts`
   (re-export AG Grid's `AG_GRID_LOCALE_*` when it has one).
5. `pnpm --filter datatug-ai og` to render the social card, and commit it.

No component changes. The unit tests fail until every key, list length and
placeholder matches English, and until no English prose is left on the built page.

### Honest statuses

Every capability claim is rendered through `<StatusPill feature="...">`, which reads
the typed registry in `packages/site-kit/src/features.ts`; the Status section is
generated from the same list, and a test compares every pill on the page with it.
datatug.io does not use the kit yet, so today this guarantees consistency within
datatug.ai only.

### What is real on the page

- **Real:** the result grid and chart, the "what the real run did" panel and every
  number in the hero come from one recorded run of the demo
  (`packages/site-kit/src/demo/hero-demo-run.json`: the verbatim output of
  `scripts/run-hero-demo.sh --json` in datatug/datatug-demo-projects, with its commit
  and tool versions). The CLI executed one saved DTQL query joining Chinook invoices,
  a country-alias table and a World Bank population snapshot. No model was called.
- **Prototype:** the step-by-step investigation. Each step is marked "In the real
  run" or "Target behaviour", with the status of the feature it depends on.
- **Concept or illustrative:** the Geo.Country meaning node, the learning card, the
  Jev ranking, the Bubbles chat, the terminal and web windows. Each is labelled.

## Deploy

Deploys go through GitHub Actions, the same way as the rest of the fleet
(`sneat-co/cicd` reusable `cf-deploy` workflow, org secret `CLOUDFLARE_API_TOKEN`):
`.github/workflows/deploy-ai.yml`, **manual only** (`workflow_dispatch`).

**The honesty guard.** The site is designed for a working live demo, and the default
build hands every visitor to `DataTug.app/demo`. That route does not exist yet, so the
default build must not be published before it does. This is enforced by process, in the
workflow: with `demo_mode = live` it refuses to run unless `demo_route_confirmed` is
ticked by the person deploying (an HTTP check cannot do this, because DataTug.app is a
single-page app and answers 200 for any path). To publish earlier, run it with
`demo_mode = fallback`.

To launch, in this order:

1. Make sure DataTug.app serves `/demo` (or choose `demo_mode = fallback`).
2. In Cloudflare, attach `datatug.ai` to the `datatug-ai` worker as a custom domain
   (the worker deliberately has no `workers.dev` address and no route in
   `wrangler.jsonc`).
3. Run the workflow with `indexable` ticked.
4. Then add the `push` trigger to `deploy-ai.yml` (as in `deploy-io.yml`) and the smoke
   command: `node scripts/post-deploy-smoke.mjs https://datatug.ai`.

`pnpm --filter datatug-ai deploy:cf` deploys from a machine with Cloudflare
credentials; prefer the workflow.
