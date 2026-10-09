# datatug.app landing (`apps/app`)

The landing page of [datatug.app](https://datatug.app): DataTug's home page, in English and Russian, served **beside the app** on a
domain whose every other path belongs to the app. Package `datatug-app-landing`, Worker `datatug-app-landing`, static Astro output
on Cloudflare Workers static assets. It is step 1 of the plan in `spec/ideas/datatug-domain-roles.md`: the landing appears on `/en/*`,
`/ru/*` and `/static/*`, marked `noindex`, with the home page only. datatug.io and datatug.ai are not changed by it.

The page is datatug.io's home page (`apps/io/src/components/home`): same sections, same order, same look. Its components and styles are
**copied on purpose and for now**; the words moved out of the components into two dictionaries.

## Addresses

datatug.app is held by the app's own Worker (`datatug-apps`, repository `datatug/datatug-apps`), which answers **every** path with a page
and status 200. This site is a second Worker attached to the same zone by path routes, which Cloudflare answers before the Worker that
holds the domain.

| Address | What it is |
| ------- | ---------- |
| `/en/` | the English home page |
| `/ru/` | the Russian home page |
| `/` | the same English home page (`dist/index.html`), served by an exact route for the bare root; with a query string the root still reaches the app. See "The root" |
| `/en/404/`, `/ru/404/`, `404.html` | the not-found page in the site's style, with a link to the home page and to the app |
| `/static/*` | every file that is not an HTML page: the bundled scripts and styles (`build.assets: static/_astro`), the illustrations, the logo |
| `/robots.txt`, `/favicon.ico`, `/favicon.svg` | themselves, at the root |
| anything else | the app |

Nothing else is emitted at the root except `_headers`. `tests/unit/dist.test.mjs` fails if a non-HTML file lands outside `/static/`, if a
page appears anywhere else, and if any page or stylesheet links to a root-relative address other than this site's own (`/`, `/en/…`,
`/ru/…`, `/static/…`, the favicons) and the app's own routes (`/home`, `/login`, `/demo`, `/project/…`, `/subscribe`). That second rule
matters because a wrong link on datatug.app never shows up as broken: the app answers it with 200. For the same reason every link to a
page that is not this site's own is a **full address** (`https://datatug.io/…`); they are all in `src/links.ts`.

### The Worker and its routes (`wrangler.jsonc`)

```
datatug.app/en/*   datatug.app/ru/*   datatug.app/static/*          wildcard routes: any query string
datatug.app/en     datatug.app/ru                                     exact: redirect to /en/ and /ru/
datatug.app/robots.txt   datatug.app/favicon.ico   datatug.app/favicon.svg
```

`html_handling: auto-trailing-slash`, `not_found_handling: 404-page` (a miss under `/ru/` gets the Russian 404, anywhere else the English
one: `astro.config.mjs` copies each locale's 404 page to `<locale>/404.html`), `workers_dev: false`, `preview_urls: false`, no script.

### The root

Founder, 2026-10-09: "/en/ like fine and should be served on /". The bare `datatug.app/` is an exact route of this Worker and serves
`dist/index.html`, the English home page; `/` and `/en/` are one page, and it names `https://datatug.app/` as its canonical address on both.

A Cloudflare route pattern may end in `*` and may not contain a query string; a pattern without `*` matches only the exact address with
no query string. So `datatug.app/?utm_source=reddit` is not matched by the root's route and still reaches the app, which opens `/home`;
`datatug.app/*` would be the whole domain, the app's. A zone rule is to cover the root with a query string (the design and its fallbacks:
`spec/ideas/datatug-domain-roles.md`); it needs a token with the rule permissions.

To give the root back to the app: remove the `datatug.app/` entry from `wrangler.jsonc` and deploy. A route changed outside the
configuration is overwritten by the next deploy.

### How the landing and the app work together

* **Links into the app.** "Sign in" goes to `https://datatug.app/login`; "Get started", "Open app", the app card of the platform strip
  and the pricing summary's "Open DataTug" go to `https://datatug.app/home`, the app's start page. The two addresses are constants in the
  kit (`packages/site-kit/src/ecosystem.ts`: `APP_SIGN_IN_URL`, `APP_HOME_URL`). Until the app's start page moves to `/home` (step 2), `/home` is
  answered by the app's catch-all like any path.
* **Old links from the CLI.** Released CLI versions wrote links like `https://datatug.app/#project=github.com/owner/repo/path` and
  `https://datatug.app/#some-project-id` into users' README files, and those opened the app, which owned `/`. A small inline script on the
  home page (`HomePage.astro`) forwards an arrival at `/` (exactly) whose fragment names no element of the page to `/home` plus the same
  fragment. `/#explore` scrolls; `/en/#x` and `/ru/#x` never forward. Unit tests run the shipped script in a sandbox
  (`tests/unit/forwarder.test.mjs`), browser tests run it for real.
