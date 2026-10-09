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

### His answers to the four questions put to him the same day (verbatim)

| Question put to him | His answer |
|---|---|
| Approve the role split? DataTug.app is the product, DataTug.io is the platform site for developers, and DataTug.ai stays as it is. | "approved" |
| Does "move" mean one copy only? A moved page is deleted from .io and its old address redirects. | "probably preferably yes, but I can see situation when we have similar pages but with different content attacking different angles" |
| Do pricing, terms and privacy go to .app? | "Not sure - I'm a developer, not marketer. I don't mind either." |
| Should the .app landing go live before the first "I'm building DataTug.app" post? | "yes" |

After the proposal he added: "You can implement and deploy once ready - we can always correct or rollback if anything not right".

Everything in this document that is not inside quotation marks is the agent's proposal or the agent's reading of those words.

### What the three domains serve today (measured 2026-10-09)

- **datatug.app** is the Angular and Ionic app, served on every path by the Worker `datatug-apps` of `datatug/datatug-apps`. The page title is "DataTug.app" and there is no description. `datatug.app/robots.txt` answers with the app's HTML page and status 200, so there is no robots file and no address ever answers "not found". `www.datatug.app` does not resolve. The same Worker and the same bundle also serve `app.incidentius.com`.
- **datatug.io** is `apps/io` in this repository: the home page ("Any data. Your questions. Real answers."), pricing with Subscribe buttons that hand the buyer to `datatug.app/subscribe`, terms, privacy, the comparison page, "Ways to use", the knowledge graph page, the documentation and the install scripts. English only.
- **datatug.ai** is `apps/ai` in this repository, in English and Russian, and still marked `noindex`.

### Earlier decisions this touches

- The Idea [datatug-io-website-structure](archived/datatug-io-website-structure.md) (approved 2026-05-15) set ".io = platform, docs, CLI, MCP, plugins; .app = hosted UI". It considered putting the web app's landing on datatug.app (its alternative D) and rejected it. It also listed "The `.io` (marketing/docs) and `.app` (hosted UI) split is the durable brand decision" as an assumption that must be true, with the note "if revisited, the `/apps/web` page and footer cross-links collapse". The founder has now revisited it, so this Idea supersedes that one.
- `datatug/backstage`, `docs/decisions/2026-10-02-sites-stack.md`: "datatug.io stays canonical for docs, downloads and install; datatug.ai carries the AI + meaning narrative" (recorded there as an agent inference, not a founder ruling). Both halves stay true under this Idea.
- `sneat-co/backstage`, `docs/decisions/0001-root-mounted-app-routing.md` (accepted 2026-07-01) is the fleet's address contract, and it is the structure the founder described: the landing owns `/`, `/{locale}/*`, `/static/*`, `/.well-known/*`, `robots.txt` and the sitemap; the application owns every other path; locales are an explicit list, because `/my` is an application route. assetus.app runs this contract today.

### Other work in the same repositories

Another session (the DataTug launch lane) lands work in this repository and in `datatug/datatug-apps`. On 2026-10-09 it merged pull request 67 here, which changes the pricing page, and `datatug/datatug-apps` had seven merges to `main` that day.

## Recommended Direction

### One job per domain

| Domain | Its job | Who it is for | Main action |
|---|---|---|---|
| DataTug.app | The product: what it is, what it costs, sign up, use it | People with data to explore or investigate | Try the demo, open the app |
| DataTug.io | The platform: everything you install, script, self-host or build on | Developers | Install the CLI, read the docs |
| DataTug.ai | AI and meaning (unchanged) | People who build with AI agents | Ask DataTug, install the skills plugin |

Each domain can be named in one spoken sentence: "I'm building DataTug.app, a tool to explore and investigate data." "It's open source: the CLI, docs and MCP server are at DataTug.io." "DataTug.ai shows how AI uses the meaning of your data."

### Addresses on DataTug.app

They follow the fleet's contract (ADR 0001 above):

| Address | Serves |
|---|---|
| `/` | The English home page |
| `/ru/` | The Russian home page |
| `/en/<page>`, `/ru/<page>` | Every other public page, for example `/en/pricing` |
| `/static/*` | The landing's images, styles and scripts |
| `/robots.txt`, `/sitemap-index.xml` and its parts, `/.well-known/*` | Themselves |
| Every other path | The app |

`/en/` shows the English home page too and names `/` as its canonical address. The locale list is explicit (`en`, `ru`), so `/my` stays an application route.

### Where each DataTug.io page goes

