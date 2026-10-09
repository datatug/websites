---
format: https://specscore.md/idea-specification
status: Draft
---

# Idea: DataTug Domain Roles

**Status:** Draft
**Date:** 2026-10-09
**Owner:** alex
**Promotes To:** —
**Supersedes:** datatug-io-website-structure
**Related Ideas:** —

## Problem Statement

How might we give DataTug.app, DataTug.io and DataTug.ai one clear job each, so that a person who reads "I'm building DataTug.app" and types that address lands on the product, while a developer who installs, scripts or builds on DataTug still finds everything on DataTug.io?

## Context

### What the founder asked for (2026-10-09, verbatim)

> "I want to have proper landing page on DataTug.app"

> "I like current .io landing and I think it suits a lot to .app. But what can/should be on .io then?"

> "We have DataTug.ai and it's positioning is clear. But .io and .app are conflicting."

> "In terms of structure I'd like to have landing pages on /, /en/*, /ru/*, etc. And Ionic app all other paths (expect a dir for static files and some  other well known dirs/files like robots.txt)"

> "I believe/fill In out rich marketing activities it's much more organic/flawless to say "I develop DataTug.app..." rather then "I develop DataTug.io app...""

> "DataTug.io is supposed to become DataTug platform main website but I feel .app is really good TLD to use and .io is also good in some other sceanrios."

### His answers to the four questions put to him the same day

The questions are the agent's, given in full; the answers are his, verbatim.

| Question put to him | His answer |
|---|---|
| Approve the role split? DataTug.app is the product, DataTug.io is the platform site for developers, and DataTug.ai stays as it is. | "approved" |
| Does "move" mean one copy only? A moved page is deleted from .io and its old address redirects, for example `datatug.io/compare` → `datatug.app/en/compare`. | "probably preferably yes, but I can see situation when we have similar pages but with different content attacking different angles" |
| Do pricing, terms and privacy go to .app? For example, `datatug.io/pricing` → `datatug.app/en/pricing`. | "Not sure - I'm a developer, not marketer. I don't mind either." |
| Should the .app landing go live before the first "I'm building DataTug.app" post? .io would get a slim new home at launch and a fuller one afterwards. | "yes" |

After the proposal he added: "You can implement and deploy once ready - we can always correct or rollback if anything not right".

**Whose words are whose.** The founder's words are the block quotations above, the answers column, that last sentence, and the short quotations below that are introduced as his. Everything else is the agent's proposal or reading, including the example sentences and any page copy shown in quotation marks.

### What the three domains serve today (measured 2026-10-09)

- **datatug.app** is the Angular and Ionic app of `datatug/datatug-apps`. Its Worker `datatug-apps` holds the domain and answers every path with the app's page and status 200, so `datatug.app/robots.txt` and `datatug.app/favicon.ico` are that HTML page, and a wrong address never answers "not found". One path is the exception: a Worker route `datatug.app/__/*` sends the sign-in helper paths to the Worker `sneat-firebase-auth-proxy` (read from the Cloudflare API). The page title is "DataTug.app" and there is no description. `www.datatug.app` does not resolve. The same Worker and bundle also serve `app.incidentius.com`.
- **datatug.io** is `apps/io` in this repository: the home page ("Any data. Your questions. Real answers."), pricing with a Subscribe button that sends the buyer to `datatug.app/subscribe`, terms, privacy, the comparison page, "Ways to use", the knowledge graph page, the documentation and the install scripts. English only.
- **datatug.ai** is `apps/ai` in this repository, in English and Russian, and still marked `noindex`.

### Earlier decisions this touches

