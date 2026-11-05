---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Pricing

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/pricing?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

> **Moved 2026-10-09 (plan `datatug-app-landing`, Task 9; the founder: "Yes to move - I think it's more logical to be in app domain").** The page is at **https://datatug.app/en/pricing/** (`apps/app`, English only), not at `datatug.io/pricing/`, which is now a temporary redirect to it with the query string kept. Its words, states and Subscribe behaviour are unchanged. Where this document names a file under `apps/io`, read the path given in the note at that place. `datatug.io/subscribe` and `datatug.io/pricing/return` stay hand-off pages of datatug.io, forwarding to the same paths on datatug.app.

The public DataTug pricing page advertises Free, Pro, Business and Enterprise in EUR, using the existing EUR Pro payment catalogue without changing existing subscriptions. A Pro purchase action requires an explicit deployment arm and an account-bound server-frozen quote in the displayed currency. Business purchase, usage billing and optional SSO setup are not available yet.

## Behavior

The page uses one data source (`apps/io/src/data/pricing.mjs`, since 2026-10-09 `packages/site-kit/src/pricing/data.mjs`, because datatug.ai's and the landing's home pages read it too) for prices, included Business active users, usage and prepaid rates, the optional Space SSO rate, launch-offer eligibility, plan descriptions and contact addresses. `apps/io/src/lib/pricing.mjs` (since 2026-10-09 `packages/site-kit/src/pricing/lib.mjs`) derives yearly base prices and launch prices. The markup receives that data as a prop, so test-only preview states can exercise offer, VAT, invitation and address controls without publishing preview routes.

On desktop, Free and Enterprise stack in the first column, while Pro and Business each occupy one full-height column. The combined Free-and-Enterprise height, including their gap, matches the paid cards. Free shows €0 at the right of its title with no second price row; Enterprise uses its natural card layout. Only Pro and Business align their corresponding sections after fonts load. Narrow widths preserve the reading order Free, Pro, Business, Enterprise in one column. Pro and Business each have native monthly/yearly controls, synchronized by JavaScript when available. Free and Enterprise have no billing switch. The selected period changes only the base price and matching Pro action; it never multiplies monthly Business usage or the separate annual prepaid price. Both paid cards have separate Projects and Users rows immediately below Launch price; Business Projects says “Unlimited projects.”

| Plan/component | Display |
|---|---|
| Free | €0; exploration and personal use |
| Pro base | €19/month or €190/year |
| Business base | €199/month or €1,990/year, including ten monthly active users |
| Business overage | €25 per additional active user per month, billed monthly |
| Business prepaid capacity | 20% saving on extra capacity: €20 per user/month equivalent, paid annually in advance; one extra user covered each month without banking unused capacity |
| Optional Space SSO | €99/month per Space across the Sneat platform; not yet available |
| Enterprise | Custom pricing by contact; no published fixed amount |

Business with 10, 11 and 20 active users and no prepaid units has €0, €25 and €250 monthly overage respectively, on top of the €199 base (€199, €224 and €449 in total). With ten prepaid units, 20 users are covered each month; 24 incurs €100 monthly overage, while 17 leaves three unused units that do not carry forward. The prepaid commitment is an annual purchase, not a monthly usage charge. The active-user term has hover, focus and click help: a distinct user who uses hosted DataTug during the month counts once; invitation or project access alone does not count. It does not assert a specific qualifying operation. Business billing and the exact qualifying activity contract are separate implementation work; this page does not claim they function today.

A displayed Launch price is 30% off the Pro or Business **base** only: Pro €13.30/month or €133/year, Business €139.30/month or €1,393/year. The €25 usage rate, €240 prepaid rate and optional SSO are outside that discount. The interactive help and FAQ explain eligibility for the first 30 distinct active paying DataTug buyers, reopening below 30 and checkout confirmation; a static display flag is never an eligibility decision. Invitations remain behind their separate flag, with their sticky first-fill milestone. Annual billing's two-month saving also applies only to a base, never Business usage or prepaid capacity.