| Today on DataTug.io | Proposal |
|---|---|
| `/` (the home page, with the Ask demo, the capabilities, the pricing summary and Incidentius) | Moves to `datatug.app/` and `/ru/` |
| `/pricing`, `/subscribe`, `/pricing/return` | Moves to `datatug.app/en/pricing`; `/subscribe` and `/pricing/return` are already application routes on datatug.app |
| `/terms`, `/privacy` | Moves to `datatug.app/en/terms` and `/en/privacy` |
| `/compare`, `/ways-to-use`, `/knowledge-graph` | Moves to `datatug.app/en/…` as product pages |
| `/apps/web` | Retired: it is a landing for datatug.app hosted on another domain |
| `/apps/ios`, `/apps/android` | Retired: they are coming-soon pages for apps that do not exist |
| `/ai`, `/ai/skills` | Unchanged plan: they go to DataTug.ai once it is indexable (`apps/io/redirects.mjs`, `SKILLS_MOVED_TO_AI`) |
| `/docs/*` | Stays |
| `/install`, `/install/get-cli`, `/install/get-cli.ps1` | Stays and never moves |
| `/agent-instructions/install`, `/apps/cli`, `/built-with`, `/blog` | Stays |

### One copy of each page

A moved page is deleted from DataTug.io and its old address answers with a permanent redirect to the new one. No page exists as a copy on two sites. Two sites may each have a page on the same subject when each is written for its own audience, which is the case the founder named ("similar pages but with different content attacking different angles"). Example: "Ways to use" on DataTug.app describes the product's workspaces; the CLI page on DataTug.io tells a developer how to install and script it. The wording of this rule is the agent's.

### Pricing, terms and privacy move to DataTug.app

This is the agent's recommendation; the founder's answer was "I don't mind either." Today one purchase crosses two domains: the buyer reads prices on `datatug.io/pricing`, pays on `datatug.app/subscribe` and comes back to `datatug.app/pricing/return`. After the move the price, the payment and the return are on one domain, and the terms sit on the domain of the service they govern. The page moves as it is: no price and no wording changes here.

### The new DataTug.io home

It is the front door for people who install, script, self-host or build on DataTug:

- the one-line install command and a link to the docs, at the top;
- the ways in: the CLI and its terminal interface, the MCP server and the agent API, and the skills plugin (which links to DataTug.ai);
- the open formats: project files in Git, DTQL, ModelSpec and MeaningGraph;
- "Built on DataTug": Incidentius;
- "Built with": inGitDB, DALgo and SpecScore;
- one line that points to the product: "Looking for the app? DataTug.app".

At launch this page is slim; a fuller one follows. The founder judges pages from the rendered result, so the wording above is a brief, not approved copy.

### Shared, not copied

These appear on more than one site and come from `packages/site-kit`, so they cannot drift apart:

- the header, the footer and the strip that links the three sites;
- one paragraph on DataTug.io that says what DataTug is and links to DataTug.app;
- the install one-liner on DataTug.app, linking to the docs on DataTug.io;
- one line on DataTug.io that says the CLI is free and that hosted plans are at DataTug.app (no price table);
- the Incidentius block.

### How one domain serves a landing and an app

