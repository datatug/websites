# datatug-sites

Repository: `datatug/websites` (formerly `datatug/datatug-io`)

The DataTug web sites, as one pnpm workspace:

| package | what | local |
| ------- | ---- | ----- |
| `apps/io` | [datatug.io](https://datatug.io): the canonical product and docs site (Astro + Starlight), install scripts under `public/install` | `pnpm dev:io` (http://localhost:4321) |
| `apps/ai` | [datatug.ai](https://datatug.ai): AI + data + meaning, English and Russian, interactive islands | `pnpm dev:ai` (http://localhost:4331) |
| `apps/app` | [datatug.app](https://datatug.app)'s landing: DataTug's home page in English and Russian, served on the bare root, `/en/*`, `/ru/*` and `/static/*` beside the app (every other path, and the root with a query string, is the app's); `noindex` for now | `pnpm dev:app` (http://localhost:4350) |
| `packages/site-kit` | `@datatug/site-kit`: tokens (light and navy), fonts, shared Astro components, the reusable "Ask DataTug" composer, the recorded demo run, the feature-status registry, the AG Grid theme | |

```bash
pnpm install       # once
pnpm dev:io        # or: pnpm --filter datatug-io dev
pnpm dev:ai        # or: pnpm --filter datatug-ai dev
pnpm dev:app       # or: pnpm --filter datatug-app-landing dev
pnpm build         # builds all three apps
pnpm test          # unit tests of io, ai, the landing and the kit; add `pnpm --filter datatug-ai test:e2e` / `pnpm --filter datatug-io test:e2e` / `pnpm --filter datatug-app-landing test:e2e` for the browser tests
```

See [apps/ai/README.md](apps/ai/README.md), [apps/app/README.md](apps/app/README.md) and [packages/site-kit/README.md](packages/site-kit/README.md).

### Deploys

The three sites deploy to Cloudflare Workers static assets through GitHub Actions, using
the fleet's reusable workflow (`sneat-co/cicd/.github/workflows/cf-deploy.yml`) and the
org secret `CLOUDFLARE_API_TOKEN`. No deploy runs from a laptop or from Cloudflare's
own Git integration.

> The Cloudflare Workers Builds Git integration was disconnected on 2026-10-02; GitHub Actions is the only deploy path.

| site | workflow | when |
| ---- | -------- | ---- |
| datatug.io (`apps/io`, worker `datatug-io`) | `.github/workflows/deploy-io.yml` | every push to `main` that touches `apps/io`, `packages/site-kit` or the lockfile; or manually |
| datatug.ai (`apps/ai`, worker `datatug-ai`) | `.github/workflows/deploy-ai.yml` | **manually only**, until launch (see [apps/ai/README.md](apps/ai/README.md#deploy)) |
| datatug.app's landing (`apps/app`, worker `datatug-app-landing`, attached to the app's domain by path routes) | `.github/workflows/deploy-app.yml` | every push to `main` that touches `apps/app`, `packages/site-kit` (the pricing data and the checkout rules are in it) or the lockfile; or manually (see [apps/app/README.md](apps/app/README.md#deploy)) |

`.github/workflows/build.yml` checks, builds and tests the three sites and the kit on every
pull request and on `main`: type checks, builds, unit tests, `actionlint` over the
workflows, and the browser tests against the built datatug.ai in five configurations
(live demo, fallback, the indexable launch build, the hand-off to the project's start-chat page, and the component examples). The browser tests of
datatug.io (`apps/io/tests/e2e`: hero, the Ask section's hand-off, Incidentius, the sources strip,
no horizontal overflow at five widths in light and dark, axe) run against its built output in
the live and fallback demo modes, and with the hand-off to the project's `start-chat` page
(`PUBLIC_DEMO_PROJECT_LIVE`). Two more jobs guard that variable: `handoff-unset` builds both sites
without it and fails if their hand-off markup differs from the recording in
`packages/site-kit/test/fixtures/handoff-unset` (datatug.io deploys on every push to `main`, so a change
there is a change a visitor sees), and `handoff-project` builds with it set. Both
deploy workflows run check, build and test first and deploy only if they pass; datatug.io
then runs a post-deploy smoke test (the page, the docs, the installer script byte for
byte, a real 404). All third-party actions and the reusable deploy workflow are pinned by
commit SHA, and every job declares least-privilege `permissions`.

The landing of datatug.app (`apps/app/tests/e2e`: the home page in both languages, the language switcher, the old-link forwarder, no overflow at five widths in light and dark, axe, the headers, the 404 pages and the referrer policy) runs in the `e2e-app` job in four builds (fallback, live demo, the project chat, indexable); its hand-off markup is recorded with the other two sites' in `packages/site-kit/test/fixtures/handoff-unset`.

The pricing page's launch states (subscribe addresses set; the Founding offer closed; the VAT flag on) are rendered by a preview-only route (`/directions/pricing/<state>/`, `PREVIEW_ROUTES=1` builds only) and tested by the `e2e datatug.app landing (pricing states)` job (the page moved to datatug.app on 2026-10-09; `datatug.io/pricing/` is a temporary redirect to `https://datatug.app/en/pricing/`).

`datatug.io` is documented below (everything under "Quick start" and later now
lives in `apps/io`; commands run with `pnpm --filter datatug-io <script>`).

> **No authentication.** These are landing-only static sites (Astro to Cloudflare). They have no login, no Firebase Auth, and no user accounts: nothing here is gated. The authenticated DataTug app lives separately at [datatug.app](https://datatug.app); the sites only link across to it. Accordingly, `datatug.io` and `datatug.ai` are intentionally **not** in any Firebase project's Authorized domains.

<!-- dev-approach:v1 -->
## Our approach to development

We build with our own tooling:

- **[SpecsCore](https://specscore.org)** — specify requirements as `SpecsCore.md` artifacts
- **[SpecStudio](https://specscore.studio)** — author & manage specs across their lifecycle
- **[inGitDB](https://ingitdb.com)** — store structured data in Git where applicable
- **[DALgo](https://dalgo.io)** — data access layer for Go
- **[cover100.dev](https://cover100.dev)** — drive toward 100% test coverage
- **[DataTug](https://datatug.io)** — query & explore data
<!-- /dev-approach -->

## Quick start

```bash
pnpm install
pnpm --filter datatug-io dev      # http://localhost:4321
pnpm --filter datatug-io build    # static output to apps/io/dist/
pnpm --filter datatug-io preview  # serve the built dist/ locally
pnpm --filter datatug-io check    # astro check (TypeScript + Astro diagnostics)
```

The build emits 23 static pages (16 marketing routes + 6 docs pages + 404 + sitemap). Pagefind builds the `/docs/*` search index.

## What's in the site

### Marketing pages (plain Astro)

- `/` — Hero with the canonical primary CTA (install the DataTug skills plugin), three persona cards, capability strip, **Built With** strip, comparison teaser.
- `/ai` — Flagship AI page.
- `/ai/skills` — The skills-plugin install page. It has moved to <https://datatug.ai/skills/> (`apps/ai`): this page stays live with a pointer to it until datatug.ai is indexable, then becomes a 301 (`apps/io/redirects.mjs`, `SKILLS_MOVED_TO_AI`, off).
- `/platform` — Capabilities overview.
- `/apps` + `/apps/cli` (TUI vs CLI-with-params, install snippets, command cards), `/apps/web` (datatug.app handoff), `/apps/ios`, `/apps/android` (coming-soon stubs).
- `/integrations` — MCP, JSON-RPC/HTTP, function-calling, AI-coding-agent skills plugins.
- `/compare` — Four-row differentiation table (vs BI, SQL assistants, ETL, AI chat DB tools).
- `/pricing` — the plans (Free, Pro, Team, Business, Company, Enterprise), the Founding Customer offer and the Subscribe buttons; the CLI is free for personal and business use within the Free plan's limits; the AI skills are open source (MIT). Moved to `https://datatug.app/en/pricing/` on 2026-10-09 (`apps/app`); `/pricing` here redirects there (302, query string kept). Prices and subscribe addresses: `packages/site-kit/src/pricing/data.mjs`.
- `/built-with` — Cards with `we built this` badges for inGitDB, DALgo, SpecsCore, Synchestra.
- `/blog` — Reserved route; one launch post in v1.
- `/privacy`, `/terms` — Legal placeholders required by App Store / Play Store listings.

### Docs (Starlight under `/docs/*`)

- Install, Quickstart, MCP setup, Skills plugin (Claude Code) setup, CLI reference stub.

### Layout

- Shared `MarketingLayout` with sticky header (active-route highlight) and 4-column footer (DataTug / Resources / Ecosystem / Legal).
- Plain CSS theme in `apps/io/src/styles/global.css` (~140 lines, semantic class names: `.container`, `.section`, `.card`, `.cmp-table`, `.btn`, …). Dark theme, accent green `#3ddc91`.

## Stack

| Layer       | Choice                          | Notes                                                         |
|-------------|---------------------------------|---------------------------------------------------------------|
| Framework   | Astro 6                         | Static site, islands architecture                             |
| Docs theme  | Starlight 0.39                  | Mounted under `/docs/*` via nested `src/content/docs/docs/`   |
| Styling     | Plain CSS (Tailwind deferred)   | See TODO below                                                |
| Search      | Pagefind                        | Built automatically by Starlight at build time                |
| TypeScript  | strict                          | `npm run check` for diagnostics                               |

## Spec

The site's information architecture is defined as SpecsCore artifacts:

- `spec/ideas/datatug-domain-roles.md` — the Idea that gives each DataTug domain its job (it supersedes `spec/ideas/archived/datatug-io-website-structure.md`, the first structure of datatug.io).
- `spec/features/website/` — parent Feature, one subfeature per root-level page (`home`, `ai` → `skills`, `platform`, `apps` → `cli`/`web`/`ios`/`android`, `integrations`, `compare`, `docs`, `pricing`, `built-with`, `blog`, `privacy`, `terms`).
- `specscore.yaml` — project root config.

Lint with `specscore spec lint`.

## TODO — Tailwind / Vite

Tailwind v4 was removed because `@tailwindcss/vite@4.x` is currently incompatible with Astro 6's Rolldown-Vite (build fails with `Missing field "tsconfigPaths" on BindingViteResolvePluginConfig.resolveOptions` from `oxcResolvePlugin`). The site uses plain CSS in `apps/io/src/styles/global.css` for now.

Workarounds (any of):

1. Pin Astro to v5 + Starlight ≤ 0.37 + `@tailwindcss/vite@4` — works, but loses Astro 6.
2. Switch Tailwind to PostCSS (`@tailwindcss/postcss`) instead of the Vite plugin.
3. Use `@astrojs/tailwind` legacy integration with Tailwind v3.
4. Wait for `@tailwindcss/vite` to publish a Rolldown-Vite-compatible release.

When the upstream issue is fixed (or we adopt a workaround), reinstate Tailwind:

- `npm i -D @tailwindcss/vite tailwindcss`
- Re-add the `tailwindcss()` Vite plugin in `astro.config.mjs`.
- `@import 'tailwindcss';` at the top of `apps/io/src/styles/global.css`.
- Replace the bespoke utility classes with Tailwind utilities.

Tracking links to add when filed:

- Astro Rolldown-Vite + `@tailwindcss/vite` compatibility issue
- Tailwind CSS v4 issue tracker