Every plan retains unlimited owner-only private projects and unlimited public projects. Pro adds five invite-only shared projects with at most five authenticated users each, including the owner. Plan limits do not grant editing rights: Sneat Space permissions govern cloud projects and GitHub permissions govern GitHub-hosted projects. The CLI remains free for personal and business use within the Free plan's limits; the AI skills are open source (MIT). Cards omit Works today and Coming sections; the disabled invitations section is absent. Free and Pro retain their proposed hosted AI allowances, marked not built; the superseded Business allowance is not carried into this €199 plan. Customer-owned AI keys remain available. The page uses concise early-access wording and does not promise Enterprise capabilities or SSO setup that is not yet implemented.

**Pricing film (2026-11-05).** Directly under the plans, before “Limits and licence”, a band titled “Pay for active users, not seats” pairs the 41-second pricing film (`apps/app/src/data/videos.ts` `PRICING_FILM_EN`; EUR prices like the page; its source is `datatug/backstage` `marketing/video-series/pricing`) with an annotation of the Business advantage: invitations are unlimited and unbilled, a person counts only in a month they edit or run a data query (viewing metadata is free), and the base includes ten active users with each extra one adding €25 for that month only. A worked month (40 invited, 14 active: €199 + 4 × €25 = €299) and every amount in the annotation are derived from the pricing data. The film plays through the shared click-to-play thumb (nothing loads from YouTube before the click). The Russian cut (`PRICING_FILM_RU`, prices written “199 €”) is listed on `/ru/videos/`; the English cut on `/en/videos/`. The founder approved the cut on 2026-11-05; both are on YouTube as 2160p uploads (Unlisted; the first 1080p uploads looked blurry on YouTube and are Private: English `ttknVlcgJvQ`, Russian `Lwxi2EcBzXI`), and a unit test refuses a record without a real YouTube id.

The “Who counts” section distinguishes **users** with project access from **active users** in future Business monthly usage billing. A Pro shared project's five-user limit counts authenticated users including its owner whether active or not; permissions separately govern what each can edit. Business charges only distinct users with qualifying hosted activity, not everyone invited or granted access. The exact activity trigger still needs a reviewed billing implementation. Two accessible, responsive examples using site theme tokens illustrate thirteen users with ten active and no extra charge, all thirteen active with three monthly extras, and 20 covered by ten included plus ten annual prepaid units with four extra at 24 active. The examples derive prices from the page's configuration and have textual equivalents.

A painted shared-knowledge scene sits beside the pricing headline, and a painted harbor sits beside “Who counts.” They use the original artwork in `apps/io/art/illustrations/` and responsive AVIF/WebP derivatives in the existing public illustration pipeline (the derivatives are served from `/static/illustrations/` on datatug.app since 2026-10-09). The hero loads eagerly; the lower illustration loads lazily. Both reserve their intrinsic dimensions, have descriptive alternative text and stack under their accompanying text on narrow screens. The numerical examples remain legible below the harbor image.

The existing public Pro refund copy remains Pro-specific: ask within 30 days of first payment, with the sharing-delayed window and immediate Pro access end on a full refund. Business base, usage and prepaid-capacity refund terms are unapproved and appear before its checkout opens. The page no longer promises a blanket refund across plans or a 90-day restoration of a launch discount on a new purchase.

The existing Pro Subscribe route and quote validator accept EUR. The page displays EUR, but opening a payable Pro form still requires the separate deployment arm, complete trusted configuration and a valid EUR quote for the signed-in account. A different displayed currency fails closed against the EUR quote rail. Business remains unavailable regardless of a staged address. The preview fixture proves that a staged Pro address leads only to the existing account-bound route; it does not call a provider. When the live arm is enabled, Pro can use that route without a staged address. Actual subscribe addresses and contact destinations remain empty until their separate readiness gates are satisfied. Checkout keeps its signed-in, account-bound frozen quote, early-access acknowledgement and return-status protections.

