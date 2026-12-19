---
format: https://specscore.org/idea-specification
status: Approved
---

# Idea: DataTug Domain Roles

**Status:** Approved
**Date:** 2026-10-09
**Owner:** alex
**Promotes To:** —
**Supersedes:** datatug-io-website-structure
**Related Ideas:** —

> **Parent strategy:** [Ecosystem SEO strategy](https://github.com/sneat-co/backstage/blob/main/spec/ideas/ecosystem-seo.md). Its section 10 lists every product SEO strategy and the precedence rules. Cross-site rules come from the parent and win over this document: links between our sites and owner pages, AI-crawler access and llms.txt, structured data naming Sneat Co. as creator and publisher, with no founder name, link or Person markup (founder ruling 2026-12-14), tools (free tools plus DataForSEO; no SEO subscription) and the Monday weekly review. This document owns DataTug's domain roles (what datatug.app, datatug.io and datatug.ai are for); the parent's owner table (section 3) assigns the searches. Reconciled 2026-12-14.

**Where this Idea and the parent differ (2026-12-14; nothing in this Idea is changed by it):**

- Install and download of the DataTug CLI: the founder decisions of 2026-10-15 and 2026-11-04 below make `https://datatug.app/get-cli` the canonical address, with `datatug.io/install/get-cli` redirecting. The parent's owner table has no row for it; the parent should add one.
- The parent describes DataTug.io as "One open platform for exploring and understanding data..." and does not mention this Idea's redirect plan for moved pages or that docs stay on datatug.io.
- The parent gives "Give AI agents safe access to data" to DataTug.ai and "query, explore, compare databases in a client" to DataTug.app, which agrees with the roles here.
- Cross-site rules (links, AI crawlers allowed everywhere, llms.txt, structured data naming Sneat Co. with no founder name or Person markup, tools, the Monday review) come from the parent.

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

**What the status rests on.** This Idea is marked Approved on two of his sentences of 2026-10-09: "approved", his answer on the role split, and "You can implement and deploy once ready - we can always correct or rollback if anything not right". They are a go-ahead to build what he was shown. The parts marked here as the agent's (the name `/home`, moving pricing and the legal pages, the zone rules and their fallbacks, the amended criterion in `datatug/datatug`) stay open to his correction.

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
| `/pricing`, `/terms`, `/privacy`, `/compare`, each with or without a trailing slash | A redirect to the page under `/en/` (the addresses people know from datatug.io; `/pricing/return` stays an application route) |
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
| `/install` (the install page) | Stays |
| `/install/get-cli`, `/install/get-cli.ps1` | **Moved to `datatug.app/install/get-cli` and `get-cli.ps1` (founder decision, 2026-10-15; see "Decision of 2026-10-15").** The old addresses are permanent 301 redirects, kept for ever |
| `/agent-instructions/install`, `/apps/cli`, `/built-with`, `/blog` | Stays |

Links inside a moved page to a page that stays (`/docs`, `/install/`, `/apps/cli/`, `/ai/`) become full `https://datatug.io/…` addresses; on datatug.app those paths are application paths and would never answer "not found". The hand-kept `public/sitemap.xml` and `public/llms.txt` of `apps/io` are updated with the move.

### One copy of each page

From the cutover (step 5 below) on, a moved page is deleted from DataTug.io and its old address redirects to the new one; no page exists on two domains. Until then the pages on datatug.app are marked `noindex` and are not in a sitemap, so the datatug.io pages stay the only indexed copy. Two sites may each have a page on the same subject when each is written for its own audience, which is the case the founder named ("similar pages but with different content attacking different angles"). Example: "Ways to use" on DataTug.app describes the product's workspaces; the CLI page on DataTug.io tells a developer how to install and script it.

### Pricing, terms and privacy move to DataTug.app

This is the agent's recommendation; the founder's answer was "I don't mind either." Today one purchase crosses two domains: the buyer reads prices on `datatug.io/pricing`, pays on `datatug.app/subscribe` and comes back to `datatug.app/pricing/return`. After the move the price, the payment and the return are on one domain, and the terms sit on the domain of the service they govern. The page moves as it is: no price and no wording changes here. The app's own links to the prices and the legal pages ("Plans and pricing", "Back to pricing", the terms and privacy links on the checkout page) move with it. The app's list of sites a visitor of the demo page may be sent back to, which holds datatug.io and datatug.ai today, gains datatug.app.

### The new DataTug.io home

It is the front door for people who install, script, self-host or build on DataTug:

- the one-line install command and a link to the docs, at the top;
- the ways in: the CLI and its terminal interface, the MCP server and the agent API, and the skills plugin (which links to DataTug.ai);
- the open formats: project files in Git, TugQL, ModelSpec and MeaningGraph;
- built on DataTug: Incidentius;
- built with: inGitDB, DALgo and SpecsCore;
- one line that points to the product, DataTug.app.

At launch this page is slim; a fuller one follows. He judges pages from the rendered result ("I need to see to judge", `2026-10-02-founder-rulings.md`), so this list is a brief, not approved copy.

### Shared, not copied

The target is that what appears on more than one site comes from `packages/site-kit`: the strip that links the three sites, the pricing summary, the Ask composer, the app's addresses, and the short lines that point from one site to another. Today `apps/io` has its own header, footer, layout and stylesheet, and the home page's English copy is written into its components; `apps/app` starts from a copy of that chrome, and the home page's copy first moves into dictionaries so that Russian can be added.

### How one domain serves a landing and an app

The landing is a third site in this repository, `apps/app`, deployed as its own static Worker (`datatug-app-landing`) and attached to datatug.app by path routes. A Worker on a route answers before the Worker that holds the domain; the sign-in route above already works this way on this zone. The app's Worker and `app.incidentius.com` are not changed, and each site deploys on its own.

Cloudflare's rules shape the routes. A pattern may end in `*` and may not contain a query string; a pattern without `*` matches only the exact address with no query string. So:

- `datatug.app/en/*`, `/ru/*`, `/static/*`, `/.well-known/*` and `/sitemap*` are wildcard routes and work with any query string;
- `/robots.txt`, `/favicon.ico` and `/favicon.svg` are exact routes; with a query string they fall through to the app, which is acceptable for these three;
- the root cannot be a route. An exact `datatug.app/` would miss `datatug.app/?utm_source=reddit`, which is exactly the visitor this work is for, and `datatug.app/*` is the whole domain;
- `/en` and `/ru` without the slash, and the four addresses people know from datatug.io (`/pricing`, `/terms`, `/privacy`, `/compare`, with or without the slash), cannot be wildcard routes either: `/pricing/*` would take the payment's return address `/pricing/return`, and an exact route misses `datatug.app/ru?utm_source=…`.

What routes cannot do, zone rules do, because a rule matches a path whatever the query string:

| Zone rule on the host `datatug.app` | What it does |
|---|---|
| Rewrite: path is `/` | Serves `/en/` and keeps the query string; the address bar still shows `datatug.app/` |
| Redirect: path is `/en` or `/ru` | To the same path with a slash, query string kept |
| Redirect: path is `/terms`, `/privacy` or `/compare`, with or without the slash; `/pricing` is added when the pricing page moves (step 4) | To `/en/<page>/`, query string kept |
| Redirect: host is `www.datatug.app` (with a proxied DNS record for `www`) | To the bare domain, path and query string kept |

These rules are zone settings, not files of a deploy, so they are declared in a script in this repository (`apps/app/scripts/zone-rules.mjs`: show, apply, remove) and the landing's post-deploy smoke test requests `datatug.app/` and `datatug.app/?utm_source=x`, so a lost rule is noticed. Switching the rewrite rule off restores today's behaviour for `/`.

Two things about the rewrite rule are not established:

- **The documentation does not settle whether a rewritten path is matched against Worker routes.** The Rules pages say rewrites run before a Worker executes; the only page that orders routing against rules ("Page Rules with Workers") puts the routing decision first, and it is about Page Rules. It is proved on the live zone with a throw-away path before the real rule. If the app answers the probe, nothing breaks (the app goes on answering `/`), and the first fallback is taken.
- **The token on the founder's machine may not create zone rules** (tried on 2026-10-09: "request is not authorized"; it may create Worker routes and DNS records). The founder is asked for one step: add the rule permissions to that token, or create the four rules by hand from the script's output.

The zone is on Cloudflare's Free plan, which allows ten rewrite rules and ten redirect rules; four are used.

If the rewrite does not reach the landing's route, the root is served in the first of these ways that is available:

1. **An exact route for the bare `datatug.app/`, plus a redirect rule that acts only when `/` arrives with a query string** and sends it to `/en/` with the query string kept (keeping it must be switched on; it is off by default). Both parts are documented. `/` stays the home page and its canonical address, link previews of the bare address get the landing, and redirects to `datatug.app/` stay at one hop. Only an arrival with tracking parameters sees `/en/` in the address bar.
2. **The exact route alone,** when no rule can be created. An arrival at `/` with a query string then reaches the app, which sends it on to `/home`: not the landing, and not broken. This needs no rule permission, so it is also what the root can run on while the permission is awaited.
3. **A redirect inside the app's page** for a full page load of `/` with a query string, on the host `datatug.app` only (the page is shared with `app.incidentius.com` and local development). It costs a change in the app, and a client that runs no script (a link preview, the smoke test) still gets the app's page.

Two more mechanisms would serve the root with any query string: a route for the whole domain to a small Worker script that passes application paths through, and the single combined Worker of alternative E. Both put a script in front of every request to the app. On the Workers Free plan, which is a separate subscription from the zone's plan and is assumed here, every one of those requests counts against the account's daily limit of 100,000, so both are ruled out unless the account has a paid Workers plan.

Whatever serves the root, the landing forwards an old CLI link (`datatug.app/#…`) only when the page is shown at the path `/`, which holds for the rewrite and for the exact route.

### The order of going live

1. **The landing appears beside the app.** Its Worker answers on `/en/*`, `/ru/*`, `/static/*`, `robots.txt` and the favicon, first with the home page, then with the inner pages other than pricing (ways to use, the knowledge graph, the comparison, terms, privacy). Every page is `noindex`. Nobody is linked to these addresses, so nothing a current user does changes, and the founder can judge each page on the real domain.
2. **The app's start page moves to `/home`,** and the sites' "Sign in" and "Open app" links point at the app's own addresses.
3. **The root is switched on:** the zone rules above. This is the visible change. By now every product page the home page links to, except pricing, is on the domain; its links to the docs, the install page and the AI page go to DataTug.io by design, and so does the "Ask" button until the live demo is switched on. Removing the root's route from `apps/app/wrangler.jsonc` with a commit and a deploy, and switching the root's zone rule off if one exists, undoes it.
4. **Pricing moves,** at a moment when no pricing pull request is open in either repository: the page goes live at `/en/pricing/`, the datatug.io page is deleted and redirected, the `/pricing` address joins the redirect rule, and then the app's links to it are repointed. Until then "Pricing" on the landing opens `datatug.io/pricing/`.
5. **The cutover,** close behind step 4, so that the pricing page is not left without an indexed copy for long. DataTug.io gets its new home, the other moved pages are deleted there and redirected, and the landing becomes indexable and gets its sitemap and the `/.well-known/*` and `/sitemap*` routes. The redirects of steps 4 and 5 ship as temporary ones (302) and become permanent (301) after the founder has looked at the result. Making them permanent is the one step here that cannot be rolled back: browsers and search engines remember it.

## Alternatives Considered

**A. Keep the split of 2026-05-15: DataTug.io is the front door and DataTug.app is only the app.** It lost because the founder wants to name DataTug.app in public ("much more organic/flawless to say "I develop DataTug.app...""), and the address people would then type shows a signed-out app with no title beyond its name.

**B. Send signed-out visitors of datatug.app to datatug.io.** It lost because the address bar would then read datatug.io, which undoes the reason for naming DataTug.app, and because the edge would have to know who is signed in.

**C. Fold DataTug.io into DataTug.app and redirect the whole domain.** It lost on three counts. The install addresses `datatug.io/install/get-cli` and `get-cli.ps1` are in the CLI's README, in the docs and in users' shell history (which is why they still work, as redirects, now that the scripts' canonical home is DataTug.app: see "Decision of 2026-10-15"). The documentation is English only and would land under a locale prefix. And the founder wants DataTug.io kept: "DataTug.io is supposed to become DataTug platform main website".

**D. Copy the home page to DataTug.app and leave DataTug.io as it is.** It lost because two identical homes drift apart and compete for the same searches, and because the founder's answer on single copies was "probably preferably yes".

**E. One combined Worker, as assetus.app has: the landing is built into the app's deploy and a Worker script splits the paths.** It works in the fleet today, and it handles the root with any query string. It lost first place because the landing would have to be built inside `datatug/datatug-apps` (the site kit lives here), a copy fix on the landing would redeploy the app, the app's Worker would gain a script that runs on every request, and that script would need a rule to leave `app.incidentius.com` alone. It is the last fallback.

## MVP Scope

One cutover in English, plus a Russian home page, live before the first public post that names DataTug.app.

It is done when all of these are true on the live domains:

- `datatug.app`, `datatug.app/?utm_source=x` and `www.datatug.app` show the product landing, and the prices are reachable from it without leaving the domain. So is the demo, once the launch lane switches the live demo on; until then the "Ask" button opens the AI page on DataTug.io, as it does on datatug.io today;
- "Sign in" on datatug.app, datatug.io and datatug.ai opens the app's sign-in page, and "Open app" opens `/home`;
- a signed-in person who refreshes `/home`, or follows an old CLI link of the form `datatug.app/#project=…`, is in the app;
- Subscribe on `datatug.app/en/pricing/` reaches `/subscribe`, a payment returns to `/pricing/return`, and "Back to pricing" in the app opens the datatug.app page;
- `datatug.app/robots.txt` is a robots file, `/my` and a project address open the app, and `/pricing`, `/terms`, `/privacy` and `/compare` (with or without a trailing slash) redirect to their pages under `/en/`;
- the pages on datatug.app answer without `noindex`, and its sitemap lists them;
- `datatug.app/ru/` shows the home page in Russian;
- every moved DataTug.io address redirects to its new address with one hop, and no page exists on two domains;
- `datatug.io` shows the platform home, and `datatug.io/install/get-cli` and `get-cli.ps1` redirect (301, query string kept) to `datatug.app/install/get-cli` and `get-cli.ps1`, which return the files of `apps/app/public/install/` byte for byte (before 2026-10-15 datatug.io served the same bytes itself);
- on `app.incidentius.com`, `/` goes to `/incidents`, and `/robots.txt`, `/en/` and `/home` are still answered by the app.

Russian versions of the inner pages and the fuller DataTug.io home come after that.

## Not Doing (and Why)

- Moving the docs off DataTug.io — their addresses are in the CLI's README and users' shell history. (The install scripts did move on 2026-10-15, with permanent redirects left behind: see "Decision of 2026-10-15".)
- Changing DataTug.ai or the DataTug.io AI page — DataTug.ai's positioning is clear and stays as it is
- Translating the documentation or the legal text into Russian — the docs are a far larger commitment than the landing, and a translated legal text is a second contract to keep true
- Changing prices or the wording of the pricing page — the page moves as it is; its wording belongs to the pricing work
- A blog on DataTug.app — the blog stays on DataTug.io until there is a second post to place
- Sending signed-in visitors from `/` straight into the app — the landing shows an "Open app" button first; revisit with real usage
- Pages for iOS, Android or desktop apps — none of them exists
- Changing `app.incidentius.com` — it has its own landing at incidentius.com and keeps the app on every path
- A web app manifest — the app has none linked today, so no installed app has a start address to move
- Measuring visits — neither site carries analytics and the privacy page says optional analytics are off; adding them is a separate decision

## Decision of 2026-10-15: the install scripts live on DataTug.app

**Founder decision, 2026-10-15:** `https://datatug.app/install/get-cli` and `https://datatug.app/install/get-cli.ps1` are the canonical, and the only advertised, addresses of the CLI install scripts; `datatug.io` redirects to them. This replaces the earlier ruling in the table above that the two addresses "stay and never move" on DataTug.io.

Why: datatug.app already serves the scripts from the one place that is deployed with the product, the CLI's installers belong with the product's own domain rather than a developer-docs domain, and a single source removes three byte-identical copies that had to be kept in step. The old addresses are in the CLI's older READMEs, in the docs, in blog posts and in shell history, so they are not removed: `datatug.io/install/get-cli` and `get-cli.ps1` are permanent (301) redirects to `datatug.app/install/get-cli` and `get-cli.ps1`, kept for ever (`apps/io/redirects.mjs`; 301 rather than 308 because Windows PowerShell 5.1's `irm` does not follow a 308). Every page, document and snippet of this repository, the CLI's README and the `datatug-install` skill advertise the DataTug.app addresses; `apps/app/public/install/` is the one source and no other site carries a copy (a test pins it).

**Superseded in part, founder decision of 2026-11-04:** the scripts moved to the root of DataTug.app. `https://datatug.app/get-cli` and `https://datatug.app/get-cli.ps1` are now the canonical addresses, beside the new `https://datatug.app/run-cli` and `run-cli.ps1` (install or update the CLI when needed, then run it with the given arguments). Each is an exact Worker route (`apps/app/wrangler.jsonc`); `datatug.app/install/get-cli` and `get-cli.ps1` are permanent 301 redirects to the root addresses, and the datatug.io redirects point straight at them (one hop). Details: `apps/app/README.md`, "Addresses".

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|------|------------|-----------------|
| Must-be-true | A zone rule that rewrites `/` to `/en/` is applied before Worker routes are matched, so the landing's `/en/*` route answers the root. The documentation does not say so. | On the live zone: a rule that rewrites a throw-away path to a path only a route answers, then a request for it with and without a query string. If the app answers, take the first fallback named above. |
| Must-be-true | The token used for deploys may create Worker routes on the datatug.app zone, and a token is available that may create the zone rules and the `www` record. | The token on the founder's machine lists Worker and DNS edit rights on the zone (read from the API) and was refused when creating a rule (2026-10-09). The CI token's right to create routes is untested: the first deploy shows it. For each refusal the founder is asked for that one permission with exact directions. |
| Must-be-true | The app's start page can leave `/` without breaking the return from signing in, the GitHub callback, the checkout pages or the Incidentius profile's home. | The app's unit and journey tests, plus a signed-in walk on the live domain before step 3. Sign-in is a popup, or a redirect that returns to the page it started from, and `/` is no longer a page of the app, so neither passes through `/`. |
| Must-be-true | The install scripts are served byte for byte as before. | The post-deploy smoke test of datatug.io compares `get-cli` today; `get-cli.ps1` is added to it. **Since 2026-10-15** the smoke test of datatug.app checks both scripts and a plain-text 404 under `/install/`, and the smoke test of datatug.io checks that both old addresses answer a 301 to datatug.app, with and without a query string. |
| Should-be-true | The DataTug.io home page suits DataTug.app (founder: "I like current .io landing and I think it suits a lot to .app"). | He looks at `datatug.app/en/` in step 1. |
| Should-be-true | Nothing depends on a full page load of `datatug.app/?…` reaching the app. | A search of the app, the CLI and the sites found none; the app's journey tests run against the new start address. |
| Should-be-true | Services that hold a link to the legal pages on datatug.io accept a redirect or can be repointed. | Not checked. See the open question. |
| Should-be-true | Search engines follow the redirects without a lasting loss. | No traffic numbers were available; the enhanced datatug.io home went live on 2026-10-02, a week before this Idea. Watch the search console after step 5. |
| Might-be-true | The Russian home page earns visits. | Not measured for now: the sites carry no analytics. |
| Might-be-true | Developers use the new DataTug.io home rather than going straight to the docs. | Not measured for now, for the same reason. |

## SpecsCore Integration

- **New Features this would create:** none has been written, because the plan implements from this Idea. If they are written, they are, in this repository, `app-landing` (the DataTug.app landing site, its addresses, its Worker and the zone rules) and `io-platform-home` (the new DataTug.io home).
- **Existing Features affected:** in this repository, under `website`: `home`, `pricing`, `compare`, `privacy`, `terms` and `knowledge-base` move to DataTug.app; of `apps`, the `web`, `ios` and `android` pages are retired and `cli` stays; `ai` stays. In `datatug/datatug`, the approved feature `product-profiles`: its criterion `hostname-selects-home` says a signed-in user who opens the application root on `datatug.app` lands on the workspace. It is amended: for the DataTug profile the application's start address is `/home`, and the root of `datatug.app` is the landing.
- **Dependencies:** the start-page change in `datatug/datatug-apps` must be live before the root is switched on; the pricing page moves only while no pricing pull request is open in this repository; Worker routes need a deploy token that may create them, and the zone rules and the `www` record need a token with the rule permissions or a step by the founder.

## Open Questions

- Which outside services hold a link to `datatug.io/terms` or `datatug.io/privacy` (the payment provider, the sign-in consent screens, the GitHub App)? They are listed and repointed when the legal pages move; until then the redirects keep those links working.

---
*This document follows the https://specscore.org/idea-specification*
