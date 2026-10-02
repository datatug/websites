# @datatug/site-kit

The shared design system of the DataTug sites. Private workspace package, consumed
as source (no build step). datatug.ai is built on it; datatug.io keeps its own
styles for now, and the kit's palette and type are taken from datatug.io so it can
adopt the kit without a change of identity.

- **Tokens** `styles/tokens.css`: the `@sneat/astro` `--color-*` contract plus
  `--dt-*` extras. Royal blue `#0865e9` on white, navy `#102047` ink. **Light is the
  default on a first visit whatever the OS prefers**; the navy palette is ONE block
  that serves both the dark theme (`[data-theme="dark"]`, only ever a visitor's
  choice) and the immersive navy sections of the light theme (`.dt-immersive`), so
  the two cannot drift. A unit test enforces both rules.
- **Type** `styles/fonts.css`: self-hosted variable fonts with Latin and Cyrillic:
  Manrope (display, weight 800, tight tracking), Onest (text), JetBrains Mono (data),
  Caveat (handwritten notes).
- **Theme** `ThemeScript.astro` (in `<head>`, no flash; also sets `html.js` so
  JavaScript-only controls can hide without it) and `ThemeToggle.astro` (persists in
  `localStorage["dt-theme"]`).
- **Components** `SiteLayout`, `SiteHeader`, `SiteFooter`, `Section` (`band`,
  `immersive`, an `art` slot), `SectionHead` (the gradient closing phrase),
  `UiFrame` (a product window), `StatusPill`, `ProvenanceBadge`, `Note` (the
  handwritten pointer), `GithubStar`, `StickyBar`, `LogoMark`.
- **Ask DataTug** `components/AskComposer.astro` with `ask.ts`: the question
  composer (chips, call to action, optional answer preview) and the single function
  that decides where it goes (`askTarget`). See below.
- **The recorded demo run** `demo/`: the verbatim output of the hero demo script,
  typed (`COUNTRY_ROWS`, `HERO_RUN`, `perMillion`, `rankOf`). Every real number on
  the sites comes from here.
- **One source of truth for status** `features.ts`: the typed registry behind every
  `StatusPill`. Change a claim here, once.
- **Provenance classes** `provenance.ts`: eight classes, each with a colour and a shape.
- **AG Grid theme** `grid/theme.ts`: `createDatatugGridTheme()` (AG Grid v36 Theming
  API; every colour is a CSS variable, so it follows the theme with no JavaScript).

## Reusing the composer (for datatug.io's "AI live demo" section)

```astro
---
import AskComposer from '@datatug/site-kit/components/AskComposer.astro';
import { resolveAppUrl, resolveDemoLive } from '@datatug/site-kit/ask';
---
<div class="my-theme">
  <AskComposer
    appUrl={resolveAppUrl(import.meta.env.PUBLIC_DATATUG_APP_URL)}
    live={resolveDemoLive(import.meta.env.PUBLIC_DEMO_LIVE)}
    previewHref="https://datatug.ai/#trace"
    locale="en"
    id="io-ask"
  />
</div>
```

It imports nothing site-specific (a test enforces that) and needs none of the kit's
stylesheets: every colour reads an `--ask-*` custom property with a built-in
fallback, so a host sets a handful of variables on a wrapper. The working example is
`apps/ai/src/pages/kit/ask-io.astro`, which renders it with datatug.io's own
`--home-*` palette on a page that loads no kit CSS, and is covered by an e2e test.

Props: `appUrl`, `live`, `previewHref` (where the call to action goes while the demo
is not live), `locale` (`en`, `ru`), `id` (unique prefix), `layout` (`split` puts the
answer beside the question on wide hosts, `stack` under it), `answer` (set `false`
when the host shows the answer elsewhere, as datatug.ai's hero does).

Themable variables: `--ask-bg`, `--ask-ink`, `--ask-dim`, `--ask-rule`, `--ask-chip`,
`--ask-go`, `--ask-go-ink`, `--ask-glow`, `--ask-error` (the composer);
`--ask-surface`, `--ask-line`, `--ask-text`, `--ask-muted`, `--ask-accent`,
`--ask-bar`, `--ask-warm`, `--ask-ok`, `--ask-shadow` (the answer card);
`--ask-radius`, `--ask-font-display`.

What datatug.io needs to use it: add `@datatug/site-kit` to `apps/io`
dependencies, set `--ask-*` from its `--home-*` palette (as the example does), and
make sure `html` gets the `js` class early (one inline line) so the chips, which need
JavaScript, are hidden without it. Strings exist in English and Russian; datatug.io is
English only, so nothing to translate. Suggested placement: directly under the
datatug.io hero, before the feature sections, with `layout="split"`.

Tests: `pnpm --filter @datatug/site-kit test`.
