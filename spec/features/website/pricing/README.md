---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Pricing

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

/pricing page. The plans (Free, Pro, Team, Business, Company, Enterprise) with a monthly and yearly switch, the Founding Customer offer while it is open, what works today and what is coming in each plan, how AI is included, who counts as a person, and a short list of questions. Each paid plan has a pay button that works only when the founder has set its payment link.

## Problem

Until now the page said "No paid tier in v1" and "free for personal use". A price and a working pay button are one of the five conditions of the launch on 2026-10-25, and the first customers will pay for a product that is partly not built. The page must show the plans, say plainly what works today and what is coming, and keep the promise that the CLI stays free.

## Behavior

All prices, plan texts, the Founding setting, the people limits, the guarantee and return days, the payment links (with the payment provider's host allow-list) and the contact addresses live in one data file (`apps/io/src/data/pricing.mjs`); the arithmetic (yearly price, "N months free", Founding price, the pay address, the search description) lives in `apps/io/src/lib/pricing.mjs`. The markup is a component (`apps/io/src/components/PricingView.astro`) that takes the data as a prop: the page renders the real data, and a preview-only route (`/directions/pricing/<state>/`, built only with `PREVIEW_ROUTES=1`) renders fixtures with links set and the Founding offer closed. A price, a limit or a period is changed in one place.

Top-to-bottom layout:

1. **Header and early-access note.** The CLI is free and open source and stays that way. The paid plans are being built as the first customers join, and the product does not yet check plan limits.
2. **Founding Customer block**, only while `founding.open` is true: 50% off the list price of the day, for as long as the customer stays subscribed, the first 50 paying accounts, the plans it covers, and one sentence that Founding Customers get the first invitations to give.
3. **Plans**, in order Free, Pro, Team, Business, Company, Enterprise, with a switch between Monthly and Yearly (two radio buttons, so the keyboard and no-JavaScript both work; Monthly is the default). Each card has the plan's list price for the period as the main figure, a visibly labelled Founding line under it ("Founding Customers (first 50 accounts): EUR 9.50 a month") while the offer is open and covers the plan, who it is for, people, AI, a "Works today" list, a "Coming" list and a button. Yearly is ten monthly payments and is labelled "2 months free".
4. **What is free**: the CLI (Apache 2.0, free including commercial use, and it stays that way), what is free in the hosted app, own AI key. Then **Limits and licence**: the limits on the page are the limits a customer subscribes under and the product will start checking them; a limit not on the page, or a lower one, applies to new customers only; the size of the AI allowance is not set and is published before it applies to anyone; and the web UI's licence status.
5. **AI**: every paid plan WILL include a monthly allowance of AI questions; it is not built yet; today AI works with the customer's own key, in the CLI and in the web app, outside every allowance and with no limit from DataTug. Nothing on the page says the allowance exists, in the CLI or elsewhere. The word "unlimited" is never used.
6. **Who counts**: first a line that sharing, viewers and team administration are not built yet; then owner, invited person, contributor, viewer and admin, the unbuilt ones in the future tense.
7. **Invitations**: one line that invitations are coming and what they give (10% to 50% off, forever), no code shown, and that Founding Customers get the first invitations.
8. **Questions**: what "forever" means, what happens if the price changes, changing plan, the guarantee, VAT, who counts as a contributor.

Pay buttons. A paid plan's button for a period is a link only when the data file holds an https address on the payment provider's host (`payHosts`) for it; the Founding promotion code is then pre-filled in that address while the offer is open and covers the plan. While the address is empty the button is a disabled button that says "Available at launch" and goes nowhere. Enterprise has a contact link in the same way. No key, secret or account id is in the repository. Pasting the first link is the act that starts taking money: the checklist above `payLinks` in the data file (terms published, VAT confirmed, a contact address, the SneatBot money messages live and tested, the wording approved) must be true first. The Founding offer is closed (`founding.open: false`) the day the 50th place is taken.

Honesty. A plan's "Works today" list claims only what is built (what is built today: the CLI, the terminal app and the skills, the hosted web app at datatug.app, and AI with the customer's own key in the CLI and in the web app); everything else is under "Coming", including every AI allowance, sharing a project, contributors, viewers and administration. Each plan's AI line reads "Your own key today. Coming: ...".

Not built here, and where it will go. The invitation programme is not built, so the page has no "Have an invitation?" field and no "Ask for one" button. They belong beside each Subscribe button of a paid plan, and the programme gets its own page later. The terms page (`/terms`) is still a placeholder: it needs the terms of the hosted service, the definition of "forever" and the right to withdraw a plan, the 30-day guarantee, automatic renewal, and the seller (Petamatic Limited, Ireland), reviewed by a lawyer and by the accountant on VAT.

## Acceptance Criteria

- [ ] The page shows Free, Pro, Team, Business, Company and Enterprise in that order, each with its monthly and yearly list price (Enterprise: "By contact"), from the data file.
- [ ] The yearly price of every plan is ten times its monthly price, and the page says "2 months free".
- [ ] While the Founding offer is open, each of Pro, Team, Business and Company shows its list price as the main figure and, under it, a visibly labelled Founding line with the Founding price, computed from the data file as the list price less the percentage, in both periods; Free and Enterprise show none.
- [ ] Setting `founding.open` to false removes the Founding block, every Founding price and the promotion code from the payment links, and changes nothing else on the cards (the plan-change answer and the search description drop their Founding sentence); this is rendered and tested from fixtures in a preview build.
- [ ] While a payment link is empty, its pay button is disabled, reads "Available at launch" and has no address; when it is set, the button is one link to exactly that address (with the promotion code only while Founding is open); a link that is not https, or not on the payment provider's host, is treated as empty. The tests follow the data; one tripwire test, deleted on launch day, pins the empty state.
- [ ] The monthly and yearly switch works with a keyboard (arrow keys) and without JavaScript, and shows only the chosen period's prices and buttons.
- [ ] Every plan has a "Works today" list and a "Coming" list, no "Works today" line claims an AI allowance or anything else that is not built, and every plan's AI line says the allowance is coming.
- [ ] The page never uses the word "unlimited", and no longer says "No paid tier", "no rug-pull" or "free for personal use".
- [ ] The page states that the CLI is free and open source and stays that way, and that a limit that is not on the page, or a lower one, applies to new customers only.
- [ ] The guarantee runs from the day of the first payment (a refund of what was paid) and, while sharing is not available, stays open until 30 days after it is; "forever" carries a percentage over a renamed or replaced plan and ends only with the hosted product, with notice.
- [ ] No key, secret or account id appears in the pricing data, fixtures, arithmetic or page (tested over all of them).
- [ ] The page has a title and a description for search, one h1, no horizontal overflow from 360px to desktop, and no serious or critical accessibility violation.

## Open Questions

- The exact public wording is approved by the founder before it is merged: a merge to main publishes the site.
- What a Founding customer gets on the day they pay, while sharing and every AI allowance are not built. The page lists what works today and what is coming, and extends the guarantee to 30 days after sharing is available.
- Whether published prices include VAT: the founder's working decision is that they do (the page says so); he has not confirmed it, and the Irish VAT registration is added at the payment provider before any price is created there.
- The numbers of the AI allowances (the page gives none), and whether a team allowance is pooled for the organisation or given to each contributor (the page promises neither).
- Where Enterprise enquiries, refunds and plan changes go (neither contact address is set).
- Whether cloud-stored projects are Pro-only (the page promises Free private projects up to 3 people, and lists no cloud-projects line for Pro).
- Whether the AI allowance numbers, once set, bind Founding customers.

---
*This document follows the https://specscore.md/feature-specification*
