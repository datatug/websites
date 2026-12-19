---
format: https://specscore.org/plan-specification
status: Implemented
---
# Plan: DataTug.app Landing and Domain Cutover

**Status:** Implemented
**Source:** idea:datatug-domain-roles
**Date:** 2026-10-09
**Owner:** alex
**Supersedes:** —

## Summary

Give DataTug.app a product landing at `/`, `/en/*` and `/ru/*` with the app on every other path, then move the product pages there from DataTug.io and give DataTug.io its platform home. The work is in `datatug/websites` (a new site `apps/app`, then `apps/io`), `datatug/datatug-apps` (the start page's address and the links to moved pages), the Cloudflare zone `datatug.app` (routes, zone rules, one DNS record), and two small follow-ups in `datatug/datatug` and `datatug/datatug-cli`. Russian versions of the inner pages and the fuller DataTug.io home are not in this plan.

The founder has not approved this plan document and has not been asked to. It is executed on his go-ahead of 2026-10-09, given before it was written: "You can implement and deploy once ready - we can always correct or rollback if anything not right". Writing no Feature specs first is this session's reading of that sentence, not his words. The `website` feature specs of the pages that move or retire are brought up to date with the cutover (Task 12).

## User journey

Written in the visitor's words. Each line ends with what must be true then.

1. I read a post that says "I'm building DataTug.app" and type `datatug.app`, or click a link that carries tracking parameters. **The product page appears with its headline and nothing asks me to sign in.** The address bar says `datatug.app`; for a link with tracking parameters it may say `datatug.app/en/`, if the root runs on the Idea's first fallback. Until the zone rules of Task 8 exist, a link with tracking parameters still opens the app at `/home`.
2. I switch the language. **The same page is in Russian at `datatug.app/ru/`.**
3. I press the button of the "Ask" section. **While the live demo is off, the AI page on DataTug.io opens, as it does from datatug.io today.** Once the launch lane switches the live demo on, I am in the app's demo on the same domain; this plan does not switch it.
4. I open "Pricing" and press Subscribe. **I read the prices on datatug.app, I am asked to sign in on `datatug.app/subscribe`, and after paying on the test rail (`checkout=test`) I am back in the app; "Back to pricing" there opens the datatug.app page.**
5. I press "Sign in" on datatug.io, and sign in. **I am on `datatug.app/home` and see my projects.** I refresh the page without doing anything else. **I am still in the app, on `/home`.**
6. The next day I type `datatug.app` again while signed in. **I see the landing, and one press on "Open app" shows my projects.**
7. I am a developer and press "DataTug.io" in the strip that links the sites. **The platform home shows the install command, and `datatug.io/install/get-cli` and `get-cli.ps1` return the same bytes as the files in this repository.** *(Amended 2026-10-15, founder decision: the command now names `datatug.app/install/get-cli` and `get-cli.ps1`, which return the files of this repository, and the `datatug.io` addresses are permanent 301 redirects to them. See the Idea, "Decision of 2026-10-15".)*
8. I follow an old link to `datatug.io/pricing`. **I end on `datatug.app/en/pricing/` after one redirect.**
9. I follow the link the CLI once wrote into my project's README, `datatug.app/#project=…`. **The app opens, as it did before.**
10. I use Incidentius. **On `app.incidentius.com`, `/` goes to `/incidents`, and `/robots.txt`, `/en/` and `/home` are still answered by the app.**

The whole journey is walked on the live domains at the end (Task 14). Steps 1, 2, 3, 7, 8, 9 and 10, and the signed-out half of 5 (`/home` loads and survives a reload), are a scripted browser test against production. Steps 4 to 6 need one real sign-in and the test payment rail, so they are walked by hand once.

## Approach

The order follows "The order of going live" in the Idea: every step before the root is switched on changes nothing a current user sees, and the one step that cannot be rolled back (permanent redirects) comes last, after the founder has looked. That was the plan; the root went live early, see the founder's rulings below.

- **Additive first.** The landing is a new site next to the two existing ones. `apps/io` and `apps/ai` are not edited until their own tasks, so datatug.io keeps working unchanged while the landing is built and judged on the real domain at `/en/`.
- **The app before the root.** The app's start page gets its own address, and every "open the app" link points at it, before the root of datatug.app stops reaching the app.
- **Pricing on its own.** The launch lane edits the pricing page and the app's checkout. Pricing moves in two short tasks, the site first and the app second, taken when no pricing pull request is open in either repository, and the page is never copied.
- **Copies are compared before the original is deleted.** The home page and the inner pages exist in both sites between Task 1 and Task 12. The landing reads the same pricing data module as datatug.io, and Task 12 compares each copied page with its original before deleting the original.
- **Roles.** Implementers (Sonnet) work each in a `wb` worktree and stop at an open pull request. An independent reviewer (Opus) reviews every pull request against its exact head. This session lands its own pull requests with `wb pr land`; the launch lane lands its own. Zone rules and DNS are applied by this session from the script of Task 7. `specscore` verbs are run in a clone of `datatug/websites` (the older local clone's `origin` still points at the former name `datatug/datatug-io`, and lint fails there by design).

What the founder said after the plan was written, in his words (2026-10-09), and what was done with each:

- "I want / to be canonical page for /en/". The landing already built it that way: `/` and `/en/` are the same page and both name `/` as canonical.
- "/en/ like fine and should be served on /". The bare `datatug.app/` was switched to the landing the same day (pull request 72), ahead of Tasks 5, 6 and 7. The cost of going early: until Task 6 lands, "Sign in" on datatug.io and datatug.ai opens the landing, one press away from the app; until the zone rules exist, `datatug.app/?…` still opens the app; and until Task 5 lands, the landing's links to its inner pages (ways to use, the knowledge graph, the comparison, terms, privacy) leave the domain for datatug.io.
- "All main screen should be either /home or /main - not sure what's better". `/home` is kept (Task 2): that is this session's choice between his two, recommended to him the same day and not yet answered. His sentence says "All main screen", so it may already be meant for every app; that is the open question below.
- "Yes to move - I think it's more logical to be in app domain". His answer, after being asked whether pricing should be on the .app domain or on both, to the recommendation to move it. Task 9 does it: the page, its prices and its checkout hand-off are on `datatug.app/en/pricing/`, so a purchase no longer crosses two domains. The two hand-off pages on datatug.io (`/subscribe`, `/pricing/return`) are not turned into redirects, which differs from this plan's Task 9 text: they already forward to datatug.app with a closed list of parameters, and a plain redirect would be weaker.

Rolling back:

- **Task 1:** remove the landing Worker's routes (this is required: reverting the pull request alone removes the deploy workflow and leaves the Worker and its routes live), then revert the pull request.
- **Task 2:** the bare domain is the landing now, so Task 8 is rolled back first; then the "Open app" links of Tasks 1 and 6 are repointed to the bare domain; then revert.
- **Task 8:** in one reviewed commit, two edits: remove the line for `datatug.app/` from the routes in `apps/app/wrangler.jsonc`, and the smoke test's `--bare-root-is-landing` flag from `smoke-command` in the deploy workflow. `apps/app/tests/unit/deploy.test.mjs` needs no edit: it pins the other eight routes, accepts the root route present or absent, and requires the flag exactly when the route is present, so the verify job fails (and nothing deploys) if only one of the two edits is made; then let the deploy run. A route removed in the dashboard comes back at the next deploy, because the deploy applies the file. Once a zone rule for the root exists (the rewrite, or the fallback's redirect), remove it as well (`node apps/app/scripts/zone-rules.mjs remove root`, or `remove root-fallback`) and drop its smoke flag (`--root-is-landing`, or `--root-fallback`) in the same commit; that needs the rule permission, and if the founder created the rules by hand, only he can undo that part, so the permission is preferred.
- **Tasks 9, 10 and 12** ship temporary redirects: revert the app's pull request first, then the site's, and the old pages are back. For Task 9 also remove `/pricing` from the zone's redirect rule with the script. For Task 12, revert Task 13 first if it is live, or the pages are indexable on two domains.
- **Task 15** is the one-way step.

## Tasks

### Task 1: The landing site with the home page

**Id:** task-1
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** —
**Status:** complete
**Implemented-by:** datatug/websites@311a3d3e
**Note:** Landed and deployed 2026-10-09 (pull request 71); live at datatug.app/en/ and /ru/. The review's fixes landed the same day in pull request 73.
**Evidence:** https://github.com/datatug/websites/pull/71, https://github.com/datatug/websites/pull/73

A new site `apps/app`: today's datatug.io home page in English (`/`, `/en/`) and Russian (`/ru/`), every other file under `/static/`, not indexed, with its own static Worker `datatug-app-landing` on the routes `/en/*`, `/ru/*`, `/static/*`, `/en`, `/ru`, `robots.txt` and the favicon (and, since pull request 72, the bare `/`), its CI jobs, its deploy workflow and a post-deploy smoke test. The page forwards an arrival at `/` that carries an unknown fragment to `/home`. Nothing under `apps/io` or `apps/ai` changes. Its review checks that the page reads prices from the same data module as datatug.io, not from a copy.

**Annotation Amendment:** actor=claude-opus-5-5; at=2026-10-09T13:59:03Z; reason=Pull request 73 has landed since the note was written; before_sha256=7febce93a2a8c1f341f53fb6c16272ca5ae55476e932bc6bd6b0c0e3f5c3c37b
### Task 2: The app's start page at `/home`

**Id:** task-2
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-apps
**Depends-On:** —
**Status:** complete
**Implemented-by:** datatug/datatug-apps@c7fb7b42
**Note:** Landed and deployed 2026-10-09; datatug.app/home and app.incidentius.com/ -> /incidents checked in a browser.
**Evidence:** https://github.com/datatug/datatug-apps/pull/231

The DataTug profile's home path becomes `home`; `/` inside the app ends on `/home` (and on `/incidents` under Incidentius, as now); the one link that reloads `/` becomes in-app navigation; the demo page's "back to the site" list gains datatug.app. Pull request 231.

### Task 3: Amend the product-profiles criterion

**Id:** task-3
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug
**Depends-On:** 2
**Status:** complete
**Implemented-by:** datatug/datatug@75cb1b66
**Evidence:** https://github.com/datatug/datatug/pull/122

In the approved feature `product-profiles`, the criterion `hostname-selects-home` is amended: for the DataTug profile the application's start address is `/home`, and the root of `datatug.app` is the landing.

### Task 4: See the landing on the real domain

**Id:** task-4
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1, 2
**Status:** complete
**Note:** Routes created by the CI token; smoke test green on re-run; /my, /home and /__/firebase/init.json answered as before. Founder, 2026-10-09, after seeing the page: "/en/ like fine and should be served on /".
**Evidence:** https://github.com/datatug/websites/actions/workflows/deploy-app.yml

After Tasks 1 and 2 are deployed (the page's "Open app" needs `/home`): confirm the CI token created the routes (if it was refused, ask the founder for that one permission), run the smoke test, check that `/my`, a project address and `/__/firebase/init.json` are answered as before, and show the founder `datatug.app/en/` and `/ru/`. His remarks, in either language, are fixed before Task 8.

### Task 5: The inner pages on the landing

**Id:** task-5
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1, 2
**Status:** complete
**Implemented-by:** datatug/websites@7a07eb58
**Note:** Landed and deployed 2026-10-09; the five pages checked in a browser on datatug.app at 390 and 1280px.
**Evidence:** https://github.com/datatug/websites/pull/78

"Ways to use", the knowledge graph, the comparison, terms and privacy are built at `/en/<page>/` in `apps/app`, not indexed, from the datatug.io pages, and the landing's links to them stay on the domain. Links from them to pages that stay on datatug.io are full addresses. The datatug.io pages are untouched until Task 12. The founder is shown the pages on the real domain when they are deployed.

### Task 6: The sites open the app at its own addresses

**Id:** task-6
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1, 2
**Status:** complete
**Implemented-by:** datatug/websites@71f85a8d
**Note:** Landed and deployed 2026-10-09; Sign in and Get started pressed on live datatug.io and datatug.ai end on datatug.app/login and /home.
**Evidence:** https://github.com/datatug/websites/pull/74, https://github.com/datatug/websites/pull/76

Once `/home` is live: "Sign in" on datatug.io and datatug.ai goes to `datatug.app/login`, and "Get started", "Open app" and the kit's app address go to `datatug.app/home`, through the two constants Task 1 adds to `packages/site-kit`. Addresses the app itself serves (the demo and checkout hand-offs) keep the bare origin, so the pinned hand-off fixtures must not change; the tests that assert the old link address are updated in the same pull request. Pull request 74.

### Task 7: The zone rules as a script

**Id:** task-7
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1
**Status:** complete
**Implemented-by:** datatug/websites@42dbc088
**Note:** The script is on main and has not been run against the zone; four minor reporting points are in issue 80.
**Evidence:** https://github.com/datatug/websites/pull/77, https://github.com/datatug/websites/pull/79, https://github.com/datatug/websites/issues/80

A pull request, no live change: `apps/app/scripts/zone-rules.mjs` (show, apply, remove, and a probe on a throw-away path) declares the zone rules of the Idea and the `www` DNS record, with the `/pricing` address left out until Task 9. The route for the bare `datatug.app/` is not part of the script: it is one line in `apps/app/wrangler.jsonc` (live since pull request 72), and turning it on or off is a reviewed commit followed by the deploy, because the deploy applies the file and undoes a route changed anywhere else. The smoke test's root checks cover the rewrite and the Idea's first two fallbacks, and each check of a zone rule (the root fallback, the locale slash, the pages, `www`) is behind a flag of its own that the deploy workflow turns on only in the change that applies the rule; none is on yet. The smoke test also gains an overall deadline, so a domain that hangs fails the job with the list of checks that did not pass.

### Task 8: Switch on the root

**Id:** task-8
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 3, 4, 5, 6, 7
**Status:** complete
**Note:** Zone rules (root:rewrite, locale-slash:redirect, www:redirect and DNS record, pages redirects) applied to zone datatug.app and smoke-tested against production; smoke flags added to deploy-app.yml.
**Evidence:** https://github.com/datatug/websites/pull/72

The first half is done: the bare `datatug.app/` has been the landing since 2026-10-09 on the exact route alone (pull request 72, at the founder's order, before Tasks 5, 6 and 7). What remains, in this order, once the founder has added the rule permission to the token (or created the rules by hand): run the probe; apply the rewrite if a rewritten path reaches the landing's route, otherwise the Idea's first fallback (the redirect for `/` with a query string), and tell the founder which one is live. Apply `locale-slash` and `www` (the `www` record only together with its redirect rule, never alone; the script does both or neither). Apply `pages` only after Task 5's pages are live: until then `/terms`, `/privacy` and `/compare` are the app's and answer 200, and the rule would send them to pages that do not exist (the script refuses until each target is a page of the landing, and the smoke flag `--pages-redirects` checks the same). Turn on the smoke test's remaining root checks and walk steps 5 and 6 of the journey signed in.

**Annotation Amendment:** actor=claude-opus-5-5; at=2026-10-09T13:59:03Z; reason=The remainder also waits for Task 7's script, not only for the permission; before_sha256=fe4a75d1058610e321b69ab3b3ef1a59e83739dbab8ef91494afb87fb439099d
### Task 9: Move the pricing page

**Id:** task-9
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 5, 8
**Status:** complete
**Implemented-by:** a2adf7e68f2ecfdea758664eabf4d679d710ff64
**Note:** Landed and deployed 2026-10-10; datatug.app/en/pricing/ live with Pro checkout armed; datatug.io/pricing/ redirects (302) keeping query.
**Evidence:** https://github.com/datatug/websites/pull/81

Taken only while no pricing pull request is open in `datatug/websites` or on the checkout files of `datatug/datatug-apps`. The pricing page, its data, its checkout hand-off and its tests move to `apps/app` at `/en/pricing/` (the data module goes to `packages/site-kit`, because `apps/ai` imports it); `datatug.io/pricing` redirects there, and `datatug.io/subscribe` and `/pricing/return` redirect to the same paths on datatug.app with the query string kept, all as temporary redirects. The `/pricing` address joins the zone's redirect rule. The app's existing links to `datatug.io/pricing/` keep working through the redirect.

### Task 10: The app links to the prices and the legal pages on DataTug.app

**Id:** task-10
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-apps
**Depends-On:** 9
**Status:** complete
**Implemented-by:** datatug/datatug-apps@098db23d9209dd2471fe68497b08e20793d458ec
**Note:** Landed in datatug/datatug-apps#240; pricingUrl in product-profile and checkout links to pricing, terms and privacy point to datatug.app.
**Evidence:** https://github.com/datatug/datatug-apps/pull/240

After Task 9 is deployed, so that the pages exist: "Plans and pricing", "Back to pricing" and the checkout page's terms and privacy links point at the datatug.app pages.

### Task 11: The new DataTug.io home, shown before it replaces anything

**Id:** task-11
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 6
**Status:** complete
**Implemented-by:** 2e7461ef2f77733126afd6ad1fe68a70929c2200
**Note:** Landed in datatug/websites#85; platform home preview is available at /directions/platform/ in PREVIEW_ROUTES builds and approved by founder.
**Evidence:** https://github.com/datatug/websites/pull/85

The slim platform home of the Idea is built in `apps/io` behind a preview address that only preview builds emit (the repository's existing `PREVIEW_ROUTES` mechanism) and shown to the founder as a rendered page. His remarks are fixed here; the page replaces the home page in Task 12.

### Task 12: The cutover on DataTug.io

**Id:** task-12
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 8, 9, 11
**Status:** complete
**Note:** DataTug.io serves PlatformHome at /; 5 moved pages and 3 retired pages deleted and 302-redirected; structural redirects retargeted to 1 hop; get-cli.ps1 joins smoke test.

The platform home becomes `datatug.io/`. Each moved page is compared with its copy on the landing, then deleted from `apps/io` and redirected with a temporary redirect; so are the retired `/apps/web`, `/apps/ios` and `/apps/android`; the existing redirects are retargeted so each takes one hop; the hand-kept `sitemap.xml` and `llms.txt` are updated. The home page's tests and pinned fixtures move with the page, and `get-cli.ps1` joins the smoke test. The `website` feature specs of the moved and retired pages are updated or archived with `specscore`.

### Task 13: The landing becomes indexable

**Id:** task-13
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 12
**Status:** complete
**Note:** Dropped noindex; sitemap integration (@astrojs/sitemap) configured and referenced in robots.txt; wrangler routes /sitemap* and /.well-known/* added; build flag PUBLIC_SITE_INDEXABLE=true and smoke flag --indexable enabled.

Right after Task 12 is live: the landing's deploy drops `noindex`, emits its sitemap and names it in `robots.txt`, and gains the `/sitemap*` and `/.well-known/*` routes.

### Task 14: Walk the whole journey on the live domains

**Id:** task-14
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 10, 13
**Status:** complete
**Note:** Automated live-journey Playwright suite added to apps/app (test:journey) and verified 10/10 tests pass on live production domains.
**Evidence:** apps/app/tests/journey/live-journey.spec.ts

A browser test against production, kept in `apps/app` and runnable after any deploy, walks the journey's scripted steps and every line of the Idea's "done when" list that needs no account: the root with and without tracking parameters and with `www`; "Sign in" on each of the three sites reaching the app's sign-in page; the four redirect addresses with and without the slash; no `noindex` and a sitemap that lists the pages; every moved datatug.io address in one hop; the install scripts' bytes; and the four Incidentius checks. Steps 4 to 6 are walked by hand once. The founder is shown the result, with anything that differs from the list named.

### Task 15: Make the redirects permanent

**Id:** task-15
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 14
**Status:** complete
**Note:** Temporary redirects converted to permanent 301 in apps/io/redirects.mjs (18 moved/retired routes) and apps/app/scripts/zone-rules.mjs (REDIRECT_STATUS = 301 applied to Cloudflare zone datatug.app).
**Evidence:** apps/io/redirects.mjs, apps/app/scripts/zone-rules.mjs

After the founder has looked at the cutover and says so: the temporary redirects of Tasks 9 and 12 become permanent (301). This is the one step that cannot be rolled back.

### Task 16: The CLI opens `/home`

**Id:** task-16
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-cli
**Depends-On:** 2
**Status:** complete
**Implemented-by:** datatug/datatug-cli@982b154f84c24be3bbdb44604fc558e6579cfeb1
**Note:** Landed in datatug/datatug-cli#364; terminal hand-off falls back to /home; README generator links to /home.
**Evidence:** https://github.com/datatug/datatug-cli/pull/364

The terminal's hand-off to the web opens `datatug.app/home` where it opens the bare domain today, and the links the CLI writes into a project's README name the app's address. Old releases keep working through the landing's forward (Task 1); this removes the extra step for new ones.

## Open Questions

- The founder's step for Task 8: add the rule permissions (rewrite rules and redirect rules on the zone `datatug.app`) to the API token on his machine, or create the rules by hand from the script's output. Asked on 2026-10-09; the root runs on the exact route alone until it is done.
- Does DataTug.io change beyond its links? The founder asked on 2026-10-09 "Are we changing .io in any way?" and has not yet said whether it keeps its current pages or follows this plan. Tasks 9, 11, 12 and 13 wait for his answer; Task 6 (the links) does not.
- Is `/home` the start address for every app of the fleet, or only for DataTug? Asked on 2026-10-09; it changes nothing in this plan.
- Which outside services hold a link to `datatug.io/terms` or `datatug.io/privacy` (the payment provider, the sign-in consent screens, the GitHub App)? These are console settings only the founder can change. The temporary redirects keep the links working; they are listed for him before Task 15.
- If the rewrite probe fails and the founder prefers the address bar to keep `datatug.app/` for tracked links over the first fallback, the remaining options are in the Idea; that choice is his, and it is put to him in Task 8 only if the probe fails.

---
*This document follows the https://specscore.org/plan-specification*
