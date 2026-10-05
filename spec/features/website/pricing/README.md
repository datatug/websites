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

All prices, plan texts, the Founding setting and the payment links live in one data file (`apps/io/src/data/pricing.mjs`); the arithmetic (yearly price, Founding price, the pay address) lives in `apps/io/src/lib/pricing.mjs`. The page renders them. A price is changed in one place.

Top-to-bottom layout:

1. **Header and early-access note.** The CLI is free and open source and stays that way. The paid plans are being built as the first customers join, and the product does not yet check plan limits.
2. **Founding Customer block**, only while `founding.open` is true: 50% off the list price of the day, for as long as the customer stays subscribed, the first 50 paying accounts, the plans it covers, and one sentence that Founding Customers get the first invitations to give.
3. **Plans**, in order Free, Pro, Team, Business, Company, Enterprise, with a switch between Monthly and Yearly (two radio buttons, so the keyboard and no-JavaScript both work; Monthly is the default). Each card has the plan's list price for the period, its Founding price beside it while the offer is open and covers the plan, who it is for, people, AI, a "Works today" list, a "Coming" list and a button. Yearly is ten monthly payments and is labelled "2 months free".
4. **What stays free**: the CLI (Apache 2.0, free including commercial use), the web UI's licence status, what is free in the hosted app, own AI key, and that a limit added later applies to new customers only.
5. **AI included**: "AI included", one line on the allowance and one on bringing your own key. The word "unlimited" is never used. It says the allowance is not in the web app yet.
6. **Who counts**: owner, invited person, contributor, viewer and admin.
7. **Invitations**: one line that invitations are coming and what they give (10% to 50% off, forever), no code shown, and that Founding Customers get the first invitations.
8. **Questions**: what "forever" means, what happens if the price changes, changing plan, the guarantee, VAT, who counts as a contributor.

Pay buttons. A paid plan's button for a period is a link only when the data file holds an https address for it; the Founding promotion code is then pre-filled in that address while the offer is open and covers the plan. While the address is empty the button is a disabled button that says "Available at launch" and goes nowhere. Enterprise has a contact link in the same way. No key, secret or account id is in the repository.

Honesty. A plan's "Works today" list claims only what is built (the inventory of what the code does today); the rest is under "Coming". A thing marked not built in that inventory is never claimed as working.

Not built here, and where it will go. The invitation programme is not built, so the page has no "Have an invitation?" field and no "Ask for one" button. They belong beside each Subscribe button of a paid plan, and the programme gets its own page later. The terms page (`/terms`) is still a placeholder: it needs the terms of the hosted service, the definition of "forever" and the right to withdraw a plan, the 30-day guarantee, automatic renewal, and the seller (Petamatic Limited, Ireland), reviewed by a lawyer and by the accountant on VAT.

## Acceptance Criteria

- [ ] The page shows Free, Pro, Team, Business, Company and Enterprise in that order, each with its monthly and yearly list price (Enterprise: "By contact"), from the data file.
- [ ] The yearly price of every plan is ten times its monthly price, and the page says "2 months free".
- [ ] While the Founding offer is open, each of Pro, Team, Business and Company shows its Founding price, computed from the data file as the list price less the percentage, beside the list price in both periods; Free and Enterprise show none.
- [ ] Setting `founding.open` to false removes the Founding block, every Founding price and the promotion code from the payment links, and changes nothing else.
- [ ] While a payment link is empty, its pay button is disabled, reads "Available at launch" and has no address; a link that is not https is treated as empty.
- [ ] The monthly and yearly switch works with a keyboard (arrow keys) and without JavaScript, and shows only the chosen period's prices and buttons.
- [ ] Every plan has a "Works today" list and a "Coming" list, and no "Works today" line claims something the inventory marks not built.
- [ ] The page never uses the word "unlimited", and no longer says "No paid tier", "no rug-pull" or "free for personal use".
- [ ] The page states that the CLI is free and open source and stays that way, and that a limit added later applies to new customers only.
- [ ] No key, secret or account id appears in the repository.
- [ ] The page has a title and a description for search, one h1, no horizontal overflow from 360px to desktop, and no serious or critical accessibility violation.

## Open Questions

- The exact public wording is approved by the founder before it is merged: a merge to main publishes the site.
- What a Founding customer gets on the day they pay, while sharing, cloud projects with saved queries and AI in the web app are not built. The page lists what works today and what is coming, and extends the guarantee to 30 days after sharing is available.
- Whether published prices include VAT (the accountant decides, before any price is created at the payment provider).
- The closing rule of the Founding offer: the first 50 accounts, or also a date.
- The numbers of the AI allowances (the page gives none).
- Where Enterprise enquiries go (the contact address is not set).

---
*This document follows the https://specscore.md/feature-specification*