- The Idea [datatug-io-website-structure](archived/datatug-io-website-structure.md) (approved 2026-05-15) set ".io = platform, docs, CLI, MCP, plugins; .app = hosted UI". It considered putting the web app's landing on datatug.app (its alternative D) and rejected it. It also listed "The `.io` (marketing/docs) and `.app` (hosted UI) split is the durable brand decision" as an assumption that must be true, with the note "if revisited, the `/apps/web` page and footer cross-links collapse". The founder has now revisited it, so this Idea supersedes that one.
- `datatug/backstage`, `docs/decisions/2026-10-02-sites-stack.md`: "datatug.io stays canonical for docs, downloads and install; datatug.ai carries the AI + meaning narrative" (recorded there as an agent inference, not a founder ruling). Both halves stay true under this Idea.
- `datatug/backstage`, `docs/decisions/2026-10-02-founder-rulings.md` holds his rulings on the datatug.io home page: the tug that tows the product screenshot, the kept headline, the hero claims, and an AI live demo section "on .io". These travel with the page to DataTug.app. That the demo section follows the page, and is not rebuilt on the new DataTug.io home, is the agent's reading: he ruled it when datatug.io was the product's home.
- `sneat-co/backstage`, `docs/decisions/0001-root-mounted-app-routing.md` (accepted 2026-07-01) is the fleet's address contract, and it is the structure the founder described: the landing owns `/`, `/{locale}/*`, `/static/*`, `/.well-known/*`, `robots.txt`, the sitemap and the favicon; the application owns every other path; locales are an explicit list, because `/my` is an application route. assetus.app runs it. This Idea takes that contract's addresses, not its mechanism: there the landing and the app are one Worker and one build; here they are two.

### Other work in the same repositories

Another session (the DataTug launch lane) lands work in this repository and in `datatug/datatug-apps`. On 2026-10-09 it merged pull request 67 here, which changes the pricing page, and `datatug/datatug-apps` had seven merges to `main` that day, one of which switched on live Pro checkout.

## Recommended Direction

### One job per domain

| Domain | Its job | Who it is for | Main action |
|---|---|---|---|
| DataTug.app | The product: what it is, what it costs, sign up, use it | People with data to explore or investigate | Try the demo, open the app |
| DataTug.io | The platform: everything you install, script, self-host or build on | Developers | Install the CLI, read the docs |
| DataTug.ai | AI and meaning (unchanged) | People who build with AI agents | Ask DataTug, install the skills plugin |

Each domain can be named in one spoken sentence. The first is the founder's own, from his example post; the other two are the agent's examples:

- "I’m building DataTug.app, a data exploration and investigation tool"
- The CLI, the docs and the MCP server are at DataTug.io.
- DataTug.ai shows how AI uses the meaning of your data.

### Addresses on DataTug.app

| Address | Serves |
|---|---|
| `/` | The English home page |
| `/ru/` | The Russian home page |
| `/en/<page>`, `/ru/<page>` | Every other public page, for example `/en/pricing/` |
| `/static/*` | The landing's images, styles, scripts and fonts |
| `/robots.txt`, `/sitemap*`, `/favicon.ico`, `/favicon.svg`, `/.well-known/*` | Themselves |
| `/pricing`, `/terms`, `/privacy`, `/compare` | A redirect to the page under `/en/` (the addresses people know from datatug.io; `/pricing/return` stays an application route) |
| Every other path | The app |

`/en/` is the same page as `/` and names `/` as its canonical address. The locale list is explicit (`en`, `ru`), so `/my` stays an application route.

### The app's start page: `/home`

The app's start page is the path `/` today. It moves to `/home` (the agent's choice of name), through the setting the app already has for this: each product profile declares a home path, and Incidentius already uses it (`/incidents`). In-app navigation to `/` then lands on `/home`; a full page load of `/` shows the landing.

Everything that links to `datatug.app/` and means "open the app" changes with it:

- on the sites, "Sign in" goes to `datatug.app/login`, and "Get started" and "Open app" go to `datatug.app/home`; both addresses are one constant each in `packages/site-kit`;
- one link in the app does a full page load of `/` ("Back to projects" on the GitHub callback page) and is repointed;
- the CLI opens `https://datatug.app` from the terminal, and has written links of the form `https://datatug.app/#project=…` and `https://datatug.app/#<project id>` into users' README files. Released binaries and written READMEs cannot be changed. So the landing forwards an arrival at `/` that carries a fragment naming nothing on the page to `/home` with the same fragment, which is what those links open today; a bare arrival from the terminal costs one click on "Open app". The CLI is changed to open `/home`.

### Where each DataTug.io page goes