* **The referrer.** Every page declares `<meta name="referrer" content="same-origin">`, and `_headers` sends `Referrer-Policy: same-origin`
  (the two agree). A visitor who goes from the landing into the app, which is the same origin on datatug.app, arrives with the landing's
  full address in `document.referrer`; the app reads it to offer a "back to the site" link (it recognises `https://datatug.app/`, `/en…`
  and `/ru…`). Any other site gets no referrer at all, as datatug.io's `no-referrer` gave it. datatug.io's own pages keep `no-referrer`.
* **The Ask section** behaves as it does on datatug.io in production: unless `PUBLIC_DEMO_LIVE` is set the button is a plain link to
  `https://datatug.io/ai/`; with it set the hand-off goes to the app as the kit builds it (`/demo?scenario=…&q=…&lang=en|ru`, or the demo
  project's start-chat page with `PUBLIC_DEMO_PROJECT_LIVE`).

## Not indexed yet

Every page carries `<meta name="robots" content="noindex">` and every response `X-Robots-Tag: noindex` (`dist/_headers`) until a build sets
`PUBLIC_SITE_INDEXABLE=true` (or `1`); the 404 pages stay `noindex` whatever the build says. `robots.txt` is `User-agent: *` / `Allow: /`
with no `Sitemap:` line, so crawlers can read the `noindex`. There is no sitemap in this step. The canonical and `hreflang` tags are
written in `src/layouts/Layout.astro` (`@sneat/astro`'s `SeoHead` always writes a page's own path as canonical): `en` → `/`, `ru` → `/ru/`,
`x-default` → `/`.

## Languages

`locales.mjs` lists them (`en`, `ru`); `src/i18n/locales/en.ts` is the English dictionary and the type every other must satisfy
(`ru.ts`). Components hold no copy and `src/links.ts` holds every destination. The English is datatug.io's home page word for word (the
headline, "across your sources" and the rest were fixed by the founder on 2026-10-02). The Russian is written for a Russian reader, not
translated word for word: product names, commands and code (DataTug, DTQL, CLI, Chinook, Claude Code) stay as they are, and the wording
rules of datatug.ai's Russian pages apply (`исследование`, never `расследование`; `навыки`; `ИИ`, never `AI`, in prose). Tests: the
dictionaries have the same keys, list lengths and placeholders; every Russian prose string has Cyrillic; the built `/ru/` page has no
English prose.

**The pictured interface** (the product window in the hero, the visual query builder) follows datatug.ai's Russian page: interface text (tabs,
buttons, column headings, the chat message, the status lines) and the names of countries shown as labels are translated, and numbers are
written in the language's format (`1 204`, `320 421,18`); the data (Chinook's tables and columns, people's names), the code of the query
and product names keep the database's spelling. The one prose line inside the code, the comment that restates the question, is translated.

`src/styles/locale-ru.css` holds the only adjustments Russian needs on top of the shared styles: the headline (which never wraps) is set
smaller, the header folds into its menu at 950px instead of 850px, and the footer is one column below 360px (and its gap halves below 380px)
because «Конфиденциальность» is a single word of 160 to 170px that the two-column grid must fit. Below 380px `global.css` also tightens the
header's spacing, and below 360px it drops the tagline under the name: the switcher beside the menu button leaves a 320px header no spare room.

## Run and test

```bash
pnpm dev:app                                       # http://localhost:4350
pnpm --filter datatug-app-landing build            # dist/
pnpm --filter datatug-app-landing check            # astro check
pnpm --filter datatug-app-landing test             # unit tests: dictionaries, links, the dist rules, the forwarder, the Worker config, the smoke test
pnpm --filter datatug-app-landing expect-build fallback noindex   # fail unless dist/ is the build you think it is
pnpm --filter datatug-app-landing test:e2e         # Playwright: builds, serves with `wrangler dev` on :4351 and tests
PUBLIC_DEMO_LIVE=true pnpm --filter datatug-app-landing test:e2e                              # the live demo build
PUBLIC_DEMO_LIVE=true PUBLIC_DEMO_PROJECT_LIVE=true pnpm --filter datatug-app-landing test:e2e   # the hand-off to the project chat
PUBLIC_SITE_INDEXABLE=true pnpm --filter datatug-app-landing test:e2e                         # the build the cutover makes (no noindex)
```

