# @datatug/site-kit

The shared design system of the DataTug sites. Private workspace package, consumed
as source (no build step). datatug.ai is built on it; datatug.io keeps its own
styles for now and uses the kit's Ask composer in its "Ask it in plain words" section
(`apps/io/src/components/home/AskDemo.astro`), and the kit's palette and type are taken from datatug.io so it can
adopt the kit without a change of identity.

`components/FeedbackWidget.astro` supplies product feedback on datatug.app, datatug.io (marketing and Starlight docs), and datatug.ai. All three use the verified DataTug product routing in `feedback/sites.mjs`, a stable `landing` screen, localized trigger labels, and English/Russian form selection. The host supplies no page URL, query, fragment or visitor identity. The deferred remote script creates its iframe only on opening; a failed download leaves no inert trigger or page-end reserve. The measured trigger reserve keeps final footer content reachable. The trigger rises above mobile consent and datatug.ai's measured persistent CTA when visible, and steps aside for mobile/docs menus. Checkout hand-offs on datatug.io explicitly disable feedback; its standalone 404 has no widget shell. App/AI CSP adds only the exact ImproveIt script/frame origin; IO keeps its existing header policy. Shared output tests and explicitly stubbed Playwright tests verify host integration; they do not prove live feedback submission.

- **Tokens** `styles/tokens.css`: the `@sneat/astro` `--color-*` contract plus
  `--dt-*` extras. Royal blue `#0865e9` on white, navy `#102047` ink. **Light is the
  default on a first visit whatever the OS prefers**; the navy palette is ONE block
  that serves both the dark theme (`[data-theme="dark"]`, only ever a visitor's
  choice) and the immersive navy sections of the light theme (`.dt-immersive`), so
  the two cannot drift. A unit test enforces both rules.
- **Type** `styles/fonts.css`: ONE web font, Manrope ExtraBold (800), self-hosted in two
  files split by `unicode-range` (latin 13.6 kB, cyrillic 7.6 kB, loaded only where
  Cyrillic appears) with a metric-matched fallback so the swap moves nothing. Body text and
  UI use the system UI stack (`--font-sans`), code the system monospace (`--font-mono`).
  datatug.io currently uses its own Verdana-based stack and can adopt the kit's headline
  font later. **Handwritten notes ship no font:** `handwriting.ts` draws a phrase as SVG
  outlines at build time from Caveat (SIL OFL 1.1, a build-time input only) and
  `HandText.astro` / `Note.astro` render it with the phrase as the accessible name. The
  kit therefore needs `fontkit` and `@fontsource/caveat` at build time (they are
  dependencies; nothing from them is shipped).
- **Theme** `ThemeScript.astro` (in `<head>`, no flash; also sets `html.js` so
  JavaScript-only controls can hide without it) and `ThemeToggle.astro` (persists in
  `localStorage["dt-theme"]`).
- **Components** `SiteLayout`, `SiteHeader`, `SiteFooter`, `Section` (`band`,
  `immersive`, an `art` slot), `SectionHead` (the gradient closing phrase),
  `UiFrame` (a product window), `StatusPill`, `ProvenanceBadge`, `Note` (the
  handwritten pointer), `GithubStar`, `StickyBar`, `LogoMark`.
- **Ask DataTug** `components/AskComposer.astro` with `ask.ts`: the question
  composer (scenario tabs, call to action, optional answer preview) and the single
  function that decides where it goes (`askTarget`). See below.
- **Platform strip** `components/PlatformStrip.astro` with `platform.ts`: "what DataTug is", the short block both
  sites show right after their hero (web app, terminal app, AI skills, MCP web app). One list of parts, links per site
  (`platformHref`), words in `strings.ts` (`platform`), statuses from the registry. A site passes `site`, `locale`,
  `demoLive` (and `appUrl`, `localeHref`, `containerClass`); a site that does not load the kit's stylesheet maps the kit's
  tokens onto its own on `.dt-platform` (see apps/io/src/styles/home-extras.css).
