# @datatug/site-kit

The shared design system of datatug.io and datatug.ai. Private workspace package
(consumed as source; no build step).

- **Tokens** `styles/tokens.css`: light is the default on `:root`; dark is
  `[data-theme="dark"]` plus a `prefers-color-scheme` fallback. Mapped onto the
  `@sneat/astro` `--color-*` contract plus `--dt-*` extras (grid, graph node,
  provenance classes, terminal, code). A unit test keeps the two dark blocks
  identical.
- **No-flash theme** `ThemeScript.astro` (head) and `ThemeToggle.astro`
  (persists in `localStorage["dt-theme"]`).
- **Fonts** `styles/fonts.css`: self-hosted Fontsource variable fonts, latin and
  cyrillic: Source Serif 4 (display), Onest (UI), JetBrains Mono.
- **Components** `SiteLayout`, `SiteHeader` (cross-site doors, language switcher,
  GitHub mark and count, theme toggle), `SiteFooter`, `StatusPill`,
  `ProvenanceBadge`, `UiFrame`, `Section`/`SectionHead`, `GithubStar`,
  `StickyBar` (the persistent bottom treatment: leads with the demo, stars
  secondary, steps aside for the composer/CTA/footer, dismissible).
- **One source of truth for status** `features.ts`: the typed registry behind every
  `StatusPill`. Change a claim here, once.
- **Provenance classes** `provenance.ts`: eight classes, each with colour and shape.
- **AG Grid theme** `grid/theme.ts`: `createDatatugGridTheme()` (AG Grid v36
  Theming API, every colour a CSS variable so it follows light/dark with no JS),
  exported for datatug-apps to adopt.

```ts
import { createDatatugGridTheme } from '@datatug/site-kit/grid-theme';
createGrid(el, { theme: createDatatugGridTheme(), columnDefs, rowData });
```

Tests: `pnpm --filter @datatug/site-kit test`.