The unit tests that read `dist/` take the build mode from the output, never from the environment. The browser tests cover both languages:
the home page renders, no horizontal overflow at 360, 390, 768, 1280 and 1440px in light and dark, **none at all** (no pixel of allowance) at 23 widths
from 320px up where a layout changes, and none at the narrow widths with every font forced wider (DejaVu Sans, which is what a Linux runner falls
back to when Verdana is missing, or Verdana, at 104%: the Mac's Verdana is a few percent narrower on Cyrillic and hides what CI shows), axe, the language switcher, the old-link forwarder, the headers, the 404 pages and the referrer. `wrangler dev` runs with
`--local-upstream landing.invalid`: the routes in `wrangler.jsonc` make it rewrite `datatug.app` in response headers to the local host,
which would change the Content-Security-Policy under test.

Ports: dev 4350, browser tests 4351 (4321, 4331, 4339, 4340, 4341 and 4473 belong to the other sites and tools).

## Build-time settings

All optional; the defaults are what production uses before the cutover.

| Variable | Effect |
| -------- | ------ |
| `PUBLIC_DEMO_LIVE` | unset (default): the Ask section's button is a plain link to `https://datatug.io/ai/` and every sentence about the demo says it is in development. `true` or `1`: it hands off to `${PUBLIC_DATATUG_APP_URL}/demo?scenario=…&q=…&lang=…` and the sentences say it is live. Set it only after the demo on DataTug.app has been verified. |
| `PUBLIC_DEMO_PROJECT_LIVE` | `true` or `1` (with the above): the hand-off goes to the demo project's `…/start-chat#msg=…&lang=…` page instead of `/demo`. Only a deploy workflow sets it. |
| `PUBLIC_DATATUG_APP_URL` | where the hand-off goes (default `https://datatug.app`; `http://localhost:4200` for a local app). It does not move "Sign in" or "Get started". |
| `PUBLIC_SITE_INDEXABLE` | `true` or `1`: drop `noindex` (meta tag and header). Default off. |

## Deploy

`.github/workflows/deploy-app.yml` deploys on every push to `main` that touches `apps/app`, `packages/site-kit`, datatug.io's pricing data
(`apps/io/src/data/pricing.mjs`, see below), the lockfile or the workflow, or manually. It runs check, build and test first, then the
fleet's reusable `cf-deploy` workflow (`sneat-co/cicd`, pinned by commit, the same one datatug.io uses) with `working-directory: apps/app`, then
the post-deploy smoke test. **The first deploy is what creates the routes** on the datatug.app zone, so it needs a token that may edit
Worker routes on that zone (`CLOUDFLARE_API_TOKEN`); if it is refused the first deploy fails at that step.

`scripts/post-deploy-smoke.mjs <origin>` checks both halves of the shared domain: `/en/` is HTML with the English headline and the `noindex`
header, `/ru/` has Cyrillic text, `/en` redirects to `/en/`, a hashed file of the build under `/static/` is not HTML, `/robots.txt` is text,
`/favicon.svg` an image, `/en/no-such-page/` a 404; and the app is still the app: `/my` has the app's root element
(`<sneat-datatug-root>`) and `/__/firebase/init.json` is JSON. `--root-is-landing` additionally requires `/` and `/?utm_source=smoke` to be
the English home page; the workflow does **not** pass it yet (the root is the app's until the zone rule exists). `--indexable` is for a
build that sets `PUBLIC_SITE_INDEXABLE`.

## What is shared and what is copied

* From `packages/site-kit` (as datatug.io does): the platform strip (`site="app"`: the app card opens `/home`, the other three leave for
  datatug.io and datatug.ai), the pricing summary, the Ask composer, the status pills, the Russian strings of all of them. Three optional
  props were added to the pricing summary (`appHref`, `pricingHref`, `actionsLabel`), with defaults that leave datatug.io's and datatug.ai's built output byte for byte as it was.
* From `@sneat/astro`: the language switcher and the i18n helpers (`createI18n`, with the default locale prefixed).
* Copied from `apps/io`: the home components and styles, the header and footer, the credit to DALgo, `global.css` (only the parts the home
  page uses), the illustrations and images the page shows (`public/static/`). datatug.io keeps its home page, untouched, until a later step.
* **Not copied:** the plans and prices. `src/data/pricing.mjs` re-exports datatug.io's module (`apps/io/src/data/pricing.mjs`), the way
  datatug.ai's home page imports it, so there is one source; a unit test pins that it is the same object.
* Known: `favicon.svg` and `favicon.ico` are the ones datatug.io ships today (Astro's default mark). They are the files the routes serve; replace
  them with a DataTug mark when one exists.

## Not here yet

The inner pages (pricing, terms, privacy, compare, ways to use, the knowledge graph), the sitemap, the root rewrite rule, the `www` redirect, the
indexable build and any change on datatug.io or in the app: the later steps of `spec/ideas/datatug-domain-roles.md`.