| Today on DataTug.io | Proposal |
|---|---|
| `/` (the home page, with the Ask demo, the capabilities, the pricing summary and Incidentius) | Moves to `datatug.app/` and `/ru/` |
| `/pricing` | Moves to `datatug.app/en/pricing/` |
| `/subscribe`, `/pricing/return` | Already application routes on datatug.app; the datatug.io addresses redirect to the same path there with the query string kept |
| `/terms`, `/privacy` | Moves to `datatug.app/en/terms/` and `/en/privacy/` |
| `/compare`, `/ways-to-use`, `/knowledge-graph` | Moves to `datatug.app/en/…` as product pages |
| `/apps/web` | Retired, redirects to `datatug.app/`: it is a landing for datatug.app hosted on another domain |
| `/apps/ios`, `/apps/android` | Retired, redirect to `datatug.app/`: they are coming-soon pages for apps that do not exist |
| `/apps`, `/integrations`, `/knowledge-base`, `/platform` (redirects today) | Retargeted so each still takes one hop: `/apps`, `/integrations` and `/platform` to the new DataTug.io home, `/knowledge-base` to `datatug.app/en/knowledge-graph/` |
| `/ai` | Stays |
| `/ai/skills` | Unchanged plan: it goes to DataTug.ai once that site is indexable (`apps/io/redirects.mjs`, `SKILLS_MOVED_TO_AI`) |
| `/docs/*` | Stays |
| `/install`, `/install/get-cli`, `/install/get-cli.ps1` | Stays and never moves |
| `/agent-instructions/install`, `/apps/cli`, `/built-with`, `/blog` | Stays |

Links inside a moved page to a page that stays (`/docs`, `/install/`, `/apps/cli/`, `/ai/`) become full `https://datatug.io/…` addresses; on datatug.app those paths are application paths and would never answer "not found". The hand-kept `public/sitemap.xml` and `public/llms.txt` of `apps/io` are updated with the move.

### One copy of each page

From the cutover (step 4 below) on, a moved page is deleted from DataTug.io and its old address redirects to the new one; no page exists on two domains. Until then the pages on datatug.app are marked `noindex` and are not in a sitemap, so the datatug.io pages stay the only indexed copy. Two sites may each have a page on the same subject when each is written for its own audience, which is the case the founder named ("similar pages but with different content attacking different angles"). Example: "Ways to use" on DataTug.app describes the product's workspaces; the CLI page on DataTug.io tells a developer how to install and script it.

### Pricing, terms and privacy move to DataTug.app

This is the agent's recommendation; the founder's answer was "I don't mind either." Today one purchase crosses two domains: the buyer reads prices on `datatug.io/pricing`, pays on `datatug.app/subscribe` and comes back to `datatug.app/pricing/return`. After the move the price, the payment and the return are on one domain, and the terms sit on the domain of the service they govern. The page moves as it is: no price and no wording changes here. The app's own links to the prices and the legal pages ("Plans and pricing", "Back to pricing", the terms and privacy links on the checkout page) move with it.

### The new DataTug.io home

It is the front door for people who install, script, self-host or build on DataTug:

- the one-line install command and a link to the docs, at the top;
- the ways in: the CLI and its terminal interface, the MCP server and the agent API, and the skills plugin (which links to DataTug.ai);
- the open formats: project files in Git, DTQL, ModelSpec and MeaningGraph;
- built on DataTug: Incidentius;
- built with: inGitDB, DALgo and SpecScore;
- one line that points to the product, DataTug.app.

At launch this page is slim; a fuller one follows. He judges pages from the rendered result ("I need to see to judge", `2026-10-02-founder-rulings.md`), so this list is a brief, not approved copy.

### Shared, not copied

The target is that what appears on more than one site comes from `packages/site-kit`: the strip that links the three sites, the pricing summary, the Ask composer, the app's addresses, and the short lines that point from one site to another. Today `apps/io` has its own header, footer, layout and stylesheet, and the home page's English copy is written into its components; `apps/app` starts from a copy of that chrome, and the home page's copy first moves into dictionaries so that Russian can be added.

### How one domain serves a landing and an app

The landing is a third site in this repository, `apps/app`, deployed as its own static Worker (`datatug-app-landing`) and attached to datatug.app by path routes. A Worker on a route answers before the Worker that holds the domain; the sign-in route above already works this way on this zone. The app's Worker and `app.incidentius.com` are not changed, and each site deploys on its own.

Cloudflare's rules shape the routes. A pattern may end in `*` and may not contain a query string; a pattern without `*` matches only the exact address with no query string. So:

- `datatug.app/en/*`, `/ru/*`, `/static/*`, `/.well-known/*` and `/sitemap*` are wildcard routes and work with any query string;
- `/robots.txt`, `/favicon.ico`, `/favicon.svg`, `/en`, `/ru` and the four redirect addresses are exact routes; with a query string they fall through to the app, which is acceptable for these;
- the root cannot be a route. An exact `datatug.app/` would miss `datatug.app/?utm_source=reddit`, which is exactly the visitor this work is for, and `datatug.app/*` is the whole domain.