The landing is a third site in this repository, `apps/app`, beside `apps/io` and `apps/ai`, in English and Russian like DataTug.ai. It is deployed as its own Worker and attached to datatug.app by path routes for exactly the addresses in the table above. Cloudflare runs a Worker on a route in front of the Worker that holds the custom domain ([Custom Domains, "Interaction with Routes"](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#interaction-with-routes)). So the app's Worker and `app.incidentius.com` need no change, each site deploys on its own, and removing the routes restores today's behaviour.

One change in `datatug/datatug-apps` is required first: the app's start page is `/` today (and so is the installed app's start address), so it needs an address of its own. Otherwise a signed-in person who refreshes the page, or returns from signing in, would be shown the landing.

### The order of going live

1. The landing Worker answers on `/en/*`, `/ru/*`, `/static/*`, `robots.txt` and the sitemap. Nobody is linked to these addresses today, so nothing a current user sees changes, and the landing can be checked on the real domain at `/en/`.
2. The app's start page gets its own address, and the app's own links to "home" use it.
3. The route for `datatug.app/` is switched on. This is the one visible change. Removing that route undoes it.
4. DataTug.io gets its new home; the moved pages are deleted there and redirected; links to them in the CLI, the app, the plugin and DataTug.ai are repointed.

The pricing page is being changed by the launch lane (pull request 67 merged on 2026-10-09). Its move is one short step taken when no pricing pull request is open, so that two sessions do not edit one page at the same time.

## Alternatives Considered

**A. Keep the split of 2026-05-15: DataTug.io is the front door and DataTug.app is only the app.** It lost because the founder wants to name DataTug.app in public ("much more organic/flawless to say "I develop DataTug.app...""), and the address people would then type shows a signed-out app with no title beyond its name.

**B. Send signed-out visitors of datatug.app to datatug.io.** It lost because the address bar would then read datatug.io, which undoes the reason for naming DataTug.app, and because the edge would have to know who is signed in.

**C. Fold DataTug.io into DataTug.app and redirect the whole domain.** It lost on three counts. The install addresses `datatug.io/install/get-cli` and `get-cli.ps1` are written into `datatug/datatug-cli` 17 times and into users' shell history. The documentation is English only and would land under a locale prefix. And the founder wants DataTug.io kept: "DataTug.io is supposed to become DataTug platform main website".

**D. Copy the home page to DataTug.app and leave DataTug.io as it is.** It lost because two identical homes drift apart and compete for the same searches, and because the founder's answer on single copies was "probably preferably yes".

**E. One combined Worker, as assetus.app has: the landing is built into the app's deploy and a Worker script splits the paths.** It works in the fleet today, and it is the fallback if the trial of path routes fails. It lost first place because the landing would have to be built inside `datatug/datatug-apps` (the site kit lives here), a copy fix on the landing would redeploy the app, and the script would need a rule to leave `app.incidentius.com` alone.

## MVP Scope

One cutover in English, plus a Russian home page, live before the first public post that names DataTug.app.

It is done when all of these are true on the live domains:

- a person who types `datatug.app` (with or without tracking parameters, with or without `www`) sees the product landing, and can reach the demo and the prices without leaving the domain;
- a signed-in person reaches their projects from the landing in one click, and stays in the app when they refresh or return from signing in;
- `datatug.app/robots.txt` is a robots file, and `/my` and a project address still open the app;
- `datatug.app/ru/` shows the home page in Russian;
- every moved DataTug.io address redirects to its new address, and no page exists twice;
- `datatug.io` shows the platform home, and `datatug.io/install/get-cli` returns the same bytes as before;
- `app.incidentius.com` behaves as it did.

Russian versions of the inner pages and the fuller DataTug.io home come after that.

## Not Doing (and Why)

- Moving the docs or the install scripts off DataTug.io — their addresses are baked into the CLI and into users' shell history
- Changing DataTug.ai — its positioning is clear and stays as it is
- Translating the documentation or the legal text into Russian — the docs are a far larger commitment than the landing, and a translated legal text is a second contract to keep true
- Changing prices or the wording of the pricing page — the page moves as it is; its wording belongs to the pricing work
- A blog on DataTug.app — the blog stays on DataTug.io until there is a second post to place
- Sending signed-in visitors from `/` straight into the app — the landing shows an "Open app" button first; revisit with real usage
- Pages for iOS, Android or desktop apps — none of them exists
- Changing `app.incidentius.com` — it has its own landing at incidentius.com and keeps the app on every path

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|------|------------|-----------------|
| Must-be-true | A Worker attached by path routes answers before the Worker that holds the custom domain, including for `datatug.app/?utm_source=reddit` and for `/en` without a trailing slash. | Step 1 of the order above, on the real domain, before the root route is switched on: request `/en/`, `/en`, `/ru/`, `/robots.txt`, `/robots.txt?x=1`, `/my` and a project address, and read which Worker answered. If an exact route ignores addresses with a query string, use alternative E or a route for the whole domain that passes application paths through. |
| Must-be-true | The deploy token of this repository may create Worker routes on the datatug.app zone. | The first deploy of `apps/app`; if it is refused, the founder is asked for that one permission with exact directions. |
| Must-be-true | The app's start page can leave `/` without breaking the return from signing in, the GitHub callback, the installed app's start address, or the Incidentius profile's home. | The journey tests of `datatug/datatug-apps`, plus a signed-in check on the live domain before step 3. |
| Must-be-true | The install scripts are served byte for byte as before. | The post-deploy smoke test of datatug.io already compares them. |
| Should-be-true | The DataTug.io home page suits DataTug.app with small edits (founder: "I like current .io landing and I think it suits a lot to .app"). | He looks at `datatug.app/en/` in step 1. |
| Should-be-true | Services that hold a link to the legal pages on datatug.io (the payment provider, the sign-in consent screens, the GitHub App) accept a redirect or can be repointed. | Not checked. List them and repoint each when the legal pages move. |
| Should-be-true | Search engines follow the redirects without a lasting loss. | No traffic numbers were available; the enhanced datatug.io home went live on 2026-10-02, a week before this Idea. Watch the search console after step 4. |
| Might-be-true | The Russian home page earns visits. | Analytics after launch. |
| Might-be-true | Developers use the new DataTug.io home rather than going straight to the docs. | Clicks on the install command and the docs link. |

## SpecScore Integration

- **New Features this would create:** in this repository, `app-landing` (the DataTug.app landing site, its addresses and its Worker) and `io-platform-home` (the new DataTug.io home); in `datatug/datatug-apps`, a feature for the start page's own address and the reserved public paths.
- **Existing Features affected:** under `website`: `home`, `pricing`, `compare`, `apps`, `privacy`, `terms`, `knowledge-base` and `ai` (each either moves to DataTug.app or is retired, as the table above says).
- **Dependencies:** the start-page change in `datatug/datatug-apps` must be live before the root route is switched on; the pricing page moves only while no pricing pull request is open in this repository; Worker routes on the datatug.app zone need a deploy token that may create them.

## Open Questions

None at this time.

---
*This document follows the https://specscore.md/idea-specification*
