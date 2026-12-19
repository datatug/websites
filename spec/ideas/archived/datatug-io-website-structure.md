---
format: https://specscore.org/idea-specification
status: Stale
---

# Idea: DataTug.io Website Structure

**Status:** Stale
**Archived:** true
**Archive Note:** Superseded by datatug-domain-roles on 2026-10-09: the founder revisited the .io/.app split that this idea assumed durable.
**Date:** 2026-05-15
**Owner:** alex
**Promotes To:** —
**Supersedes:** —
**Related Ideas:** —

## Problem Statement

How might we structure datatug.io so engineers and AI-agent platform builders can land, grasp the deterministic data-ops contract, and install the DataTug skills plugin into their AI agent within minutes?

## Context

DataTug needs a public home at datatug.io that positions it as an infrastructure-first tool layer for AI agents, not a chat-style SQL assistant. The legacy datatug-website repo serves datatug.app (the UI) and is essentially empty. The .io / .app split needs an unambiguous information architecture: .io = platform, docs, CLI, MCP, plugins; .app = hosted UI. The site must serve three audiences in parallel — backend/platform engineers building AI agents, data/DevOps engineers running data ops, and technical decision-makers — with a single homepage and three differentiated activation paths.

## Recommended Direction

Ship a static Astro site at datatug.io structured around one shared positioning page and three role-specific activation tracks, with embedded docs covering the CLI, MCP server, JSON-RPC/HTTP API, and AI-agent skills plugins.

Information architecture (v1):

- `/` — Homepage. Hero: "Safe, deterministic data tooling for AI agents and infrastructure workflows." Primary CTA: "Install the DataTug skills plugin" with one-line snippets for Claude Code, Codex, Cursor. Secondary CTAs: "Install the CLI" and "Browse the docs." Below the fold: three persona blocks (Agent builders / Data engineers / Decision-makers) each with a 2-line proposition and a deep link, followed by a "Built With" strip linking to `/built-with`.
- `/ai` — The flagship page for AI use cases. Why DataTug exists for AI runtimes; the deterministic-execution principle ("AI decides intent; DataTug executes"); side-by-side comparison vs SQL assistants and AI chat DB tools; covers both autonomous AI agents and AI coding assistants. Parent of `/ai/skills`. Reserved as the parent route for future AI-adjacent surfaces (e.g. evals, prompt patterns, agent recipes) without breaking URLs.
  - `/ai/skills` — Dedicated install/setup landing for the DataTug skills plugin in AI coding agents (Claude Code, Codex, Cursor). Copy-pasteable snippet per agent and a verification step. This is the canonical destination of the homepage primary CTA.
- `/platform` — Capabilities surface: structured querying, safe transformations, snapshots, cross-DB comparisons, aggregations, schema introspection, plus the semantic knowledge base as the lead capability. Each capability is a card linking to its docs reference (or its own page in the case of `/knowledge-base`).
- `/knowledge-base` — Long-form landing for DataTug's semantic knowledge base. Tables → entities, columns → fields; auto-classification by naming patterns; automatic context surfacing across TUI / web / CLI / MCP / skills plugin; collaborative authoring with private → team → department → company sharing scopes. The strongest single differentiator vs generic SQL tools and AI chat DB tools, and the mechanism behind the homepage hero CTA's token-cost claim.
- `/apps` — Hub listing every shipped DataTug application with a one-line proposition per surface and links to each sub-page.
  - `/apps/cli` — CLI overview: install, supported platforms, config; sub-pages for the TUI mode and one page per top-level command (`datatug query`, `datatug snapshot`, `datatug diff`, `datatug schema`, `datatug transform`, etc.). Generated from the same source the CLI ships with so the reference cannot drift.
  - `/apps/web` — Landing page for `datatug.app` (the hosted web UI): screenshots, what it's for, who should use it, and a "Open datatug.app" CTA. The .app domain remains the live UI; this page is the marketing front door for it on .io.
  - `/apps/ios` — iOS app landing: screenshots, App Store badge (placeholder until live), feature summary.
  - `/apps/android` — Android app landing: screenshots, Play Store badge (placeholder until live), feature summary.