The root is therefore served by one zone rule that rewrites the path `/` on the host `datatug.app` to `/en/` and keeps the query string. The visitor's address bar still shows `datatug.app/`, and the request matches the `/en/*` route. Switching the rule off restores today's behaviour for `/`. That a rewritten path is matched against Worker routes is an assumption to prove on the live zone with a throw-away path before the real rule (see the table below). If it fails, the fallbacks are, in order: a zone redirect rule that sends `/` to `/en/` (the address bar then shows `/en/`); a route for the whole domain to a small Worker script that serves the landing's paths and passes every other request to the app, which puts a script in front of every app request and makes it billable; and the single combined Worker of alternative E.

`www.datatug.app` gets a proxied DNS record and a zone redirect rule to the bare domain, as the fleet's hosting pattern prescribes.

### The order of going live

1. **The landing appears beside the app.** Its Worker answers on `/en/*`, `/ru/*`, `/static/*`, `robots.txt` and the favicon. Its pages are `noindex`. Nobody is linked to these addresses, so nothing a current user does changes, and the home page can be judged on the real domain at `/en/`.
2. **The app's start page moves to `/home`,** and the sites' "Sign in" and "Open app" links point at the app's own addresses.
3. **The root is switched on:** the rewrite rule for `/`, and the `www` redirect. This is the visible change. Switching the rule off undoes it.
4. **The cutover.** The product's inner pages go live on DataTug.app, the landing becomes indexable and gets its sitemap, DataTug.io gets its new home, and the moved pages are deleted there and redirected. The redirects ship as temporary ones (302) and become permanent (301) after the founder has looked at the result. Making them permanent is the one step here that cannot be rolled back: browsers and search engines remember it.

The pricing page is being changed by the launch lane. Its move is one short step taken when no pricing pull request is open, so that two sessions do not edit one page at the same time.

## Alternatives Considered

**A. Keep the split of 2026-05-15: DataTug.io is the front door and DataTug.app is only the app.** It lost because the founder wants to name DataTug.app in public ("much more organic/flawless to say "I develop DataTug.app...""), and the address people would then type shows a signed-out app with no title beyond its name.

**B. Send signed-out visitors of datatug.app to datatug.io.** It lost because the address bar would then read datatug.io, which undoes the reason for naming DataTug.app, and because the edge would have to know who is signed in.

**C. Fold DataTug.io into DataTug.app and redirect the whole domain.** It lost on three counts. The install addresses `datatug.io/install/get-cli` and `get-cli.ps1` are in the CLI's README, in the docs and in users' shell history. The documentation is English only and would land under a locale prefix. And the founder wants DataTug.io kept: "DataTug.io is supposed to become DataTug platform main website".

**D. Copy the home page to DataTug.app and leave DataTug.io as it is.** It lost because two identical homes drift apart and compete for the same searches, and because the founder's answer on single copies was "probably preferably yes".

**E. One combined Worker, as assetus.app has: the landing is built into the app's deploy and a Worker script splits the paths.** It works in the fleet today, and it handles the root with any query string. It lost first place because the landing would have to be built inside `datatug/datatug-apps` (the site kit lives here), a copy fix on the landing would redeploy the app, the app's Worker would gain a script that runs on every request, and that script would need a rule to leave `app.incidentius.com` alone. It is the last fallback.

## MVP Scope

One cutover in English, plus a Russian home page, live before the first public post that names DataTug.app.

It is done when all of these are true on the live domains:

- `datatug.app`, `datatug.app/?utm_source=x` and `www.datatug.app` show the product landing, and the demo and the prices are reachable from it without leaving the domain;
- "Sign in" on datatug.app, datatug.io and datatug.ai opens the app's sign-in page, and "Open app" opens `/home`;
- a signed-in person who refreshes `/home`, or follows an old CLI link of the form `datatug.app/#project=…`, is in the app;
- Subscribe on `datatug.app/en/pricing/` reaches `/subscribe`, a payment returns to `/pricing/return`, and "Back to pricing" in the app opens the datatug.app page;
- `datatug.app/robots.txt` is a robots file, `/my` and a project address open the app, and `/pricing`, `/terms` and `/privacy` redirect to their pages under `/en/`;
- `datatug.app/ru/` shows the home page in Russian;
- every moved DataTug.io address redirects to its new address with one hop, and no page exists on two domains;
- `datatug.io` shows the platform home, and `datatug.io/install/get-cli` and `get-cli.ps1` return the same bytes as the files in this repository;
- on `app.incidentius.com`, `/` goes to `/incidents`, and `/robots.txt`, `/en/` and `/home` are still answered by the app.

