---
format: https://specscore.md/plan-specification
status: In Review
---
# Plan: DataTug.app Landing and Domain Cutover

**Status:** In Review
**Source:** idea:datatug-domain-roles
**Date:** 2026-10-09
**Owner:** alex
**Supersedes:** —

## Summary

Give DataTug.app a product landing at `/`, `/en/*` and `/ru/*` with the app on every other path, then move the product pages there from DataTug.io and give DataTug.io its platform home. The work is in `datatug/websites` (a new site `apps/app`, then `apps/io`), `datatug/datatug-apps` (the start page's address and the links to moved pages), the Cloudflare zone `datatug.app` (routes, zone rules, one DNS record), and two small follow-ups in `datatug/datatug` and `datatug/datatug-cli`. Russian versions of the inner pages and the fuller DataTug.io home are not in this plan.

No Feature specs are written first: the founder's instruction was to implement from the Idea. The `website` feature specs of the pages that move or retire are brought up to date with the cutover (Task 12).

## User journey

Written in the visitor's words. Each line ends with what must be true then.

1. I read a post that says "I'm building DataTug.app" and type `datatug.app`, or click a link that carries tracking parameters. **The product page appears with its headline and nothing asks me to sign in.** The address bar says `datatug.app`; for a link with tracking parameters it may say `datatug.app/en/`, if the root runs on the Idea's first fallback.
2. I switch the language. **The same page is in Russian at `datatug.app/ru/`.**
3. I press the button of the "Ask" section. **While the live demo is off, the AI page on DataTug.io opens, as it does from datatug.io today.** Once the launch lane switches the live demo on, I am in the app's demo on the same domain; this plan does not switch it.
4. I open "Pricing" and press Subscribe. **I read the prices on datatug.app, I am asked to sign in on `datatug.app/subscribe`, and after paying on the test rail (`checkout=test`) I am back in the app; "Back to pricing" there opens the datatug.app page.**
5. I press "Sign in" on datatug.io, and sign in. **I am on `datatug.app/home` and see my projects.** I refresh the page without doing anything else. **I am still in the app, on `/home`.**
6. The next day I type `datatug.app` again while signed in. **I see the landing, and one press on "Open app" shows my projects.**
7. I am a developer and press "DataTug.io" in the strip that links the sites. **The platform home shows the install command, and `datatug.io/install/get-cli` and `get-cli.ps1` return the same bytes as the files in this repository.**
8. I follow an old link to `datatug.io/pricing`. **I end on `datatug.app/en/pricing/` after one redirect.**
9. I follow the link the CLI once wrote into my project's README, `datatug.app/#project=…`. **The app opens, as it did before.**
10. I use Incidentius. **On `app.incidentius.com`, `/` goes to `/incidents`, and `/robots.txt`, `/en/` and `/home` are still answered by the app.**

The whole journey is walked on the live domains at the end (Task 14). Steps 1, 2, 3, 7, 8, 9 and 10, and the signed-out half of 5 (`/home` loads and survives a reload), are a scripted browser test against production. Steps 4 to 6 need one real sign-in and the test payment rail, so they are walked by hand once.

## Approach

The order follows "The order of going live" in the Idea: every step before the root is switched on changes nothing a current user sees, and the one step that cannot be rolled back (permanent redirects) comes last, after the founder has looked.

- **Additive first.** The landing is a new site next to the two existing ones. `apps/io` and `apps/ai` are not edited until their own tasks, so datatug.io keeps working unchanged while the landing is built and judged on the real domain at `/en/`.
- **The app before the root.** The app's start page gets its own address, and every "open the app" link points at it, before the root of datatug.app stops reaching the app.
- **Pricing on its own.** The launch lane edits the pricing page and the app's checkout. Pricing moves in two short tasks, the site first and the app second, taken when no pricing pull request is open in either repository, and the page is never copied.
- **Copies are compared before the original is deleted.** The home page and the inner pages exist in both sites between Task 1 and Task 12. The landing reads the same pricing data module as datatug.io, and Task 12 compares each copied page with its original before deleting the original.
- **Roles.** Implementers (Sonnet) work each in a `wb` worktree and stop at an open pull request. An independent reviewer (Opus) reviews every pull request against its exact head. This session lands its own pull requests with `wb pr land`; the launch lane lands its own. Zone rules and DNS are applied by this session from the script of Task 7.

Rolling back:

- **Task 1:** remove the landing Worker's routes (this is required: reverting the pull request alone removes the deploy workflow and leaves the Worker and its routes live), then revert the pull request.
- **Task 2:** once Tasks 1 and 6 are live, first repoint their "Open app" links to the bare domain, then revert.
- **Task 8:** switch the rewrite rule off, or remove the root's route. Switching a rule off needs the rule permission; if the founder created the rules by hand, only he can undo the visible change, so the permission is preferred.
- **Tasks 9, 10 and 12** ship temporary redirects: revert the app's pull request first, then the site's, and the old pages are back.
- **Task 15** is the one-way step.

## Tasks

### Task 1: The landing site with the home page

**Id:** task-1
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** —
**Status:** in_progress

A new site `apps/app`: today's datatug.io home page in English (`/`, `/en/`) and Russian (`/ru/`), every other file under `/static/`, not indexed, with its own static Worker `datatug-app-landing` on the routes `/en/*`, `/ru/*`, `/static/*`, `/en`, `/ru`, `robots.txt` and the favicon, its CI jobs, its deploy workflow and a post-deploy smoke test. The page forwards an arrival at `/` that carries an unknown fragment to `/home`. Nothing under `apps/io` or `apps/ai` changes. Its review checks that the page reads prices from the same data module as datatug.io, not from a copy.

### Task 2: The app's start page at `/home`

**Id:** task-2
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-apps
**Depends-On:** —
**Status:** in_progress

The DataTug profile's home path becomes `home`; `/` inside the app ends on `/home` (and on `/incidents` under Incidentius, as now); the one link that reloads `/` becomes in-app navigation; the demo page's "back to the site" list gains datatug.app. Pull request 231.

### Task 3: Amend the product-profiles criterion

**Id:** task-3
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug
**Depends-On:** 2
**Status:** planning

In the approved feature `product-profiles`, the criterion `hostname-selects-home` is amended: for the DataTug profile the application's start address is `/home`, and the root of `datatug.app` is the landing.

### Task 4: See the landing on the real domain

**Id:** task-4
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1, 2
**Status:** planning

After Tasks 1 and 2 are deployed (the page's "Open app" needs `/home`): confirm the CI token created the routes (if it was refused, ask the founder for that one permission), run the smoke test, check that `/my`, a project address and `/__/firebase/init.json` are answered as before, and show the founder `datatug.app/en/` and `/ru/`. His remarks, in either language, are fixed before Task 8.

### Task 5: The inner pages on the landing

**Id:** task-5
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1
**Status:** planning

"Ways to use", the knowledge graph, the comparison, terms and privacy are built at `/en/<page>/` in `apps/app`, not indexed, from the datatug.io pages, and the landing's links to them stay on the domain. Links from them to pages that stay on datatug.io are full addresses. The datatug.io pages are untouched until Task 12. The founder is shown the pages on the real domain when they are deployed.

### Task 6: The sites open the app at its own addresses

**Id:** task-6
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1, 2
**Status:** planning

Once `/home` is live: "Sign in" on datatug.io and datatug.ai goes to `datatug.app/login`, and "Get started", "Open app" and the kit's app address go to `datatug.app/home`, through the two constants Task 1 adds to `packages/site-kit`. The pinned hand-off fixtures and the tests that assert the old address are updated in the same pull request.

### Task 7: The zone rules as a script

**Id:** task-7
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1
**Status:** planning

A pull request, no live change: `apps/app/scripts/zone-rules.mjs` (show, apply, remove, and a probe on a throw-away path) declares the zone rules of the Idea and the `www` DNS record, with the `/pricing` address left out until Task 9. The landing gains the exact route for the bare `datatug.app/` as a switch that is off, and the smoke test's root checks cover the rewrite and the Idea's first two fallbacks.

### Task 8: Switch on the root

**Id:** task-8
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 3, 4, 5, 6, 7
**Status:** planning

Live operations, in this order. Walk steps 5 and 6 of the journey signed in while the root still reaches the app. Ask the founder for the rule permission on the token (or for the rules created by hand). With the permission, run the probe; apply the rewrite if a rewritten path reaches the landing's route, otherwise the Idea's first fallback (the exact route plus the redirect for `/` with a query string), and tell the founder which one is live. Without the permission, the root runs on the exact route alone until it arrives. Apply the other rules and the `www` record, turn on the smoke test's root checks, and walk steps 5 and 6 again.

### Task 9: Move the pricing page

**Id:** task-9
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 5, 8
**Status:** planning

Taken only while no pricing pull request is open in `datatug/websites` or on the checkout files of `datatug/datatug-apps`. The pricing page, its data, its checkout hand-off and its tests move to `apps/app` at `/en/pricing/` (the data module goes to `packages/site-kit`, because `apps/ai` imports it); `datatug.io/pricing` redirects there, and `datatug.io/subscribe` and `/pricing/return` redirect to the same paths on datatug.app with the query string kept, all as temporary redirects. The `/pricing` address joins the zone's redirect rule. The app's existing links to `datatug.io/pricing/` keep working through the redirect.

### Task 10: The app links to the prices and the legal pages on DataTug.app

**Id:** task-10
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-apps
**Depends-On:** 9
**Status:** planning

After Task 9 is deployed, so that the pages exist: "Plans and pricing", "Back to pricing" and the checkout page's terms and privacy links point at the datatug.app pages.

### Task 11: The new DataTug.io home, shown before it replaces anything

**Id:** task-11
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 6
**Status:** planning

The slim platform home of the Idea is built in `apps/io` behind a preview address that only preview builds emit (the repository's existing `PREVIEW_ROUTES` mechanism) and shown to the founder as a rendered page. His remarks are fixed here; the page replaces the home page in Task 12.

### Task 12: The cutover on DataTug.io

**Id:** task-12
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 8, 9, 11
**Status:** planning

The platform home becomes `datatug.io/`. Each moved page is compared with its copy on the landing, then deleted from `apps/io` and redirected with a temporary redirect; so are the retired `/apps/web`, `/apps/ios` and `/apps/android`; the existing redirects are retargeted so each takes one hop; the hand-kept `sitemap.xml` and `llms.txt` are updated. The home page's tests and pinned fixtures move with the page, and `get-cli.ps1` joins the smoke test. The `website` feature specs of the moved and retired pages are updated or archived with `specscore`.

### Task 13: The landing becomes indexable

**Id:** task-13
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 12
**Status:** planning

Right after Task 12 is live: the landing's deploy drops `noindex`, emits its sitemap and names it in `robots.txt`, and gains the `/sitemap*` and `/.well-known/*` routes.

### Task 14: Walk the whole journey on the live domains

**Id:** task-14
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 10, 13
**Status:** planning

A browser test against production, kept in `apps/app` and runnable after any deploy, walks the journey's scripted steps and every line of the Idea's "done when" list that needs no account: the root with and without tracking parameters and with `www`; "Sign in" on each of the three sites reaching the app's sign-in page; the four redirect addresses with and without the slash; no `noindex` and a sitemap that lists the pages; every moved datatug.io address in one hop; the install scripts' bytes; and the four Incidentius checks. Steps 4 to 6 are walked by hand once. The founder is shown the result, with anything that differs from the list named.

### Task 15: Make the redirects permanent

**Id:** task-15
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 14
**Status:** planning

After the founder has looked at the cutover and says so: the temporary redirects of Tasks 9 and 12 become permanent (301). This is the one step that cannot be rolled back.

### Task 16: The CLI opens `/home`

**Id:** task-16
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-cli
**Depends-On:** 2
**Status:** planning

The terminal's hand-off to the web opens `datatug.app/home` where it opens the bare domain today, and the links the CLI writes into a project's README name the app's address. Old releases keep working through the landing's forward (Task 1); this removes the extra step for new ones.

## Open Questions

- The founder's step for Task 8: add the rule permissions (rewrite rules and redirect rules on the zone `datatug.app`) to the API token on his machine, or create the rules by hand from the script's output. Asked on 2026-10-09; the root can run on the exact route alone until it is done.
- Which outside services hold a link to `datatug.io/terms` or `datatug.io/privacy` (the payment provider, the sign-in consent screens, the GitHub App)? These are console settings only the founder can change. The temporary redirects keep the links working; they are listed for him before Task 15.
- If the rewrite probe fails and the founder prefers the address bar to keep `datatug.app/` for tracked links over the first fallback, the remaining options are in the Idea; that choice is his, and it is put to him in Task 8 only if the probe fails.

---
*This document follows the https://specscore.md/plan-specification*
