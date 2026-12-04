# datatug.app landing (`apps/app`)

The landing page of [datatug.app](https://datatug.app): DataTug's home page, in English and Russian, served **beside the app** on a
domain whose every other path belongs to the app. Package `datatug-app-landing`, Worker `datatug-app-landing`, static Astro output
on Cloudflare Workers static assets. It is step 1 of the plan in `spec/ideas/datatug-domain-roles.md`: the landing appears on the bare root, `/en/*`,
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
| `/en/demo/`, `/ru/demo/` | the demo's landing page (founder 2026-10-24): what the public demo is, what is inside, why it may matter, and a big "Open the live demo" button to the app's short opening address `https://datatug.app/demo/start`. English and Russian only (`src/i18n/demo-page.ts`, `src/components/demo/DemoPage.astro`). See "The demo" |
| `/demo` | bare (no query string): a **302 to `/en/demo/`**, by an exact route of this Worker (`datatug.app/demo`) and `dist/_redirects`. `/demo?…` (the sites' hand-off), `/demo/start` and every other `/demo/…` are the app's |
| `/en/etl/`, `/ru/etl/` | the ETL landing (founder 2026-12-03): "a visual builder and out-of-the-box runner for ETL". English and Russian only (`src/i18n/etl-page.ts`); the body is the kit's `EtlLanding`, shared with datatug.ai's `/etl/` and datatug.io's `/en/etl/`, and cross-linked with them and with the three OpenFlange `/etl/` pages. Statuses come from the registry (`etl-pipelines` available since DataTug CLI v0.162.0, `pipeline-designer` in development); the diagram is marked as a design sketch. The home page carries one section (`#etl`) and the footer one link; other languages are given the English page, marked as English |
| `/en/solutions/`, `/en/solutions/<slug>/` | the five problem-first solution landings (strategy brief of 2026-11-06, Workstream C): Safe Data Access, Incident Investigation, Data Understanding, Data Exploration & Sharing, Data Quality & Monitoring, and their overview with the Solution Graph and the illustrative order 11045 narrative. One data file (`src/content/solutions.ts`), one template (`src/pages/en/solutions/[slug].astro`); every step's status comes from the kit's feature registry. English only like the other inner pages; the English home page links them from "What do you need to do?" under the hero, every footer from «Solutions» (marked English on the other languages). Served by the existing `datatug.app/en/*` route |
| `/en/404/`, `/ru/404/`, `404.html` | the not-found page in the site's style, with a link to the home page and to the app |
| `/static/*` | every file that is not an HTML page: the bundled scripts and styles (`build.assets: static/_astro`), the illustrations, the logo |
| `/get-cli`, `/get-cli.ps1` | the CLI install scripts (`public/get-cli`, `public/get-cli.ps1`), `text/plain`, never indexed, each an exact route: `curl -fsSL https://datatug.app/get-cli \| sh`, `irm https://datatug.app/get-cli.ps1 \| iex`. **The root is their one canonical home and `public/` the one source** (founder decision, 2026-11-04; it replaces the decision of 2026-10-15 that made `/install/get-cli` canonical): `/install/get-cli` and `/install/get-cli.ps1` here and datatug.io/install/get-cli and get-cli.ps1 (`apps/io/redirects.mjs`) are permanent 301 redirects to these addresses, each one hop, and no other site carries a copy |
| `/run-cli`, `/run-cli.ps1` | copy-paste runners (`public/run-cli`, `public/run-cli.ps1`), `text/plain`, never indexed, each an exact route: they find the CLI (PATH, then the installer's directory), install or update it through `get-cli`/`get-cli.ps1` when it is missing or older than `DATATUG_MIN_VERSION` (set at the top of each script), then run it with the given arguments: `curl -fsSL https://datatug.app/run-cli \| sh -s -- ui --deep-link 'https://datatug.app/project/...'`, `& ([scriptblock]::Create((irm https://datatug.app/run-cli.ps1))) ui --deep-link 'https://datatug.app/project/...'` |
| `/install/*` | the installers' previous home: `/install/get-cli` and `/install/get-cli.ps1` are permanent 301 redirects to `/get-cli` and `/get-cli.ps1` (`dist/_redirects`; `curl -L` and `irm` follow them, so commands already copied keep working); any other miss under `/install/` is the plain-text 404 of `public/install/404.html` (the nearest `404.html` answers it), not the HTML page |
| `/robots.txt`, `/favicon.ico`, `/favicon.svg` | themselves, at the root |
| anything else | the app |

Nothing else is emitted at the root except `_headers`, `_redirects` and the four CLI scripts. `tests/unit/dist.test.mjs` fails if a non-HTML file lands outside `/static/`, if a
page appears anywhere else, and if any page or stylesheet links to a root-relative address other than this site's own (`/`, `/en/…`,
`/ru/…`, `/static/…`, the favicons) and the app's own routes (`/home`, `/login`, `/demo/start` and `/demo?…`, `/project/…`, `/subscribe`). That second rule
matters because a wrong link on datatug.app never shows up as broken: the app answers it with 200. For the same reason every link to a
page that is not this site's own is a **full address** (`https://datatug.io/…`); they are all in `src/links.ts`.

### The Worker and its routes (`wrangler.jsonc`)

```
datatug.app/en/*   datatug.app/ru/*   datatug.app/static/*          wildcard routes: any query string
datatug.app/en     datatug.app/ru                                     exact: redirect to /en/ and /ru/
datatug.app/install/*   datatug.app/robots.txt   datatug.app/favicon.ico   datatug.app/favicon.svg
datatug.app/get-cli  datatug.app/get-cli.ps1  datatug.app/run-cli  datatug.app/run-cli.ps1   exact: the CLI scripts
datatug.app/demo                                                     exact: bare /demo only, redirected to /en/demo/ (dist/_redirects)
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

To give the root back to the app, **in one commit, two edits** (nothing else; `tests/unit/deploy.test.mjs` needs no edit, see below):

1. remove the `datatug.app/` entry from `routes` in `wrangler.jsonc`;
2. remove `--bare-root-is-landing` from `smoke-command` in `.github/workflows/deploy-app.yml`.

Then merge: the deploy overwrites the zone's routes with the configured ones (Cloudflare's Wrangler docs: "If you change your routes in the dashboard, Wrangler will
override them in the next deploy"), and the smoke test, which now expects the app on `/`, is red if the route survived. The unit tests check that the two agree
instead of freezing one state: `tests/unit/deploy.test.mjs` pins the eight routes that are always there, accepts `datatug.app/` as present or absent, and requires
`--bare-root-is-landing` in the smoke command exactly when the route is present (so the verify job fails if only one of the two edits is made). The query-string flags
(`--root-is-landing`, `--root-fallback`, `--locale-slash`, `--pages-redirects`, `--www`, `--demo`) are allowed either way. If a zone rule also serves the root
(`root` or `root-fallback`, see "Zone rules" below), remove it too (`node scripts/zone-rules.mjs remove root`, or `root-fallback`) and drop its smoke flag (`--root-is-landing` or
`--root-fallback`) in that commit, or the smoke test goes red on `/?utm_source=smoke`. Or revert the commit that added the route. A route changed outside the
configuration is overwritten by the next deploy.

## Zone rules

Cloudflare cannot match a query string in a Worker route, so what the routes cannot do is done by **zone rules**, declared in `scripts/zone-rules.mjs` (design and
fallbacks: `spec/ideas/datatug-domain-roles.md`). Nothing runs them in CI; a person runs them with `CLOUDFLARE_API_TOKEN` in the environment, and the deploy workflow turns
on the matching smoke flag in the same change.

| Group | Rule | Smoke flag |
| ----- | ---- | ---------- |
| `root` | rewrite `datatug.app/` to `/en/`, query string kept, address bar unchanged | `--root-is-landing` |
| `root-fallback` | redirect `/` with a query string to `/en/`, query string kept; used instead of `root` when the probe fails, never together | `--root-fallback` |
| `locale-slash` | redirect `/en` and `/ru` to `/en/` and `/ru/`, query string kept | `--locale-slash` |
| `pages` | redirect `/terms`, `/privacy`, `/compare`, `/pricing` (with or without the slash) to `/en/<page>/`, query string kept; the list is `PAGES` in `scripts/zone-config.mjs` (`'pricing'` joined it when the pricing page moved here; `/pricing/return` stays the app's, because a rule matches the exact path only). **Apply it only after the inner pages are live** (Task 5 of the plan): today `/terms`, `/privacy` and `/compare` are the app's and answer 200, and `/en/<page>/` is a 404, so the script refuses (it requests each target and wants the landing's own page, status 200); the smoke flag checks the same | `--pages-redirects` |
| `www` | redirect `www.datatug.app` to `datatug.app`, path and query string kept, **and** a proxied `www` DNS record; created and removed together | `--www` |
| `demo` | redirect `demo.datatug.app` (any path) to `https://datatug.app/demo/start` (the app's short opening address; it was `/demo` until 2026-10-24, when bare `/demo` became the demo page: re-run `apply demo` to move a live rule, it is updated in place), query string kept, **temporary (302)**, **and** a proxied `demo` DNS record; created and removed together. Replaces the Worker `datatug-demo-redirect` (the account is at the Free plan's 100 Workers) | `--demo` |

```bash
node scripts/zone-rules.mjs show [--by-hand]     # what exists, what would be created, the difference (--by-hand: the dashboard fields, no token needed)
node scripts/zone-rules.mjs probe [--dry-run]    # is a rewritten path matched against Worker routes? exit 0: apply `root`; exit 10: the landing did not answer within 180 s
node scripts/zone-rules.mjs apply <group> [--dry-run]     # one group per run
node scripts/zone-rules.mjs remove <group> [--dry-run]
```

**The order of a first live run** (each step is read before the next is taken; the script has never run against the live zone, and none of this is automatic):

1. `show`: expect "no ruleset for this phase yet" twice and the `www` record missing.
2. `probe --dry-run`, then `probe`, then **`show` again**: it must not list `probe:rewrite` (the probe takes its rule out and reads the zone back, and says so; if it ever says the rule is still there, run `remove probe`). Press Ctrl-C once at most and wait; closing the terminal is the same as Ctrl-C. If the verdict is "the landing did not answer within 180 s", run the probe once more before choosing `root-fallback`: that verdict is a timer, not an observation (the app answers that path before any rule exists, and Cloudflare gives no bound for a rule reaching the edge). `--probe-seconds N` changes the wait.
3. **One group per `apply`, each with `--dry-run` first**: `apply root --dry-run`, `apply root` (or `root-fallback` if the probe says so), then `locale-slash`, then `www`. After each, run the smoke test **by hand** with that group's flag (`node scripts/post-deploy-smoke.mjs https://datatug.app --bare-root-is-landing --root-is-landing --attempts 3`, with `--root-fallback`, `--locale-slash`, `--www` for the others, keeping the flags of the groups already applied), and only when it passes put the flag into `smoke-command` in `deploy-app.yml`, in the change that lands it. After `apply www`, `show` must say the `www:redirect` rule and the record are both there (or both missing: the script undoes a half).
4. `demo` (added after the first run, which applied the others): `apply demo --dry-run`, `apply demo`, `show` (the `demo:redirect` rule and the `demo.datatug.app` record both there), then the smoke test by hand with `--demo` added to the flags already in `smoke-command`, and only when it passes add `--demo` to `smoke-command` in `deploy-app.yml`.
5. `pages` last, and only after the inner pages (Task 5 of the plan) are deployed: the script refuses before that (see its row).
6. **After every `remove`, run `show`.** `remove` ends by reading the zone back and says what is there, and exits non-zero if a rule of the group is still in it, but the roll-back of the root is the one to look at yourself.

The script marks its rules with the description prefix `datatug-app-zone-rules:` and touches no other rule or record; `apply` is idempotent; a refusal ("request is not
authorized") names the token permission that is missing, and an invalid token is reported as such. A `www` DNS record's comment is within the Free plan's 100 characters, and the record is recognised by its comment's prefix only. All redirects are permanent (301), through one constant (`REDIRECT_STATUS`), except `demo:redirect`, which is temporary (302, `DEMO_REDIRECT_STATUS`): the demo's entry address may still move, and a browser keeps a 301 for good. Its tests run the real code against a
fake Cloudflare (`tests/unit/zone-rules.test.mjs`). The script has never run against the live zone: its first live use is the probe.

### Analytics

Google Analytics 4 (stream `G-DESWRP39RY`, shared with the app: datatug.app is one origin) sits behind a consent banner; the mechanism, its contract and the wording are in `packages/site-kit/src/analytics/` (see the kit's README). On this site: every page carries the banner (`src/layouts/Layout.astro`) and an "Analytics choices" control in the footer; the privacy notice's section 6 (`/en/privacy/#analytics`) has the same control. No page's HTML loads or mentions Google: the consent logic is one external script, `static/_astro/AnalyticsBanner.astro_astro_type_script_index_0_lang.<hash>.js`, which adds gtag.js only after "Accept analytics" (`tests/unit/analytics-dist.test.mjs`). `_headers` allows `https://www.googletagmanager.com` in `script-src`, `https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com` in `connect-src` and `https://*.google-analytics.com https://www.googletagmanager.com` in `img-src`. The feedback embed's separate script and frame permissions are described below.

### Product feedback

Every landing page uses `@datatug/site-kit/components/FeedbackWidget.astro`, shared with datatug.io and datatug.ai. The deferred `https://improveit.now/widget.js` embed uses the public routing identifiers in the kit's `feedback/sites.mjs` and the fixed screen name `landing`. It sends no page URL, query, fragment or visitor identity from the host. The widget loads its feedback iframe only when opened. Its form supports English and Russian; the launcher's label follows all fourteen site locales, with English form fallback outside Russian.

The host supplies a pale lime, keyboard-accessible launcher with the ImproveIt mark in the bottom right corner through the widget's hidden-launcher API. It rises above the measured analytics banner on desktop and phones, including when analytics choices are reopened. A measured reserve at the page end keeps the last footer content above the trigger. A failed script download leaves the launcher and reserve hidden and the landing usable. The site's CSP allows only `https://improveit.now` for the embed script and frame; the parent page's `connect-src` stays unchanged because the iframe owns feedback API calls. Built HTML tests pin the routing attributes and CSP composition; `feedback.spec.ts` uses an explicitly stubbed API to test trigger layout and download failure, and does not claim feedback submission coverage.

### How the landing and the app work together

* **Links into the app.** "Sign in" goes to `https://datatug.app/login`; "Get started", "Open app", the app card of the platform strip
  and the pricing summary's "Open DataTug" go to `https://datatug.app/home`, the app's start page. The two addresses are constants in the
  kit (`packages/site-kit/src/ecosystem.ts`: `APP_SIGN_IN_URL`, `APP_HOME_URL`). `/home` is the app's start page (`datatug/datatug-apps#231`, merged); the
  smoke test asks for it, and for `/login` and `/my`, after every deploy.
* **Old links from the CLI.** Released CLI versions wrote links like `https://datatug.app/#project=github.com/owner/repo/path` and
  `https://datatug.app/#some-project-id` into users' README files, and those opened the app, which owned `/`. A small inline script on the
  home page (`HomePage.astro`) forwards an arrival at `/` (exactly) whose fragment names no element of the page to `/home` plus the same
  fragment. `/#explore` scrolls; `/en/#x` and `/ru/#x` never forward. Unit tests run the shipped script in a sandbox
  (`tests/unit/forwarder.test.mjs`), browser tests run it for real.
* **The referrer.** Every page declares `<meta name="referrer" content="same-origin">`, and `_headers` sends `Referrer-Policy: same-origin`
  (the two agree). A visitor who goes from the landing into the app, which is the same origin on datatug.app, arrives with the landing's
  full address in `document.referrer`; the app reads it to offer a "back to the site" link (it recognises `https://datatug.app/`, `/en…`
  and `/ru…`). Any other site gets no referrer at all, as datatug.io's `no-referrer` gave it. datatug.io's own pages keep `no-referrer`.
* **The Ask section**: unless `PUBLIC_DEMO_LIVE` is set the button is a plain link to the live demo, `https://datatug.app/demo/start`
  (`src/lib/demo.ts`, `PREVIEW_HREF`); with it set the hand-off goes to the app as the kit builds it (`/demo?scenario=…&q=…&lang=en|ru`, or the demo
  project's start-chat page with `PUBLIC_DEMO_PROJECT_LIVE`). The kit's hand-off keeps `/demo?…`: with a query string the exact route `datatug.app/demo`
  does not match and the app answers it, as before, and the address is shared with datatug.io and datatug.ai. (After the app strips the question, the
  holding page's address is bare `/demo`, so a reload of it lands on the demo page; moving the kit to `/demo/start?…` is a separate, three-site change.)

### The demo

Founder, 2026-10-24: "I agree, implement demo landing page and short demo opening URL". Three addresses:

| Address | Owner | What it does |
| ------- | ----- | ------------ |
| `datatug.app/en/demo/`, `/ru/demo/` | this site | the demo's landing page: one line on what it is (a real project served from github.com/datatug/datatug-demo-project, live sample databases, no sign-up), what is inside (Chinook and Northwind, about 70 saved queries, TugQL, five environments, tables, queries and boards, Quick Search: what the project and the article "How the demo works" show), why it may matter, the article and its video (`#tour`) |
| `datatug.app/demo` (bare) | this site | a 302 to `/en/demo/`: the exact route `datatug.app/demo` plus `dist/_redirects` (`DEMO_REDIRECT` in `astro.config.mjs`). There is no locale negotiation on this site (the bare root is English too), so it is always English |
| `datatug.app/demo/start` | the app (`datatug/datatug-apps`) | opens the demo project, exactly as `/demo?…` does (the same hand-off, `?scenario=…&q=…&lang=…` included). Every "try it" link on this site goes here (`LINKS.demoProjectStart`) |
| `demo.datatug.app` | zone rule `demo` | 302 to `datatug.app/demo/start`, query string kept |

The redirect is a route and an assets rule, not a zone rule, because it ships and rolls back with this Worker's deploy (no token, no manual step), its smoke
check runs after every deploy, and it needs no new Worker (the account is at its 100-Worker cap). A route cannot see a query string, which is exactly the split
wanted: only the bare address is the page.

**Deploy order.** (1) The app's `/demo/start` route is live (datatug/datatug-apps). (2) `node scripts/zone-rules.mjs apply demo --dry-run`, then `apply demo`
(updates `demo:redirect` to `/demo/start`), then the smoke test by hand with `--demo`. (3) Merge this site's change: its smoke test requires bare `/demo` to be
the redirect, both demo pages, and `--demo` to land on `/demo/start`.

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
translated word for word: product names, commands and code (DataTug, TugQL, CLI, Chinook, Claude Code) stay as they are, and the wording
rules of datatug.ai's Russian pages apply (`исследование`, never `расследование`; `навыки`; `ИИ`, never `AI`, in prose). Tests: the
dictionaries have the same keys, list lengths and placeholders; every Russian prose string has Cyrillic; the built `/ru/` page has no
English prose.

**The pictured interface** (the product window in the hero, the visual query builder) follows datatug.ai's Russian page: interface text (tabs,
buttons, column headings, the chat message, the status lines) and the names of countries shown as labels are translated, and numbers are
written in the language's format (`1 204`, `320 421,18`); the data (Chinook's tables and columns, people's names), the code of the query
and product names keep the database's spelling. The one prose line inside the code, the comment that restates the question, is translated.

`src/styles/locale-ru.css` holds the only adjustments Russian needs on top of the shared styles: the headline (which never wraps) is set
smaller, the footer is one column below 360px (and its gap halves below 380px) because «Конфиденциальность» is a single word of 160 to 170px that
the two-column grid must fit, the proof strip has two columns below 380px (the figure «Бесплатно» and the labels need more than a third of a 320px
screen), the six capability cards have two columns below 350px, and the note on the visual query builder is set smaller and lifted. The header, in both
languages, folds the nav and the two buttons ("Sign in", "Get started") into its menu at 1100px and below in English (`global.css`) and at 1279px and below in Russian
(`locale-ru.css`, whose six longer labels need the room; the three English-only pages carry a small raised «EN» in the bar, and «(англ.)» in the menu and the footer, where there is room
for it; the width is measured in the comment of the rule): above it the bar has room, below
it "Sign in" is in the menu, so there is no width at which it is missing (datatug.io hid it between 851 and 1100px; there both buttons lead to one page, here
they do not). Below 380px `global.css` also tightens the header's spacing, and below 360px it drops the tagline under the name: the switcher beside the
menu button leaves a 320px header no spare room.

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
the home page renders, no horizontal overflow at 360, 390, 768, 1280 and 1440px in light and dark, **none at all** (no pixel of allowance) at 30 widths
from 320px up where a layout changes, and none at the narrow widths with every font forced wider (DejaVu Sans, which is what a Linux runner falls
back to when Verdana is missing, or Verdana, at 104%: the Mac's Verdana is a few percent narrower on Cyrillic and hides what CI shows), "Sign in" reachable at every width,
axe, the language switcher, the old-link forwarder, the headers, the 404 pages and the referrer.

**"No overflow" means two measurements, and the second one matters most.** `<main>` has `overflow: hidden` (`home.css`), so content that sticks out of the
viewport *inside* it never scrolls the page: it is cut off, and `documentElement.scrollWidth` (the first measurement, which only sees the header and the
footer) says 0. `expectNoClipping` (`tests/e2e/helpers.ts`) therefore also asserts that `<main>`'s content is no wider than `<main>` and that no text a visitor can
read (the pictured interface and the decorative notes are skipped) ends past the viewport, and the failure names the text and by how many pixels. The Russian
page was cut off at 320 to 360px for this reason while every test passed. `wrangler dev` runs with
`--local-upstream landing.invalid`: the routes in `wrangler.jsonc` make it rewrite `datatug.app` in response headers to the local host,
which would change the Content-Security-Policy under test.

Ports: dev 4350, browser tests 4351 (4321, 4331, 4339, 4340, 4341 and 4473 belong to the other sites and tools).

## Build-time settings

All optional; the defaults are what production uses before the cutover.

| Variable | Effect |
| -------- | ------ |
| `PUBLIC_DEMO_LIVE` | unset (default): the Ask section's button is a plain link to the live demo, `https://datatug.app/demo/start`. `true` or `1`: it hands off to `${PUBLIC_DATATUG_APP_URL}/demo?scenario=…&q=…&lang=…` and the sentences say it is live. Set it only after the demo on DataTug.app has been verified. |
| `PUBLIC_DEMO_PROJECT_LIVE` | `true` or `1` (with the above): the hand-off goes to the demo project's `…/start-chat#msg=…&lang=…` page instead of `/demo`. Only a deploy workflow sets it. |
| `PUBLIC_DATATUG_APP_URL` | where the hand-off goes (default `https://datatug.app`; `http://localhost:4200` for a local app). It does not move "Sign in" or "Get started". |
| `PUBLIC_SITE_INDEXABLE` | `true` or `1`: drop `noindex` (meta tag and header). Default off. |
| `PUBLIC_DATATUG_BUSINESS_CHECKOUT_ENABLED` | exactly `1` enables Business Subscribe links to `/business/checkout?planID=datatug-business-usage-monthly` or `datatug-business-usage-annual`. The separate repository variable `DATATUG_BUSINESS_CHECKOUT_ENABLED` is unset/`0` by default; verify and deploy pass the same arm and the build-state guard checks both periods. Keep it closed until billing proof and explicit activation approval. The app still requires its own LIVE enablement and normal sign-in/business-space selection. With `?checkout=test`, armed Business links add only `checkout=test`. Prices and offers are confirmed by the app checkout. |
| `PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED` | exactly `1`: Pro's Subscribe on `/en/pricing/` is a link to `https://datatug.app/subscribe?plan=pro&period=…` (live checkout). Anything else: a disabled button. The deploy workflow sets it from the repository variable `DATATUG_PRO_CHECKOUT_ENABLED` (`1` only when that is exactly `1`; the verify job FAILS first unless the variable is exactly `0` or `1`, and writes what the build holds to the job summary: `scripts/checkout-state.mjs`); `PUBLIC_DATATUG_APP_URL` replaces the origin for local development (no workflow sets it). `?checkout=test` on the page (the test rail) needs neither. |

## Deploy

`.github/workflows/deploy-app.yml` deploys on every push to `main` that touches `apps/app`, `packages/site-kit` (the pricing data and its checkout rules are in it), the lockfile or the workflow, or manually. It runs check, build and test first, then the
fleet's reusable `cf-deploy` workflow (`sneat-co/cicd`, pinned by commit, the same one datatug.io uses) with `working-directory: apps/app`, then
the post-deploy smoke test. **The first deploy is what creates the routes** on the datatug.app zone, so it needs a token that may edit
Worker routes on that zone (`CLOUDFLARE_API_TOKEN`); if it is refused the first deploy fails at that step.

The same variable is told to the smoke test as `--pro-checkout open|closed` (`deploy-app.yml` computes it from the variable): the deployed pricing page fails the deploy when Pro's Subscribe is in the other state, even if the page and the local build agree with each other.
datatug.io's deploy (`deploy-io.yml`) has a **gate** in front of it: it deploys only once `https://datatug.app/en/pricing/` is this site's pricing page with Pro's Subscribe in the state that variable asks for, because it redirects `/pricing/` there (`apps/io/scripts/await-landing-pricing.mjs`; it waits up to 10 minutes). The reading of the page is one module for both (`packages/site-kit/src/pricing/landing-page.mjs`).

`scripts/post-deploy-smoke.mjs <origin>` checks both halves of the shared domain: `/en/` is HTML with the English headline and the `noindex`
header, `/ru/` has Cyrillic text, `/en` and `/ru` redirect to `/en/` and `/ru/`, bare `/demo` is one redirect to `/en/demo/` and `/en/demo/` and `/ru/demo/` are the demo page with its button to `/demo/start`, a hashed file of the build under `/static/` is not HTML, `/robots.txt` is
text, `/favicon.svg` and `/favicon.ico` are images, and a missing page under `/en/`, under `/ru/` (in Russian) and a missing file under `/static/` are 404s;
and the app is still the app: `/my`, `/home`, `/login`, `/demo/start` and `/demo?utm_source=smoke` have the app's root element (`<sneat-datatug-root>`), `/__/firebase/init.json` is JSON, and, with
neither root flag, `/` is the app's. Those last checks tie this deploy to another repository (`datatug/datatug-apps`), and a failure says so. `--root-is-landing` requires `/` and
`/?utm_source=smoke` to be the English home page instead; the workflow does **not** pass it, because the root with a query string is still the app's until a
zone rule covers it (an exact route matches the bare root only), and **the change that adds the zone rule must add this flag to `smoke-command` in
`deploy-app.yml`**, or the next deploy goes red. `--bare-root-is-landing` requires only the bare `/` to be the English home page, with the canonical address
`https://datatug.app/` (what the exact route `datatug.app/` serves); the workflow passes it, and `/?utm_source=smoke` is then not looked at. `--indexable` is for a
build that sets `PUBLIC_SITE_INDEXABLE`. The checks of the zone rules each have a flag of their own (`--root-fallback`, `--locale-slash`, `--pages-redirects`, `--www`, table in "Zone rules"); the
workflow passes **none** of them until the rule exists, and the change that applies a rule adds its flag to `smoke-command`.

**It has limits.** `--timeout SECONDS` bounds one request (default 15; it covers reading the body), and `--deadline SECONDS` bounds the whole run (default 600, well inside the
deploy job's 20 minutes): when it passes, requests in flight are aborted, nothing further starts, the checks that have not passed (failed, or not reached) are printed and the exit
code is non-zero. Without it a domain that hangs makes every pass slow, and the retries outlast the job, which then dies without saying which checks failed.

**It waits.** The first deploy creates the Worker and its nine routes, and the smoke test starts a second later, before the routes have reached
Cloudflare's edge: until they do, every landing path is answered by the app (the first deploy of this site failed exactly so, and passed when re-run minutes
later). The whole set of checks is therefore repeated up to 13 times, 10 seconds apart (about two minutes: `--attempts N`, `--delay SECONDS`), and the run
fails only if the last attempt fails; it prints `passed on attempt N of M`. A red job after two minutes means broken, not "not propagated yet".

### Rolling back

Reverting the pull request is **not** enough: the Worker and its routes stay in Cloudflare, so the landing keeps being served from the last deploy.
To take the landing off datatug.app: **first remove the Worker's routes** (Cloudflare dashboard, zone datatug.app, Workers Routes: delete the nine routes of
`datatug-app-landing`, or `wrangler delete --name datatug-app-landing`, which removes the Worker and its routes), after which every path is the app's again,
exactly as before the first deploy; **then revert** the change in this repository (otherwise the next push to `main` that touches `apps/app` deploys it again
and recreates the routes). Giving back only the root, and keeping the rest of the landing, is a different change: see "The root" (the route and the smoke flag go in one commit: two edits). Neither step touches the app, whose Worker (`datatug-apps`) never changed. Removing the routes is instant; nothing needs
redeploying in the app.

### What else deploys this site

A merge to `main` that touches `packages/site-kit/**`, the lockfile, `package.json` or `pnpm-workspace.yaml` starts **three deploys**, `deploy-app`, `deploy-io`
and `deploy-ai` (each lists those paths), because the kit is built into all three sites. A kit change must therefore be additive with defaults equal to today's
output for the other two (that is how the optional props of `AskComposer`, `PricingSummary` and `PlatformStrip` were added; `handoff-markup.mjs check` compares
the hand-off markup of all three). The datatug.ai rebuild also reads the latest CLI release for its version line, so it can show a newer version than the one
on production without any change of its own.

## What is shared and what is copied

* From `packages/site-kit` (as datatug.io does): the platform strip (`site="app"`: the app card opens `/home`, the other three leave for
  datatug.io and datatug.ai), the pricing summary, the Ask composer, the status pills, the Russian strings of all of them. Three optional
  props were added to the pricing summary (`appHref`, `pricingHref`, `actionsLabel`), then four more (`copy` and `priceFormat` on the summary, `previewNote` on the
  Ask composer, `hrefs` on the platform strip), which this site uses to word the Russian page truthfully: the Ask note, «ИИ» for «AI», the currency after the
  amount, the skills card to datatug.ai's Russian page), all with defaults that leave datatug.io's and datatug.ai's built output byte for byte as it was.
* From `@sneat/astro`: the language switcher and the i18n helpers (`createI18n`, with the default locale prefixed; `src/i18n/config.ts` wraps `localeHref` so that the English home page's address is `/`, its canonical address: the logo, the "English" entry of the switcher and the not-found page's home button lead there on English pages, and Russian stays `/ru/`).
* Copied from `apps/io`: the home components and styles, the header and footer, the credit to DALgo, `global.css` (only the parts the home
  page uses), the illustrations and images the page shows (`public/static/`). datatug.io keeps its home page, untouched, until a later step.
* **The inner pages** (`src/pages/en/`: ways to use, the knowledge graph, pricing, compare, terms, privacy), English only, at `/en/<page>/`, in this site's layout, header and footer
  (`src/layouts/InnerLayout.astro`). There is no `/ru/<page>/`: the Russian home page links to them marked «(англ.)» (`src/components/EnOnly.astro`), and the switcher on an
  inner page offers English (the page) and «Русский (главная)» (the Russian home page). Four pages are ONE source with datatug.io: their body is a kit component
  (`packages/site-kit/src/components/pages/`, the painted pages' CSS beside it in `styles/pages/`) that both sites import and give their own addresses; compare is a copy of
  datatug.io's page (a scoped `<style>`: its hash comes from the file's path), held to it by `tests/unit/inner-pages.test.mjs`. Where a rule of the painted pages' CSS and one of
  `global.css` have the same specificity, the page's side is restated above it in `src/styles/inner.css`, because Astro links the page's stylesheet before the layout's, the reverse of
  datatug.io; `tests/e2e/inner-pages.spec.ts` compares every link, button and status pill of the five pages datatug.io still has with datatug.io's build. The smoke test asks for each page; the
  zone rules' `pages` group (`PAGES` in `scripts/zone-config.mjs`: terms, privacy, compare, pricing) now has its targets.
* **The pricing page** (`/en/pricing/`, `src/pages/en/pricing.astro`, body in `src/components/pricing/PricingView.astro`, its rules in `src/styles/pricing.css`) moved here from datatug.io on
  2026-10-09, with its words, its states and its Subscribe behaviour unchanged. **Not copied anywhere:** the plans and prices (`packages/site-kit/src/pricing/data.mjs`, which datatug.ai's and this
  site's home pages read too), the arithmetic (`lib.mjs`) and the checkout's address rules (`checkout-config.mjs`, `checkout-handoff.mjs`), all in the kit. datatug.io keeps the two hand-off pages
  `/subscribe` and `/pricing/return` (a forward to datatug.app with a closed list of parameters) and redirects `/pricing` to this page with a 302, query string kept. The states the real data does
  not have yet are the preview-only route `/directions/pricing/<state>/` (`PREVIEW_ROUTES=1`), tested by the `pricing-states` jobs. Tests: `tests/unit/pricing*.test.mjs`, `tests/e2e/pricing*.spec.ts`;
  `tests/unit/pricing-subscribe.test.mjs` pins the Subscribe addresses to the ones datatug.io's page opened.
* Known: `favicon.svg` and `favicon.ico` are the ones datatug.io ships today (Astro's default mark). They are the files the routes serve; replace
  them with a DataTug mark when one exists.

## Not here yet

The Russian versions of the inner pages, the sitemap, the zone rules in the zone (the script exists; applying it is a later, live step), the
indexable build and any change on datatug.io or in the app: the later steps of `spec/ideas/datatug-domain-roles.md`.