Russian versions of the inner pages and the fuller DataTug.io home come after that.

## Not Doing (and Why)

- Moving the docs or the install scripts off DataTug.io — their addresses are in the CLI's README, the docs and users' shell history
- Changing DataTug.ai or the DataTug.io AI page — DataTug.ai's positioning is clear and stays as it is
- Translating the documentation or the legal text into Russian — the docs are a far larger commitment than the landing, and a translated legal text is a second contract to keep true
- Changing prices or the wording of the pricing page — the page moves as it is; its wording belongs to the pricing work
- A blog on DataTug.app — the blog stays on DataTug.io until there is a second post to place
- Sending signed-in visitors from `/` straight into the app — the landing shows an "Open app" button first; revisit with real usage
- Pages for iOS, Android or desktop apps — none of them exists
- Changing `app.incidentius.com` — it has its own landing at incidentius.com and keeps the app on every path
- A web app manifest — the app has none linked today, so no installed app has a start address to move
- Measuring visits — neither site carries analytics and the privacy page says optional analytics are off; adding them is a separate decision

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|------|------------|-----------------|
| Must-be-true | A zone rule that rewrites `/` to `/en/` is applied before Worker routes are matched, so the landing's `/en/*` route answers the root. | On the live zone, after step 1: a rule that rewrites a throw-away path to `/en/`, then a request for that path with and without a query string. If the app answers, take the next fallback named above. |
| Must-be-true | The token used for deploys may create Worker routes on the datatug.app zone, and a token is available that may create the zone rules and the `www` record. | The token on the founder's machine lists Worker and DNS edit rights on the zone (read from the API). The CI token and the right to create rules are untested: the first deploy and the first rule show it. If either is refused, the founder is asked for that one permission with exact directions. |
| Must-be-true | The app's start page can leave `/` without breaking the return from signing in, the GitHub callback, the checkout pages or the Incidentius profile's home. | The app's unit and journey tests, plus a signed-in walk on the live domain before step 3. Sign-in is a popup on its own domain, so it does not pass through `/`. |
| Must-be-true | The install scripts are served byte for byte as before. | The post-deploy smoke test of datatug.io compares `get-cli` today; `get-cli.ps1` is added to it. |
| Should-be-true | The DataTug.io home page suits DataTug.app (founder: "I like current .io landing and I think it suits a lot to .app"). | He looks at `datatug.app/en/` in step 1. |
| Should-be-true | Nothing depends on a full page load of `datatug.app/?…` reaching the app. | A search of the app, the CLI and the sites found none; the app's journey tests run against the new start address. |
| Should-be-true | Services that hold a link to the legal pages on datatug.io accept a redirect or can be repointed. | Not checked. See the open question. |
| Should-be-true | Search engines follow the redirects without a lasting loss. | No traffic numbers were available; the enhanced datatug.io home went live on 2026-10-02, a week before this Idea. Watch the search console after step 4. |
| Might-be-true | The Russian home page earns visits. | Not measured for now: the sites carry no analytics. |
| Might-be-true | Developers use the new DataTug.io home rather than going straight to the docs. | Not measured for now, for the same reason. |

## SpecScore Integration

- **New Features this would create:** in this repository, `app-landing` (the DataTug.app landing site, its addresses and its Worker) and `io-platform-home` (the new DataTug.io home); in `datatug/datatug-apps`, the start page's address under the existing `product-profiles` feature.
- **Existing Features affected:** under `website`: `home`, `pricing`, `compare`, `privacy`, `terms` and `knowledge-base` move to DataTug.app; of `apps`, the `web`, `ios` and `android` pages are retired and `cli` stays; `ai` stays.
- **Dependencies:** the start-page change in `datatug/datatug-apps` must be live before the root is switched on; the pricing page moves only while no pricing pull request is open in this repository; Worker routes, the zone rules and the `www` record need a token that may create them.

## Open Questions

- Which outside services hold a link to `datatug.io/terms` or `datatug.io/privacy` (the payment provider, the sign-in consent screens, the GitHub App)? They are listed and repointed when the legal pages move; until then the redirects keep those links working.

---
*This document follows the https://specscore.md/idea-specification*
