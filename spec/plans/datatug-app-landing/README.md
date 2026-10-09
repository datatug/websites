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

Give DataTug.app a product landing at `/`, `/en/*` and `/ru/*` with the app on every other path, then move the product pages there from DataTug.io and give DataTug.io its platform home. The work is in `datatug/websites` (a new site `apps/app`, then `apps/io`), `datatug/datatug-apps` (the start page's address and the links to moved pages), the Cloudflare zone `datatug.app` (routes, four zone rules, one DNS record), and two small follow-ups in `datatug/datatug-cli` and `datatug/datatug`. Russian versions of the inner pages and the fuller DataTug.io home are not in this plan.

## User journey

Written in the visitor's words. Each line ends with what must be true then.

1. I read a post that says "I'm building DataTug.app" and type `datatug.app`, or click a link that carries tracking parameters. **The product page appears with its headline, nothing asks me to sign in, and the address bar still says `datatug.app`.**
2. I switch the language. **The same page is in Russian at `datatug.app/ru/`.**
3. I press the button of the "Ask" section. **I am in the app's demo on the same domain** (or, while the live demo is off, on the AI page it links to today).
4. I open "Pricing" and press Subscribe. **I read the prices on datatug.app, I am asked to sign in on `datatug.app/subscribe`, and after paying I am back in the app; "Back to pricing" there opens the datatug.app page.**
5. I press "Open app". **I am on `datatug.app/home` and see my projects, or the sign-in button.** I refresh the page without doing anything else. **I am still in the app.**
6. The next day I type `datatug.app` again while signed in. **I see the landing, and one press on "Open app" shows my projects.**
7. I am a developer and press "DataTug.io" in the strip that links the sites. **The platform home shows the install command; the installer it names downloads byte for byte as before.**
8. I follow an old link to `datatug.io/pricing`. **I end on `datatug.app/en/pricing/` after one redirect.**
9. I follow the link the CLI once wrote into my project's README, `datatug.app/#project=…`. **The app opens, as it did before.**
10. I use Incidentius. **`app.incidentius.com/` still shows the incidents list, and nothing there looks different.**

The whole journey is walked once on the live domains at the end (Task 10). Steps 1, 2, 3, 5 (signed out), 7, 8, 9 and 10 are a scripted browser test against production; steps 4 to 6 need a real account and a payment, so they are walked by hand once, and the app's own tests cover the reload on `/home`.

## Approach

The order follows "The order of going live" in the Idea: every step before the root is switched on changes nothing a current user sees, and the one step that cannot be rolled back (permanent redirects) comes last, after the founder has looked.

- **Additive first.** The landing is a new site next to the two existing ones. `apps/io` and `apps/ai` are not edited until their own tasks, so datatug.io keeps working unchanged while the landing is built and judged on the real domain at `/en/`.
- **The app before the root.** The app's start page gets its own address, and every "open the app" link points at it, before the root of datatug.app stops reaching the app.
- **Pricing on its own.** The launch lane edits the pricing page. It moves in one short task, taken when no pricing pull request is open, and is never copied.
- **Roles.** Implementers (Sonnet) work each in a `wb` worktree and stop at an open pull request. An independent reviewer (Opus) reviews every pull request against its exact head. This session lands its own pull requests with `wb pr land`; the launch lane lands its own. Zone rules and DNS are applied by this session from the script of Task 6.
- **Roll back.** Tasks 1 to 5: revert the pull request, or remove the landing Worker's routes. Task 6: switch the rewrite rule off. Tasks 7 and 8 ship temporary redirects, so reverting the pull request restores the old pages. Task 11 is the one-way step.

## Tasks

### Task 1: The landing site with the home page

**Id:** task-1
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** —
**Status:** in_progress

A new site `apps/app`: today's datatug.io home page in English (`/`, `/en/`) and Russian (`/ru/`), every other file under `/static/`, not indexed, with its own static Worker `datatug-app-landing` on the routes `/en/*`, `/ru/*`, `/static/*`, `/en`, `/ru`, `robots.txt` and the favicon, its CI jobs, its deploy workflow and a post-deploy smoke test. The page forwards an arrival at `/` that carries an unknown fragment to `/home`. Nothing under `apps/io` or `apps/ai` changes.

### Task 2: The app's start page at `/home`

**Id:** task-2
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-apps
**Depends-On:** —
**Status:** in_progress

The DataTug profile's home path becomes `home`; `/` inside the app ends on `/home` (and on `/incidents` under Incidentius, as now); the one link that reloads `/` becomes in-app navigation; the demo page's "back to the site" list gains datatug.app. Pull request 231.

### Task 3: See the landing on the real domain

**Id:** task-3
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1
**Status:** planning

After Task 1 deploys: confirm the CI token created the routes (if it was refused, ask the founder for that one permission), run the smoke test, check that `/my`, a project address and `/__/firebase/init.json` are answered as before, and show the founder `datatug.app/en/` and `/ru/`. His remarks on the page, in either language, are fixed before Task 6.

### Task 4: The inner pages on the landing

**Id:** task-4
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 1
**Status:** planning

"Ways to use", the knowledge graph, the comparison, terms and privacy are built at `/en/<page>/` in `apps/app`, not indexed, from the datatug.io pages, and the landing's links to them stay on the domain. Links from them to pages that stay on datatug.io are full addresses. The datatug.io pages are untouched until Task 8.

### Task 5: The sites open the app at its own addresses

**Id:** task-5
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 2
**Status:** planning

Once `/home` is live: "Sign in" on datatug.io and datatug.ai goes to `datatug.app/login`, and "Get started", "Open app" and the kit's app address go to `datatug.app/home`, through the two constants Task 1 adds to `packages/site-kit`. The pinned hand-off fixtures and the tests that assert the old address are updated in the same pull request.

### Task 6: Switch on the root

**Id:** task-6
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 2, 3, 4, 5
**Status:** planning

Add `apps/app/scripts/zone-rules.mjs` (show, apply, remove) declaring the four zone rules of the Idea and the `www` DNS record. Ask the founder for the rule permission on the token, or to create the rules from the script's output. Prove on a throw-away path that a rewritten path is matched against Worker routes; if not, take the Idea's first fallback and say so to the founder first. Apply the rules, turn on the smoke test's root checks (`/` and `/?utm_source=x`), and walk steps 5 and 6 of the journey signed in.

### Task 7: Move the pricing page

**Id:** task-7
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites, datatug/datatug-apps
**Depends-On:** 4
**Status:** planning

Taken only while no pricing pull request is open in `datatug/websites`. The pricing page, its data, its checkout hand-off and its tests move to `apps/app` at `/en/pricing/` (the data module goes to `packages/site-kit`, because `apps/ai` imports it); `datatug.io/pricing` redirects there, and `datatug.io/subscribe` and `/pricing/return` redirect to the same paths on datatug.app with the query string kept, all as temporary redirects. In the app, "Plans and pricing", "Back to pricing" and the checkout page's terms and privacy links point at the datatug.app pages.

### Task 8: The cutover on DataTug.io

**Id:** task-8
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 6, 7
**Status:** planning

DataTug.io gets its slim platform home (shown to the founder as a rendered page before it lands). The moved pages and the retired `/apps/web`, `/apps/ios` and `/apps/android` are deleted from `apps/io` and redirected with temporary redirects, the existing redirects are retargeted so each takes one hop, and the hand-kept `sitemap.xml` and `llms.txt` are updated. The home page's tests and pinned fixtures move with the page; `get-cli.ps1` joins the smoke test. The landing becomes indexable and gets its sitemap and the `/sitemap*` and `/.well-known/*` routes.

### Task 9: Amend the product-profiles criterion

**Id:** task-9
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug
**Depends-On:** 2
**Status:** planning

In the approved feature `product-profiles`, the criterion `hostname-selects-home` is amended: for the DataTug profile the application's start address is `/home`, and the root of `datatug.app` is the landing. Lands before Task 6 makes the old wording false.

### Task 10: Walk the whole journey on the live domains

**Id:** task-10
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 8
**Status:** planning

A browser test against production walks the journey's scripted steps and every line of the Idea's "done when" list that needs no account; it is kept in `apps/app` and can be run after any deploy. Steps 4 to 6 are walked by hand once with a real account. The founder is shown the result, with anything that differs from the list named.

### Task 11: Make the redirects permanent

**Id:** task-11
**Source:** idea:datatug-domain-roles
**Repository:** datatug/websites
**Depends-On:** 10
**Status:** planning

After the founder has looked at the cutover: the temporary redirects of Tasks 7 and 8 become permanent (301). This is the one step that cannot be rolled back, so it waits for his word. The outside services that hold a link to the legal pages (the Idea's open question) are listed and repointed here.

### Task 12: The CLI opens `/home`

**Id:** task-12
**Source:** idea:datatug-domain-roles
**Repository:** datatug/datatug-cli
**Depends-On:** 2
**Status:** planning

The terminal's hand-off to the web opens `datatug.app/home` where it opens the bare domain today, and the links the CLI writes into a project's README name the app's address. Old releases keep working through the landing's forward (Task 1); this removes the extra step for new ones.

## Open Questions

- The founder's step for Task 6: add the rule permissions (rewrite rules and redirect rules on the zone `datatug.app`) to the API token on his machine, or create the four rules by hand from the script's output. Asked when Task 6 is next.

---
*This document follows the https://specscore.md/plan-specification*