- `/integrations` — Tool-layer integration points: MCP server, JSON-RPC/HTTP API, tool/function-calling adapters, and AI-coding-agent skills plugins (Claude Code, Codex, Cursor). One page per integration with a copy-pasteable working snippet.
- `/compare` — Honest comparisons vs traditional BI, vs SQL assistants, vs ETL platforms, vs AI chat DB tools. Mirrors the differentiation table from the brand brief.
- `/docs/*` — Embedded docs: install, quickstart, CLI reference, MCP setup, API reference, skills-plugin setup per agent, examples gallery. Markdown-driven via Astro Starlight.
- `/pricing` — Pricing for any paid tier (or a clear "free / open-source today" statement if no paid tier exists in v1). Anchors expectations early so decision-makers don't bounce.
- `/built-with` — The upstream open-source building blocks DataTug stands on or co-develops with: inGitDB (versioned database in Git), DALgo (Go database abstraction layer), SpecsCore (spec methodology used to author this very site), Synchestra (spec-driven dev tooling). Doubles as credibility signal (no proprietary black box) and as cross-promotion of the broader ecosystem. Surfaced from the homepage via a compact "Built With" strip.
- `/blog/*` — Optional content surface; reserve the route, ship in v1 with a single launch post.
- `/privacy` — Privacy policy. Required for App Store / Play Store listings linked from `/apps/ios` and `/apps/android`.
- `/terms` — Terms of service. Required for the same reason and for any future paid tier.
- Footer: GitHub, `datatug.app` cross-link, status, license, `/privacy`, `/terms`, contact.

Build: Astro (static) with Starlight for the /docs section, hosted on Cloudflare Pages. Content lives in MDX in this repo. CI: GitHub Actions runs build + link check + specscore lint on PR. Domains: datatug.io is canonical; datatug.app links back to datatug.io for marketing/docs and serves only the hosted UI.

This wins because it gives all three audiences a single front door with role-specific landing in one click, treats the AI-agent skills plugin as the headline activation path (matching the chosen primary CTA), and keeps marketing and docs in one repo and one toolchain so updates ship together.

## Alternatives Considered

**A. Single long landing page (no `/docs`, no `/apps` sub-pages).** Ship a one-page scroll with hero, capabilities, comparisons, install snippets, and external links to GitHub and the App/Play stores. *Why it lost:* the chosen MVP is "Marketing + Docs" and there are now four app surfaces (CLI, web, iOS, Android) plus pricing and legal pages — collapsing them into one page kills discoverability for store listings, hides the CLI command reference, and forces evaluators off-site to learn anything. Speed gain isn't worth the activation hit.

**B. Docs-first site (Mintlify or Docusaurus) with marketing as a stub.** Treat datatug.io as a docs portal with a single marketing landing. *Why it lost:* the homepage must convert three personas — including a non-developer decision-maker who reads positioning before docs — and host App Store/Play Store-grade `/apps/*` pages. A docs-framework theme makes positioning and app-marketing content second-class and bakes in branding constraints.

**C. Separate marketing repo and docs repo on two domains (`datatug.io` + `docs.datatug.io`).** Cleaner separation. *Why it lost:* doubles build/deploy/CI surface and creates two places copy can drift. With Astro + Starlight, marketing, `/apps/*`, and docs share one toolchain, one PR review, one lint pass — cheaper for a 1–2 person maintenance footprint.

**D. Put `/apps/web` content on `datatug.app` itself instead of `/apps/web` on `.io`.** Have the `.app` domain market itself. *Why it lost:* breaks the "`.io` = front door, `.app` = product" split that the brand brief commits to. Decision-makers landing on `.io` must be able to see every shipped surface without leaving the marketing site.
## MVP Scope

Two-week build, deployed at `datatug.io` behind Cloudflare Pages. In scope for v1:

