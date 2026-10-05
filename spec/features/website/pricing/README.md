---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Pricing

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

/pricing page. The plans (Free, Pro, Team, Business, Company, Enterprise) with a monthly and yearly switch, the Founding Customer offer while it is open, what works today and what is coming in each plan, how AI is included, who counts as a person, and a short list of questions. Each paid plan has a Subscribe button that works only when the address of its Subscribe page has been set in the data. There is no payment link: a plan is bought after signing in, through a payment form bound to the buyer's account, on a Subscribe page that is a later task (PRICE-03) and is not built here.

## Problem

Until now the page said "No paid tier in v1" and "free for personal use". A price and a working Subscribe button are one of the five conditions of the launch on 2026-10-25, and the first customers will pay for a product that is partly not built. The page must show the plans, say plainly what works today and what is coming, and keep the promise that the CLI stays free.

## Behavior

All prices, plan texts, the Founding setting, the VAT flag, the AI numbers and notes, the people limits, the guarantee and return days, the subscribe addresses (with the allow-list of hosts) and the contact addresses live in one data file (`apps/io/src/data/pricing.mjs`); the arithmetic (yearly price, "N months free", Founding price, the subscribe address, the search description) lives in `apps/io/src/lib/pricing.mjs`. The markup is a component (`apps/io/src/components/PricingView.astro`) that takes the data as a prop: the page renders the real data, and a preview-only route (`/directions/pricing/<state>/`, built only with `PREVIEW_ROUTES=1`) renders fixtures with subscribe addresses set, the Founding offer closed and the VAT flag on. A price, a limit or a period is changed in one place.

Top-to-bottom layout:

1. **Header and early-access note.** The CLI is free and open source and stays that way. The paid plans are being built as the first customers join; each plan says what works today and what is coming; the product does not yet check plan limits, so customers are asked to keep to them; and "Today a paid plan works the same as Free; what you pay for is under Coming."
2. **Founding Customer block**, above the plans and only while `founding.open` is true: the founder's words, "First 50 accounts get 50% off" (no closing date), as a percentage of the list price of the day for as long as the account stays subscribed, the plans it covers, "Each Founding Customer is one account, not one person", and one sentence that Founding Customers will get the first invitations to give. The block shows no "N of 50 places left" number: that needs the server and is a later task, and the page says nothing about it.
3. **Plans**, in order Free, Pro, Team, Business, Company, Enterprise, with a switch between Monthly and Yearly (two radio buttons, so the keyboard and no-JavaScript both work; Monthly is the default). Each card has the plan's list price for the period as the main figure, a visibly labelled Founding line under it ("Founding Customers (first 50 accounts): EUR 9.50 a month") while the offer is open and covers the plan, who it is for, people (Pro: "up to 4 other people in each private project", so it is not stricter than Free's public projects), AI, a "Works today" list, a "Coming" list and a button. Free's button, "Try DataTug free", goes to datatug.app. Yearly is ten monthly payments and is labelled "2 months free".
4. **What is free**: the CLI (Apache 2.0, free including commercial use, and it stays that way), what is free in the hosted app, own AI key. Then **Limits and licence**: the limits on the page are the limits a customer subscribes under and the product will start checking them; a limit not on the page, or a lower one, applies to new paying customers only, and what a customer bought they keep; a free allowance is not something they buy, so it may change, with notice (this does not forbid lowering the hosted AI allowance that signed-in CLI users have today); and the web UI's licence status.
5. **AI**: every paid plan WILL include a monthly allowance of AI questions (Pro 500 for the owner; Team 3,000, Business 6,000 and Company 12,000 shared by the team; Free 75 in a person's first month, then 35 a month); it is not built yet; today AI works with the customer's own key, in the CLI and in the web app, outside every allowance and with no limit from DataTug. Under it five notes, the founder's answer 40 worded by the lead: at launch the customer chooses DeepSeek, OpenAI or Anthropic; at launch a question to Anthropic's model counts as 4; at launch Free includes the fast models; the customer's own API key, or at launch their own endpoint, is never counted and never limited; included AI is under a fair-use cost limit. The three providers are named, no model is. Nothing on the page says the allowance exists, in the CLI or elsewhere. The word "unlimited" is never used.
6. **Who counts**: first a line that sharing, viewers and team administration are not built yet; then owner, invited person, contributor, viewer and admin, the unbuilt ones in the future tense.
7. **Invitations**: one line that invitations are coming and what they give (10% to 50% off, forever), no code shown, and that Founding Customers will get the first invitations. The page says nothing about what a giver earns and promises no date.
8. **Questions**: what "forever" means (the percentage follows a customer between Pro, Team, Business and Company, named from the data), what happens if the price changes, changing plan (made by us at launch, on request; a move from Pro to a team plan is a new subscription, after which the Pro is ended and its unused days refunded; in-product self-service is coming), the guarantee, who counts as a contributor, and VAT (only while the VAT flag is on: "Prices include VAT.").

Subscribe buttons. A paid plan's button for a period is a link only when the data file holds a subscribe address for it: a path on this site or an https address on this site or datatug.app (`subscribeHosts`), with no login and no port. While the address is empty, or is any other address, the button is a disabled button that says "Available at launch" and goes nowhere. The links carry no promotion code: the Founding discount is applied by the payment form, bound to the buyer's account. When the Enterprise address is set the card says "Tell us what your organisation needs and we will say what we can do." above its "Contact us" link; when the support address is set the questions end with "How do I ask for a refund or a plan change?" and "Write to <address>." No key, secret or account id is in the repository. Setting the first address is the act that makes a button live: the checklist above `subscribeAddresses` in the data file (the Subscribe page walked in test mode, terms published, VAT confirmed, contact addresses, the SneatBot money messages live and tested, the wording approved) must be true first. The Founding offer is closed (`founding.open: false`) the day the 50th place is taken; the tests follow that setting, so the change needs no test change.

Honesty. A plan's "Works today" list claims only what is built (what is built today: the CLI, the terminal app and the skills, the hosted web app at datatug.app, and AI with the customer's own key in the CLI and in the web app); everything else is under "Coming", including every AI allowance, sharing a project, contributors, viewers and administration. Each plan's AI line reads "Your own key today. Coming: ...".