The VAT sentence remains behind its own flag. The terms and real provider journey, Business MAU billing and optional Space SSO setup require separate review before activation.

## Acceptance Criteria

- [ ] Only Free, Pro, Business and Enterprise appear in that DOM and mobile order, with amounts and billing explicitly labelled EUR. On desktop, Free and Enterprise stack in column one beside full-height Pro and Business cards, without horizontal overflow.
- [ ] Pro and Business native controls switch monthly/yearly base prices in both directions, synchronize with JavaScript, work locally without it, and do not shift the project/usage rows. Free and Enterprise have no controls.
- [ ] Free’s €0 sits at the right of its title without a duplicate price row. Its desktop row plus Enterprise and the gap fill the same height as Pro and Business. Pro and Business sections align in both periods. Their separate Projects and Users rows sit directly below Launch price; Business Projects says “Unlimited projects.”
- [ ] The Business Users row states ten included users, €25 monthly overage and a derived 20% saving at €20 per user/month equivalent, paid annually in advance, without displaying the annual prepaid total. The active-user help and Launch price help have dashed trigger underlines and share hover, focus, click, Escape and outside-click behavior. A separate Add-ons row says “SSO: +€99/month. Works for all Sneat products.” It does not imply prepaid units bank or monthly usage receives the annual-base discount.
- [ ] Arithmetic with supplied configuration yields €199/€224/€449 for 10/11/20 users without prepay; ten prepaid units cover 20, leave no overage at 17 or 20 and charge €100 at 24. Invalid or overflowing inputs refuse.
- [ ] Pro and Business launch panels show 30% off base prices in both periods; the help and FAQ explicitly exclude usage, prepaid capacity and SSO. Free and Enterprise have no launch panel.
- [ ] Pro's five shared projects/five users, unlimited owner-only private/public project counts and Sneat Space/GitHub permission authorities remain clear. No removed contributor cap or old Business AI number appears.
- [ ] The pricing film band sits between the plans and “Limits and licence”: the film thumb beside “Pay for active users, not seats”, three points (unlimited unbilled invitations; only editing or running a data query counts; base with ten included and the extra rate per month) and the worked month, all amounts from the pricing data; it stacks under 900 px without horizontal overflow, and both film records carry a real YouTube id.
- [ ] “Who counts” names only users and active users. Access or invitation alone does not incur Business active-user billing. Two labelled diagrams and equivalent text show included, inactive, prepaid and extra users using the configured EUR rates, without implying that qualifying activity is implemented.
- [ ] Both paintings appear beside their explanatory text at desktop widths and stack on mobile; responsive AVIF/WebP assets load without horizontal overflow or layout shift, and alternative text describes the pictures.
- [ ] An unarmed production page exposes no payable link. A staged EUR Pro link reaches only the existing account-bound Subscribe route; its explicit arm and valid EUR quote remain required before a provider form can open. An alternate displayed currency fails closed. Business has no purchase route.
- [ ] No Works today or Coming sections, visible “coming” copy, or disabled invitation stub appears. Inline AI and SSO copy states availability accurately, and absent contact destinations remain disabled.
- [ ] Static, preview-state, keyboard, responsive and accessibility tests cover the page; preview routes and checkout pages remain excluded from the production sitemap.

## Open Questions

- Tax/legal terms, provider readiness and a verified EUR quote journey remain separate Pro checkout activation gates. Existing EUR subscriptions retain their own terms.
- Business MAU qualification, invoice correction and prepaid purchase lifecycle need separate server/provider proof. This page does not settle them.
- Optional SSO setup at Business signup or later Space settings is separate application work. Its €99 monthly price is approved. The DataTug launch discount excludes SSO; any separate SSO promotion remains undecided.
- Enterprise and support contact destinations are not configured.

---
*This document follows the https://specscore.md/feature-specification*
