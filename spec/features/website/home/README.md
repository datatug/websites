---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Home

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/home?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/home?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/home?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/home?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

Homepage at `/`. Hero with primary skills-plugin CTA, three persona blocks, secondary CTAs to CLI install and docs, and a "Built With" section that surfaces the open-source building blocks DataTug stands on.

## Problem

The homepage must convert three distinct audiences (agent builders, data engineers, decision-makers) without diluting any of them, and must establish credibility quickly — both by naming the activation path (skills plugin) and by showing the substrate (open-source building blocks, no proprietary black box).

## Behavior

Top-to-bottom layout:

1. **Hero** — One-line proposition ("Safe, deterministic data tooling for AI agents and infrastructure workflows"), primary CTA "Install the DataTug skills plugin" with Claude Code snippet, secondary CTAs "Install the CLI" and "Browse the docs."
2. **Persona blocks** (3 cards) — Agent builders / Data engineers / Decision-makers, each with a 2-line proposition and a deep link.
3. **Capability strip** — 4–6 short capability mentions linking to `/platform`.
4. **Built With** — Compact strip of logos for the upstream building blocks (inGitDB, DALgo, SpecScore, Synchestra) with one-line captions and a "See all →" link to `/built-with`. Establishes credibility and cross-promotes the upstream ecosystem.
5. **Comparison teaser** — 1–2 sentence positioning vs SQL assistants / AI chat DB tools, link to `/compare`.
6. **Footer CTAs** — GitHub, docs, datatug.app.

## Acceptance Criteria

- [ ] Hero, persona blocks, capability strip, Built With section, comparison teaser, and footer all render in this order on first paint.
- [ ] Primary CTA copy-paste snippet works end-to-end on Claude Code at the version pinned by the site build.
- [ ] Built With strip shows at least the four initial building blocks (inGitDB, DALgo, SpecScore, Synchestra) with logos and a link to `/built-with`.
- [ ] Lighthouse mobile score ≥ 90 across Performance, Accessibility, Best Practices, SEO.
- [ ] No layout shift (CLS < 0.05) at any viewport from 320px to 1920px.

## Open Questions

- Where exactly does the Built With strip sit — above or below the comparison teaser? Above is friendlier to skim-readers; below keeps positioning content together.
- Does the Built With strip use logos only, or logos + one-line captions? Logos-only is cleaner; captions make the cross-promotion intent obvious.

---
*This document follows the https://specscore.md/feature-specification*
