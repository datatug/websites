# datatug-io

The marketing and documentation site at [datatug.io](https://datatug.io), plus the SpecScore-managed specs that drive it.

> **No authentication.** This is a landing-only static site (Astro → Cloudflare). It has no login, no Firebase Auth, and no user accounts — nothing here is gated. The authenticated DataTug app lives separately at [datatug.app](https://datatug.app); `datatug.io` only links across to it (the `/apps/web` handoff). Accordingly, `datatug.io` is intentionally **not** in any Firebase project's Authorized domains.

<!-- dev-approach:v1 -->
## Our approach to development

We build with our own tooling:

- **[SpecScore](https://specscore.md)** — specify requirements as `SpecScore.md` artifacts
- **[SpecStudio](https://specscore.studio)** — author & manage specs across their lifecycle
- **[inGitDB](https://ingitdb.com)** — store structured data in Git where applicable
- **[DALgo](https://dalgo.io)** — data access layer for Go
- **[cover100.dev](https://cover100.dev)** — drive toward 100% test coverage
- **[DataTug](https://datatug.io)** — query & explore data
<!-- /dev-approach -->

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to dist/
npm run preview  # serve the built dist/ locally
npm run check    # astro check (TypeScript + Astro diagnostics)
```

The build emits 23 static pages (16 marketing routes + 6 docs pages + 404 + sitemap). Pagefind builds the `/docs/*` search index.

## What's in the site

### Marketing pages (plain Astro)

- `/` — Hero with the canonical primary CTA (install the DataTug skills plugin), three persona cards, capability strip, **Built With** strip, comparison teaser.
- `/ai` — Flagship AI page.
- `/ai/skills` — Dedicated skills-plugin install destination (canonical homepage CTA target).
- `/platform` — Capabilities overview.
- `/apps` + `/apps/cli` (TUI vs CLI-with-params, install snippets, command cards), `/apps/web` (datatug.app handoff), `/apps/ios`, `/apps/android` (coming-soon stubs).
- `/integrations` — MCP, JSON-RPC/HTTP, function-calling, AI-coding-agent skills plugins.
- `/compare` — Four-row differentiation table (vs BI, SQL assistants, ETL, AI chat DB tools).
- `/pricing` — Free / OSS in v1.
- `/built-with` — Cards with `we built this` badges for inGitDB, DALgo, SpecScore, Synchestra.
- `/blog` — Reserved route; one launch post in v1.
- `/privacy`, `/terms` — Legal placeholders required by App Store / Play Store listings.

### Docs (Starlight under `/docs/*`)

- Install, Quickstart, MCP setup, Skills plugin (Claude Code) setup, CLI reference stub.

### Layout

- Shared `MarketingLayout` with sticky header (active-route highlight) and 4-column footer (DataTug / Resources / Ecosystem / Legal).
- Plain CSS theme in `src/styles/global.css` (~140 lines, semantic class names: `.container`, `.section`, `.card`, `.cmp-table`, `.btn`, …). Dark theme, accent green `#3ddc91`.

## Stack

| Layer       | Choice                          | Notes                                                         |
|-------------|---------------------------------|---------------------------------------------------------------|
| Framework   | Astro 6                         | Static site, islands architecture                             |
| Docs theme  | Starlight 0.39                  | Mounted under `/docs/*` via nested `src/content/docs/docs/`   |
| Styling     | Plain CSS (Tailwind deferred)   | See TODO below                                                |
| Search      | Pagefind                        | Built automatically by Starlight at build time                |
| TypeScript  | strict                          | `npm run check` for diagnostics                               |

## Spec

The site's information architecture is defined as SpecScore artifacts:

- `spec/ideas/datatug-io-website-structure.md` — the approved Idea (HMW, Recommended Direction, MVP scope, alternatives, assumptions).
- `spec/features/website/` — parent Feature, one subfeature per root-level page (`home`, `ai` → `skills`, `platform`, `apps` → `cli`/`web`/`ios`/`android`, `integrations`, `compare`, `docs`, `pricing`, `built-with`, `blog`, `privacy`, `terms`).
- `specscore.yaml` — project root config.

Lint with `specscore spec lint`.

## TODO — Tailwind / Vite

Tailwind v4 was removed because `@tailwindcss/vite@4.x` is currently incompatible with Astro 6's Rolldown-Vite (build fails with `Missing field "tsconfigPaths" on BindingViteResolvePluginConfig.resolveOptions` from `oxcResolvePlugin`). The site uses plain CSS in `src/styles/global.css` for now.

Workarounds (any of):

1. Pin Astro to v5 + Starlight ≤ 0.37 + `@tailwindcss/vite@4` — works, but loses Astro 6.
2. Switch Tailwind to PostCSS (`@tailwindcss/postcss`) instead of the Vite plugin.
3. Use `@astrojs/tailwind` legacy integration with Tailwind v3.
4. Wait for `@tailwindcss/vite` to publish a Rolldown-Vite-compatible release.

When the upstream issue is fixed (or we adopt a workaround), reinstate Tailwind:

- `npm i -D @tailwindcss/vite tailwindcss`
- Re-add the `tailwindcss()` Vite plugin in `astro.config.mjs`.
- `@import 'tailwindcss';` at the top of `src/styles/global.css`.
- Replace the bespoke utility classes with Tailwind utilities.

Tracking links to add when filed:

- Astro Rolldown-Vite + `@tailwindcss/vite` compatibility issue
- Tailwind CSS v4 issue tracker