Not built here, and where it will go. The Subscribe page (sign-in, then the payment form, then a thank-you page) is PRICE-03. The invitation programme is not built, so the page has no "Have an invitation?" field and no "Ask for one" button. They belong beside each Subscribe button of a paid plan, and the programme gets its own page later. Nothing the product does by hand at launch (changes of plan, refunds, restoring a returning Founding Customer, the people limits) or only after launch (invitations and their rewards, self-service billing) is offered on the page as available. The terms page (`/terms`) is still a placeholder: it needs the terms of the hosted service, the definition of "forever" and the right to withdraw a plan, the 30-day guarantee, automatic renewal, and the seller (Petamatic Limited, Ireland), reviewed by a lawyer and by the accountant on VAT.

## Acceptance Criteria

- [ ] The page shows Free, Pro, Team, Business, Company and Enterprise in that order, each with its monthly and yearly list price (Enterprise: "By contact"), from the data file.
- [ ] The yearly price of every plan is ten times its monthly price, and the page says "2 months free".
- [ ] While the Founding offer is open, each of Pro, Team, Business and Company shows its list price as the main figure and, under it, a visibly labelled Founding line with the Founding price, computed from the data file as the list price less the percentage, in both periods; Free and Enterprise show none.
- [ ] Setting `founding.open` to false removes the Founding block and every Founding price, and changes nothing else on the cards (the plan-change answer and the search description drop their Founding sentence); this is rendered and tested from fixtures in a preview build, and the tests that read the real data follow the setting, so the one-line change on the day the 50th place is taken fails none.
- [ ] While a subscribe address is empty, its button is disabled, reads "Available at launch" and has no address; when it is set, the button is one link to exactly that address; an address that is not a path on this site or an https address on this site or datatug.app is treated as empty. No link on the page leads to a host the data does not name. The tests follow the data; one tripwire test, deleted on launch day, pins the empty state.
- [ ] With the VAT flag off the page says nothing about VAT; with it on the questions carry "Prices include VAT." and nothing else changes. The flag is off until the founder confirms.
- [ ] The Founding block says "First 50 accounts get 50% off", gives no date and no number of places left.
- [ ] The AI section gives Free 75 in a person's first month and then 35 a month, Pro 500 (for the owner), and Team 3,000, Business 6,000 and Company 12,000 (shared by the team) AI questions a month, says they are not built, and carries the five notes (a choice of DeepSeek, OpenAI or Anthropic at launch; Anthropic's model counts 4; Free includes the fast models; the own key or endpoint is never counted and never limited; a fair-use cost limit), naming exactly those three providers and no model. The earlier Free number, 50, is on the page nowhere.
- [ ] The monthly and yearly switch works with a keyboard (arrow keys) and without JavaScript, and shows only the chosen period's prices and buttons.
- [ ] Every plan has a "Works today" list and a "Coming" list, no "Works today" line claims an AI allowance or anything else that is not built, and every plan's AI line says the allowance is coming.
- [ ] The page never uses the word "unlimited", and no longer says "No paid tier", "no rug-pull" or "free for personal use".
- [ ] The page states that the CLI is free and open source and stays that way, and that a limit that is not on the page, or a lower one, applies to new paying customers only, while a free allowance may change with notice.
- [ ] The guarantee runs from the day of the first payment (a refund of what was paid) and, while sharing is not available, stays open until 30 days after it is; "forever" keeps a percentage while the account stays on Pro, Team, Business or Company (named from the data, not Free), carries it over a renamed or replaced plan and ends only with the hosted product, with notice.
- [ ] No key, secret or account id appears in the pricing data, fixtures, arithmetic or page (tested over all of them).
- [ ] The page has a title and a description for search, one h1, no horizontal overflow from 360px to desktop, and no serious or critical accessibility violation.

## Open Questions

- The exact public wording is approved by the founder before it is merged: a merge to main publishes the site.
- What a Founding customer gets on the day they pay, while sharing and every AI allowance are not built. The page lists what works today and what is coming, and extends the guarantee to 30 days after sharing is available.
- Whether published prices include VAT: the founder's working decision is that they do; he has not said "decided", so the page says nothing about VAT until the flag in the data is turned on.
- The AI numbers are the lead's proposal (half of the founder's ceiling of 50% of what a customer pays); the page states them as coming and pooled for the team plans. Free's two numbers (75, then 35) are the lead's reading of the founder's answer 43 (EUR 0.20 in a person's first month and EUR 0.10 after it, configurable); the weight of Anthropic's model (4) and "Free includes the fast models" are proposed rules.
- Where Enterprise enquiries, refunds and plan changes go (neither contact address is set).
- Whether cloud-stored projects are Pro-only (the page promises Free private projects up to 3 people, and lists no cloud-projects line for Pro).
- The "N of 50 places left" number needs the server (the Founding counter of the plans design) and is not on the page.

---
*This document follows the https://specscore.md/feature-specification*