- **Films** `films.ts`: the record (YouTube id, title, length, description, poster size, upload day, language) of every film
  a site shows from the kit, each with its poster file name (`…_POSTER_FILE`; a new cut gets a new name, so no browser keeps the old poster):
  the Perimeter vision film (`PERIMETER_FILM`, all three home pages' Perimeter section), the AI-agents film (`AGENTS_FILM`, datatug.ai's hero
  and the Perimeter section on datatug.app and datatug.io), the "every stack" film (`EVERY_STACK_FILM`, datatug.app's data-sources section)
  and the 42-second Perimeter short film in English and Russian (`perimeterShortFilm(locale)`, first in datatug.app's Perimeter section, through
  the section's `shortPoster`). datatug.app's videos pages list them all (apps/app/src/data/videos.ts).
- **Perimeter section** `components/PerimeterSection.astro` with `films.ts`: the dedicated "DataTug Perimeter" section all three home
  pages show high on the page (founder 2026-11-04), built around the Perimeter vision film. Words in `strings.ts` (`perimeter`, all fourteen
  languages, the lede in each site's voice via `site`); status from the registry (`perimeter`: in development); a navy band that sets the
  tokens its status chip reads, so a site needs no mapping. A site passes `site`, `locale`, `demoLive`, `poster` (its own copy of the poster)
  and `containerClass`; datatug.app also passes `videosHref` and its EnOnly mark in the `videos-mark` slot. The film is English only: other
  languages say so.
- **Video thumb** `components/VideoThumb.astro`: a poster card that is a plain YouTube link without JavaScript and, with it, opens an
  overlay player from youtube-nocookie.com on click; nothing loads from YouTube before that. A host with a CSP must allow
  `frame-src https://www.youtube-nocookie.com` (datatug.app and datatug.ai do).
- **Messages** `format.ts`: `fmt(template, vars, locale)` fills `{name}` placeholders and
  chooses plural forms with `Intl.PluralRules` (`'{n, plural, one {...} few {...} other {...}}'`).
  Dictionary strings that put a count next to a noun carry their own forms.
- **The recorded demo run** `demo/`: the verbatim output of the hero demo script,
  typed (`COUNTRY_ROWS`, `HERO_RUN`, `perMillion`, `rankOf`). Every real number on
  the sites comes from here.
- **One source of truth for status** `features.ts`: the typed registry behind every
  `StatusPill`. Change a claim here, once. A few features carry a `whenDemoLive` status
  (what they are once the live demo exists); `statusOf(id, demoLive)` and
  `featuresWithStatus(status, demoLive)` give one answer for a whole page, and
  `<StatusPill feature=... demoLive={...}>` requires the flag.
- **Provenance classes** `provenance.ts`: eight classes, each with a colour and a shape.
- **AG Grid theme** `grid/theme.ts`: `createDatatugGridTheme()` (AG Grid v36 Theming
  API; every colour is a CSS variable, so it follows the theme with no JavaScript).

## Reusing the composer (datatug.io's "Ask it in plain words" section does)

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

Props: `appUrl`, `live`, `projectLive` (the host's `resolveProjectLive(import.meta.env.PUBLIC_DEMO_PROJECT_LIVE)`; off by
default; on, the form is a GET to `${appUrl}/project/github.com/datatug/datatug-demo-project/demo-project-1/start-chat` with the question in
`msg` (so without JavaScript it travels in the query; with JavaScript the script and the server-rendered links use
`…/start-chat#msg=…&lang=…`, the question after `#`) and no `scenario`; off, nothing in the built page changes), `previewHref` (where the call to action goes while the demo
is not live), `locale` (`en`, `ru`), `id` (unique prefix), `layout` (`split` puts the
answer beside the question on wide hosts, `stack` under it), `answer` (set `false`
when the host shows the answer elsewhere, as datatug.ai's hero does).

Themable variables: `--ask-bg`, `--ask-ink`, `--ask-dim`, `--ask-rule`, `--ask-chip`,
`--ask-go`, `--ask-go-ink`, `--ask-glow`, `--ask-error` (the composer; `--ask-chip` is the selected tab's fill);
`--ask-surface`, `--ask-line`, `--ask-text`, `--ask-muted`, `--ask-accent`,
`--ask-bar`, `--ask-warm`, `--ask-ok`, `--ask-shadow` (the answer card);
`--ask-radius`, `--ask-font-display`.

**A host embedding the composer must:**

1. **Set `PUBLIC_DEMO_LIVE` explicitly.** `resolveDemoLive(env)` returns the honest
   *fallback* (the prototype link, "the live demo is in development") when the variable is
   unset or blank, and so does the component when `live` is omitted. Both DataTug sites default to fallback mode until the DataTug.app demo route and its claims are verified. Set `PUBLIC_DEMO_LIVE=true` only for an explicitly verified live build.
2. **Copy the `.dt-js-only` rule** (the scenario tabs need JavaScript and are hidden
   without it) and set the `js` class on `<html>` early (one inline line):
   `html:not(.js) .dt-js-only { display: none !important; }`. A host that loads the kit's
   `base.css` and `ThemeScript` already has both; `apps/ai/src/previews/ask-io.astro` shows
   the minimal version.
3. **Set `vite.ssr.noExternal: ['@datatug/site-kit', '@sneat/astro']`** in `astro.config.mjs`
   (the kit is consumed as source, so Vite must bundle it).
4. Add `@datatug/site-kit` to its dependencies and set `--ask-*` from its palette (as the
   example does). Strings exist in English and Russian; datatug.io is English only, so
   nothing to translate. Suggested placement: directly under the datatug.io hero, before
   the feature sections, with `layout="split"`.

Behaviour: the label and the three scenarios share the title line (the scenarios are a
native radio group presented as tabs: one tab stop, arrow keys move and select, a visible
focus ring); selecting a tab replaces the question, editing the question by hand
deselects every tab without moving focus and the scenario becomes `custom`; the label and
tabs stack (the label above a full-width tab row) when the copy is long or the box is
narrow. Without JavaScript the tabs are hidden and the form submits `q` and `lang` only
(the hand-off contract is documented in `ask.ts`).

Checks and tests: `pnpm --filter @datatug/site-kit check` (astro check; CI runs it) and
`pnpm --filter @datatug/site-kit test`.

## Analytics consent (Google Analytics 4 behind a banner)

`src/analytics/` holds the whole mechanism; the contract is shared with the Angular app on datatug.app (`datatug/datatug-apps`), which reads and writes the same localStorage key (`datatug.analytics-consent.v1`, `granted` or `denied`) on the same origin.

- `sites.mjs`: the measurement ID of each site (`app`, `io`, `ai`: each site's stream in GA property 544342519) and the CSP sources Google needs. **A site with no ID has no banner, no tag, no script and no CSP change.** datatug.ai passes its ID to `SiteLayout`'s `analyticsId` (`apps/ai/src/layouts/Page.astro`), and the CSP in `apps/ai/astro.config.mjs` opens by itself; a site given `null` here ships none of it.
- `consent.ts`: the pure core (injected window, document and storage). No choice or `denied`: no request to Google. `granted`: Consent Mode default denied, update granted, `js`, `config` (no Google Signals, no ad personalisation, page address without query or fragment), then one `gtag.js` tag. Withdrawal: consent update denied, `ga-disable-<ID>`, `_ga` / `_ga_*` cookies deleted on the host and the parent domain. Other tabs follow through the `storage` event.
- `banner.ts`, `mount.ts`: the banner's behaviour and its wiring; `scripts/analytics-consent.ts` is the page script, bundled as an **external** file (Astro would inline a script this small into every page, and no page's HTML may mention Google: `keepConsentScriptExternal` in `sites.mjs` is the Vite `assetsInlineLimit` that prevents it; each site's `astro.config.mjs` sets it).
- `components/AnalyticsBanner.astro` (non-modal, bottom, hidden until the script shows it; renders nothing without an ID), `components/AnalyticsChoicesButton.astro` ("Analytics choices", for the footer and privacy notice section 6). Wording: `strings.ts`, `analytics`.
- Tests: `pnpm --filter @datatug/site-kit test:coverage` runs the unit tests of the analytics code with a 100% line, branch and function threshold.