- Astro + Starlight scaffold, MDX content, GitHub Actions CI (build + link check + `specscore lint`).
- `/` — Homepage with hero, primary skills-plugin CTA (Claude Code snippet), three persona blocks.
- `/ai` — Flagship positioning page (parent route).
- `/ai/skills` — Skills-plugin install landing for Claude Code (the canonical target of the homepage primary CTA).
- `/platform` — Capabilities cards.
- `/apps` — Hub page listing CLI, web, iOS, Android.
- `/apps/cli` — CLI overview + the `datatug query` command sub-page (proves the auto-generated reference pattern; remaining commands land in v1.1).
- `/apps/web` — Marketing page for `datatug.app`.
- `/apps/ios` and `/apps/android` — Stub landing pages with "coming soon" badges (real store listings link in once apps publish).
- `/integrations` — MCP server, JSON-RPC/HTTP API, and skills-plugin (Claude Code) pages with copy-pasteable snippets.
- `/compare` — Four-way differentiation table.
- `/docs` — Install, quickstart, MCP setup, skills-plugin setup for Claude Code.
- `/pricing` — Single-page statement of the current model (free / OSS in v1).
- `/built-with` — Cards for inGitDB, DALgo, SpecsCore, Synchestra; "Built With" strip on the homepage links here.
- `/privacy` and `/terms` — Required for App Store/Play Store linking.
- `/blog` — One launch post.

Embarrassing if shipped a day late.

## Not Doing (and Why)

- Interactive in-browser playground — too much scope for v1; defer until activation data justifies it.
- Per-agent skills-plugin guides for every coding agent — ship Claude Code first, add Codex/Cursor in v1.1 once the shape is proven.
- Blog content beyond a single launch post — content engine is a separate decision, not an MVP gate.
- Authentication, accounts, or any dynamic backend on datatug.io — .io is static; account-bearing surface lives at datatug.app.
- Migrating or redirecting datatug.app — the .app domain stays as the hosted UI; only outbound cross-links are added in v1.
- Localization beyond English — defer until traffic mix demonstrates demand.

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|------|------------|-----------------|
| Must-be-true | A "skills plugin for AI coding agents" is a real, installable artifact DataTug can ship in v1 (not vapor) — the homepage primary CTA depends on it working end-to-end. | Confirm the plugin manifest, distribution channel (e.g. Claude Code plugin marketplace, npm, Homebrew), and a working end-to-end install on at least Claude Code before site launch. |
| Must-be-true | The `.io` (marketing/docs) and `.app` (hosted UI) split is the durable brand decision — not in flux. | One-line confirmation from the brand owner; if revisited, the `/apps/web` page and footer cross-links collapse. |
| Should-be-true | All three personas can co-exist on one homepage without diluting any of them, given role-specific deep-link blocks below the fold. | Post-launch: heatmap + first-click analytics on persona blocks; if one persona's path under-performs by >50%, split into a dedicated landing. |
| Should-be-true | Astro Starlight can host the `/apps/cli` auto-generated command reference without a custom doc generator. | Spike: take one `datatug` command's `--help` output and render it through Starlight's MDX before committing to the pattern for all commands. |
| Should-be-true | Pricing page can credibly say "free / OSS in v1" without losing decision-makers — i.e. there's no commercial offering they expect to evaluate yet. | Sales/founder confirmation that no paid tier ships in this site's lifecycle window. |
| Might-be-true | The four-way `/compare` table will not draw competitor pushback or factual challenge that forces revision within 30 days of launch. | Internal review against current competitor docs before launch; monitor Twitter/HN/Reddit mentions post-launch. |
| Might-be-true | `/blog` with one launch post is enough; no editorial cadence is needed in the first 90 days. | Track inbound from search/blog after launch; revisit if organic flatlines. |


## SpecsCore Integration

- **New Features this would create:** A parent feature `website` at `spec/features/website/`, with one subfeature per root-level route: `home`, `ai` (parent of `skills`), `platform`, `knowledge-base`, `apps` (parent of `cli`, `web`, `ios`, `android`), `integrations`, `compare`, `docs`, `pricing`, `built-with`, `blog`, `privacy`, `terms`. Each subfeature owns its page's content, layout, and acceptance criteria.
- **Existing Features affected:** None — this is the first feature tree in `datatug-io`.
- **Dependencies:** Upstream artifact existence — the DataTug skills plugin must be installable before `/` and `/integrations` can ship their primary CTA. The CLI binary must be released before `/apps/cli` can render real `--help` output. iOS/Android app pages ship as stubs until the apps publish.

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/idea-specification*
