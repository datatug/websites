# datatug.ai

AI, data and meaning: the AI front door of the DataTug platform. A static
[Astro](https://astro.build) site in English and Russian, served by Cloudflare
Workers static assets (`datatug-ai`), built on `@datatug/site-kit`.

**Demo claims stay guarded.** Deploying the live demo build is a GitHub Actions run that
refuses to publish it before someone confirms, claim by claim, that the demo it
describes works. Search engines and AI crawlers may index the site by default. See
[Launch](#launch) and [Deploy](#deploy).

## Run it

```bash
pnpm install                        # once, from the repo root
pnpm --filter datatug-ai dev        # http://localhost:4331 (dev server)
pnpm --filter datatug-ai check      # astro check (types and diagnostics)
pnpm --filter datatug-ai build      # static output in apps/ai/dist
pnpm --filter datatug-ai serve:edge # serve dist the way production does (wrangler dev, :4331)
pnpm --filter datatug-ai test       # unit tests (dictionaries, plurals, modes, built output)
pnpm --filter datatug-ai test:e2e   # Playwright: builds, serves with wrangler dev, tests
pnpm --filter datatug-ai expect-build live indexable   # fails unless dist/ is that configuration
```

The unit tests that inspect `dist/` read the build mode from the **build output**
(`<meta name="datatug:demo">`, the robots meta tag, `_headers`), never from the
environment, so they check what was built. CI builds each configuration and states
which one it expects (`expect-build`).

## Build flags

All optional; copy `.env.example` to `.env` for local values.

| variable | default | effect |
| -------- | ------- | ------ |
| `PUBLIC_DEMO_LIVE` | **off** | **Off (default):** use the labelled on-page prototype while the DataTug.app `/demo` route and claims remain unverified. Set `true` only after launch verification; the setting changes the copy, link and feature status together. |
| `PUBLIC_DEMO_PROJECT_LIVE` | **off** (unset) | `true` or `1`: the live hand-off goes to the demo project's confirmation page, `${PUBLIC_DATATUG_APP_URL}/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat#msg=<encoded question>&lang=<locale>` (the question and language after `#`, so they never reach a server; no `scenario`). Without JavaScript the form's textarea is `msg` and it submits `…/start-chat?msg=<question>&lang=<locale>` in the query, because a form cannot fill a fragment; the app accepts both. **When `PUBLIC_DEMO_LIVE=true` and this variable is unset, the verified live build still targets `/demo`**; CI preserves that hand-off contract (`handoff-unset`). With the default fallback mode, the call to action opens the labelled prototype. No production workflow enables the project hand-off yet. |
| `PUBLIC_DATATUG_APP_URL` | `https://datatug.app` | the app's origin: where the hand-off goes, and the origin of the "App" and "Open DataTug" links (`<origin>/home`) (`http://localhost:4200` for a local web UI) |
| `PUBLIC_SITE_INDEXABLE` | **on** | **On (default):** search engines and AI crawlers may index the site. Set `false` or `0` to emit `X-Robots-Tag: noindex` on every response and a robots meta tag. |
| `PREVIEW_ROUTES` | off | `1` also builds the component example `/kit/ask-io/` (the composer themed with datatug.io's tokens). Never in production; CI builds it once to run the test that guards the reuse. |
| `GITHUB_TOKEN` | none | build only: avoids GitHub API rate limits when reading the star count and CLI version |

### The hand-off (live mode)

```
${PUBLIC_DATATUG_APP_URL}/demo?scenario=<id>&q=<encoded question>&lang=<locale>
```

(With `PUBLIC_DEMO_PROJECT_LIVE` set, the address is the project's `start-chat` page above instead and none of what follows applies: the question is `msg`, there is no scenario to infer.)

The contract with the `/demo` route (also written in `packages/site-kit/src/ask.ts`,
which is where `buildDemoUrl`, `askTarget` and `scenarioOf` live):

| parameter | |
| --------- | - |
| `q` | the question: always present, never empty (an empty question is refused on the page) |
| `lang` | the page's locale, `en` or `ru` |
| `scenario` | **with JavaScript:** the curated id (`countries-music-per-capita`, `jazz-artists`, `customer-artist-path`) or `custom` for an edited question. **Without JavaScript it is absent:** a plain form cannot know that the text was edited, so it submits only `q` and `lang`. |

So the receiving side must **infer the scenario from `q`** when `scenario` is absent:
the curated scenario whose question (in `lang`) equals `q` exactly after trimming,
otherwise custom. `scenarioOf` is that rule and the route can share it; a hand-off with
`scenario=custom` and the text of a curated question is not an error. One function
(`askTarget`) serves the server markup, the browser script and the tests.

For whoever builds `/demo`: the question arrives in a URL (so it reaches logs and
history), and a custom question means a GET would start a model run. The route needs
rate limits and should not execute a custom question without a click.

The composer reads top to bottom: the label and the three scenarios as **tabs** (a native
radio group: arrow keys move and select, editing the question by hand deselects them
without moving focus), the question, the button. Without JavaScript the tabs are not
shown (a static page cannot render another question per link), the question stays
editable and the form submits.

## Navigation

The header is datatug.ai's own (`nav` in `src/layouts/Page.astro`, the kit's `SiteHeader` `nav` prop): **Perimeter · Skills · App · Pricing · Get started**, the brand on the left. Pricing is datatug.app's pricing page (`PRICING_URL`); App is the app's start page; Get started is the home hero's copy-install call to action (`/#get-started`). The docs are in the footer and in contextual links, not in the header.

## Structure

| path | what |
| ---- | ---- |
| `locales.mjs` | the locale list: the single place it is declared |
| `src/i18n/locales/*.ts` | **all** page copy, one dictionary per locale. `en.ts` defines the `Dict` type every locale must satisfy |
| `src/i18n/grid-locale*.ts` | AG Grid's own text per locale (AG Grid ships no Russian, so `grid-locale-ru.ts` is ours) |
| `src/data/structure.ts` | language-neutral page skeleton: items, order, and which registry feature (status) each carries |
| `src/mock/*` | the data boundary: what is real, what is prototype. See `src/mock/README.md` |
| `src/components/sections/*` | one component per page section, in the order `HomePage.astro` lists them. `Ways.astro` is "Three ways to use DataTug with AI" (`#three-ways`, after the result, before the meaning section); its three ways, commands and features are `WAYS` in `src/data/structure.ts`, every status on it comes from the registry, and `datatug.io/ai/` links to its anchor |
| `src/components/SkillsPage.astro` | the skills page, `/skills/` and `/ru/skills/` (`src/pages/skills.astro`, `src/pages/[locale]/skills.astro`): how to install the DataTug plugin into a coding agent, which agents work, and every skill in the plugin with its status. It replaces datatug.io's `/ai/skills/`, which links here and becomes a 301 when this site is indexable (`apps/io/redirects.mjs`). The skills, their statuses and the evidence for each are `SKILLS` and `AGENTS` in `src/data/structure.ts`; the first way on the home page links to it |
| `src/components/PerimeterPage.astro` | the Perimeter page, `/perimeter/` and `/ru/perimeter/` (every locale): the three pillars (control access, mask sensitive fields, approve changes) with registry statuses, the labelled illustrative scenario (a customer cannot log in), what Perimeter can and cannot promise, and the call to action that copies the sentence for `/install-perimeter.md`. What works today follows datatug/backstage `docs/perimeter/capability-status.md`; the skeleton is `PERIMETER_PILLARS` and `PERIMETER_STORY` in `src/data/structure.ts` |
| `src/components/EtlPage.astro` | the ETL landing, `/etl/` and `/ru/etl/` (English and Russian only: `src/i18n/etl-page.ts`; the layout's `locales` keeps hreflang and the language switcher to those two, and `PARTIAL_PAGES` in `astro.config.mjs` does the same for the sitemap): "Build your ETL with your AI agent, on an open standard, with free tools". The body is the kit's `EtlLanding`, shared with datatug.app and datatug.io. The example on it (prompt, files, commands) runs as printed against `openflange` 0.0.1: `tests/unit/etl-example.test.mjs` runs it (with `openflange` on PATH or `OPENFLANGE_BIN`; CI installs the pinned pre-release and requires it) |
| `src/components/ArticlePage.astro` | the shell of an English-only article: breadcrumbs, title, lede, editorial note, contents, the body (slot) and related reading, with Article and BreadcrumbList JSON-LD (`Page`'s `jsonld` prop), a canonical on its own datatug.ai address and an English-only hreflang cluster (`PARTIAL_PAGES` in `astro.config.mjs` does the same for the sitemap). Today it renders `src/pages/learn/give-your-ai-agent-access-to-data.astro`, "How to give your AI agent access to data safely" (`/learn/give-your-ai-agent-access-to-data/`). The page text is the datatug.app learn article of datatug/websites#272, unchanged, and its links to datatug.app and datatug.io pages are absolute. Nothing on the site links to it yet; whether it is indexed is the site's `PUBLIC_SITE_INDEXABLE` flag. `tests/unit/article.test.mjs` and `tests/e2e/article.spec.ts` |
| `src/components/CopyPrompt.astro` | copy-to-agent: a button that copies the setup prompt, a visible version that preserves line breaks and works without JavaScript, a polite live region that confirms the copy, and a link to the guide. The home hero (`#get-started`), skills page and Perimeter page use it |
| `src/install/guides.ts`, `src/pages/install-*.md.ts` | the two agent install guides share the CLI and skills instructions. The skills setup request covers the required installs and reserves shell or unrelated changes for separate approval. The Perimeter guide asks before each change. Both serve `text/markdown; charset=utf-8` and draw statuses from the registry |
| `src/components/sections/Problems.astro` | the three AI problems right under the hero (`#ai-problems`): uncontrolled access (Perimeter), agents that do not understand the data (MeaningGraph + Skills), agents that struggle to investigate (Detective + Skills), then where they meet. `PROBLEMS` in `src/data/structure.ts` |
| `src/components/Flow.astro`, `Views.astro` | the hero's chain/graph and its three views of the answer (carousel on phones) |
| `src/scripts/*` | island runtime (trace, AG Grid and chart, meaning inspector, carousel) |
| `src/styles/art.css`, `public/img/` | section artwork; how it was made is in `image-prompts.md` |
| `src/previews/ask-io.astro` | reuse proof: the kit's composer themed with datatug.io tokens (`/kit/ask-io/`, built only with `PREVIEW_ROUTES=1`, noindex) |
| `src/lib/format.ts`, `src/lib/demo.ts` | `fmt` with ICU-style plurals (shared with the kit); the build switches |
| `astro.config.mjs` | also writes the edge rules into `dist/`: `_headers`, `_redirects`, per-locale `404.html` |
| `scripts/` | `make-og.mjs` (social cards), `make-images.mjs` (artwork), `screenshots.mjs` (visual QA), `post-deploy-smoke.mjs`, `expect-build.mjs` (CI: is `dist/` the configuration we think it is) |
| `src/scripts/art.ts` | releases the below-the-fold paintings when they near the viewport |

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

6. Plurals: every count next to a noun carries its own forms in the dictionary
   (`{n, plural, one {...} few {...} many {...} other {...}}`, chosen with
   `Intl.PluralRules`). A language needs the forms `Intl.PluralRules` reports for it
   (English: one, other; Russian: one, few, many, other); a test fails when one is missing.

No component changes. The unit tests fail until every key, list length and
placeholder matches English, and until no English prose is left on the built page.

### Honest statuses

Every capability claim is rendered through `<StatusPill feature="..." demoLive={...}>`,
which reads the typed registry in `packages/site-kit/src/features.ts`; the Status section
is generated from the same list, and a test compares every pill on the page with it.
`demoLive` is required (a type error without it): see the next section.
datatug.io uses only the kit's Ask composer (not the registry or the pills), so today this
guarantees consistency within datatug.ai only.

### The two modes

One switch, `PUBLIC_DEMO_LIVE`, drives the registry statuses, the copy and the links,
so the page cannot contradict itself. The registry gives three features a status that
depends on the switch (`whenDemoLive`): the anonymous web demo, cross-source joins in
the browser, and the inspectable investigation trace, which are **Available** when the
live demo is on and **In development** when it is off. Nothing else moves.

| | live (`PUBLIC_DEMO_LIVE=true`) | fallback (default; `PUBLIC_DEMO_LIVE=false`) |
| - | - | - |
| the demo and what it delivers | Available everywhere (pills, status list, Start section, closing section) | In development everywhere |
| "Ask DataTug" | hands off to DataTug.app `/demo` | opens the labelled prototype on the page |
| hero lede, meta description | "Answers across sources, with their evidence, work today." | "Answers across sources work today in the CLI. The evidence trail, shared meaning and memory are what we are building next." |
| the trace section | "Real and planned steps": real steps happened; steps that depend on features ahead keep their Planned tags | "Prototype" |

Whatever the demo does, these stay Planned or In development in **both** modes:
MeaningGraph integration and the learning loop, Jev decisions, the
UIBubbles runtime (the MCP web app), the AI assistants in the query builder and in schema discovery, automatic source discovery in DataTug through OVDB Directory, Incidentius, the planned safety controls,
sign-in to keep an investigation and cloning the demo
project. The live copy never claims them. Tests (`modes.test.mjs`, the dist tests and
the e2e suite, in both modes) fail if the registry and the copy tell different
stories, or if a "no sign-up" sentence appears where the registry says the demo is
not available.

The social card (`public/og/*.png`) is one image for both modes, so it claims nothing
that depends on the live demo.

### What is real on the page

- **Real:** the result grid and chart, the "what the real run did" panel and every
  number in the hero come from one recorded run of the demo
  (`packages/site-kit/src/demo/hero-demo-run.json`: the verbatim output of
  `scripts/run-hero-demo.sh --json` in datatug/datatug-demo-project, with its commit
  and tool versions). The CLI executed one saved TugQL query joining Chinook invoices,
  a country-alias table and a World Bank population snapshot. No model was called.
  The **run time** in the hero is the measured median of seven timed runs of that
  query, recorded in the same file (`timing`) and rendered from it; counts next to a
  noun take their grammatical form from the number (see Plurals).
- **Prototype:** the step-by-step investigation. Each step is marked "In the real
  run" or "Target behaviour", with the status of the feature it depends on. The
  step that shows the two sources spelling countries differently says what it is:
  a difference in the data the run read; the run itself compared nothing and the
  alias table bridges it.
- **Concept or illustrative:** the Geo.Country meaning node, the learning card, the
  Jev ranking, the Bubbles chat, the terminal and web windows. Each is labelled.

### Plurals

`fmt(template, vars, locale)` (`src/lib/format.ts`, from the kit) fills `{name}`
placeholders and chooses plural forms: `'{n, plural, one {country} other {countries}}'`.
Where a sentence can be written without a counted noun ("Steps: 7. In the real run: 4.")
it is, and where the noun carries the count, the dictionary carries its forms. The
recorded numbers are never typed into a dictionary (a test scans for them). Tests cover
0 to 1100 against an independent implementation of the Russian rule, and the exact
phrases the recorded run produces ("24 страны", "24 названия стран", "21 совпадает").

### Fonts, handwriting and images

**Fonts: one web font.** Manrope ExtraBold (800), self-hosted from Fontsource
(SIL OFL 1.1), in two files split by `unicode-range`: latin (13.6 kB, every page) and
cyrillic (7.6 kB, only where Cyrillic text appears). It sets the headlines, the wordmark
and the numbers. `font-display: swap` shows text at once in a metric-matched fallback
(Arial Bold scaled to Manrope's measurements, per script; `fallback-metrics.mjs` in the
kit derives the numbers), so the swap moves nothing. Everything else (body, buttons,
chips, the grid, cards) is the visitor's system UI font (`system-ui, -apple-system,
"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) and code is the system
monospace. Font bytes a visitor downloads: `/` 203 kB to 13 kB, `/ru/` 305 kB to 21 kB.
datatug.io keeps its own Verdana-based stack for now and can adopt the kit's headline
font later.

**Handwritten notes are not a font.** The phrases ("Ask in plain words", "when we know", ...)
are drawn as inline SVG outlines at **build time** by `packages/site-kit/src/handwriting.ts`:
it reads Caveat (SIL OFL 1.1; the font file is a build-time input and is never copied
into `dist/`), lays the dictionary string out with the font's own kerning and ligatures
and emits the glyph outlines as one path. It runs on every render, so a changed
dictionary string always gets its new drawing and nothing can go stale. The OFL allows
using what the font produces; the outlines are artwork, not font software. Each drawing
is `role="img"` with the phrase as its accessible name. The arrow is a separate,
decorative element.

**Images.** Every painting except the hero and the card paintings is **decorative**: it
illustrates the adjacent text and adds no information, so it has `alt=""` and is hidden
from assistive technology (`SectionArt`, the CSS-background sections, the closing scene).
The hero painting has a text alternative (a concise sentence in each language, in the
dictionary as `hero.artAlt`), because it is the page's key visual. So do the card
paintings (`CardArt`: the `/perimeter/` pillars and scenario, the home page's three
problems; `artAlt` next to each card's copy), because each pictures its card's idea. The social card's alt
text is `og.alt`. Below-the-fold CSS backgrounds (about 145 kB) are released by
`src/scripts/art.ts` a screen or two before they scroll in; without JavaScript they load
at once. Provenance and licensing of the artwork are in
[`image-prompts.md`](image-prompts.md#provenance-and-licensing): the paintings are
AI-generated originals styled after the project's own illustration, with the tool, model,
date and the prompts recorded.

## Launch

Honesty is a process guarantee here: the live build says the demo works, so nobody may
publish it until it does. To launch, in this order:

1. **Verify the demo.** Open DataTug.app `/demo` with no account and check each claim the
   live page makes (the deploy workflow lists them and asks you to confirm them):
   1. the three curated questions run (`countries-music-per-capita`, `jazz-artists`,
      `customer-artist-path`), in English and in Russian;
   2. an edited question (`scenario=custom`, and also no `scenario`: the receiver infers
      it from `q`) is received and shown, and does not crash;
   3. the answer is computed across Chinook and World Bank data **in the browser**;
   4. it is shown as a result grid **and** a chart;
   5. the investigation trace of the run is shown, step by step;
   6. none of this asks for sign-in.

   Not claimed, and still labelled Planned: sign-in to keep an investigation, cloning
   the demo project, managed AI in the web app (and everything listed under
   [The two modes](#the-two-modes)). If you want the page to claim more, change the
   registry and the copy together (`whenDemoLive`) and add the claim to this list and to
   the workflow.
2. **Attach the domain.** In Cloudflare, attach `datatug.ai` to the `datatug-ai` worker
   as a custom domain (the worker deliberately has no `workers.dev` address and no
   route in `wrangler.jsonc`).
3. **Run the workflow** (`Deploy datatug.ai`) with `demo_mode = live` and the confirmation
   ticked. `indexable` is on by default. It runs the guard, then check, build, `expect-build`
   and the tests, then deploys.
4. **Smoke test** the public site: `pnpm --filter datatug-ai smoke https://datatug.ai`
   (the script expects an indexable build by default and also checks the `datatug:demo` mode).
5. Keep the automatic main-push deployment in fallback demo mode until the
   live demo claims are verified. Changing that default requires a separate review
   of the build flags, guard and post-deploy smoke. Indexing stays on.

Until the live demo is ready, a push to `main` publishes the fallback build: the
page says the live demo is in development everywhere. Manual fallback dispatch
can redeploy the same mode. Production builds remain indexable.

## Deploy

Deploys go through GitHub Actions, the same way as the rest of the fleet
(`sneat-co/cicd` reusable `cf-deploy` workflow, org secret `CLOUDFLARE_API_TOKEN`):
`.github/workflows/deploy-ai.yml` deploys a fallback, indexable build on pushes to
`main` that change the AI app, shared site kit, workspace dependencies or this
workflow. Manual dispatch keeps the guarded live option; `indexable` defaults to true. Its three jobs are:
`guard` (refuses a manual live build without the confirmation), `verify` (type check,
the build with the flags being deployed, `expect-build`, unit tests) and `deploy`, which
needs both and checks the public site afterward. The project chat hand-off remains off
until that route is ready. The reusable workflow is pinned by commit SHA (`sneat-co/cicd` has no tags),
every job declares least-privilege `permissions`, and `.github/workflows/build.yml` runs
`actionlint` over all workflows.

`pnpm --filter datatug-ai deploy:cf` deploys from a machine with Cloudflare
credentials; prefer the workflow.

**Wrangler.** `wrangler` is `^4.145.0` (locked to 4.145.0), the newest release that
passes the workspace's 24-hour release-age gate; its `miniflare` (5.20260930.0-alpha)
passes it too, so `pnpm-workspace.yaml` carries **no** `minimumReleaseAgeExclude`.
Every recent wrangler 4.x depends on a 5.x alpha miniflare; there is no older stable
line worth pinning to for that. `wrangler deploy --dry-run` was run for both apps.

**datatug.io.** Its Cloudflare Workers Builds Git integration must be disconnected
**before the pull request that adds `deploy-io.yml` is merged** (see the repository README).
