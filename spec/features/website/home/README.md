---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: Home

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/home?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/home?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/home?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/home?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

> **Updated 2026-10-11 (plan `datatug-app-landing`, Task 12).** DataTug.io serves `PlatformHome` at `/` as the marketing front door for the open DataTug platform (CLI/TUI, MCP server, Agent skills, open formats, substrate, and ecosystem). The previous product home is replaced on .io and lives at **https://datatug.app/**.

The public homepage at `/` introduces DataTug with the concise promise "Any data. Your questions. Real answers." It visually explains connected data sources, query results, AI assistance, relationships, and the visual query builder. The primary action opens the DataTug app; docs and local installation remain available.

## Problem

Visitors need to understand what DataTug helps them do before reading about its underlying tools. The homepage should show the product's exploration workflow and direct visitors to a real next step.

## Behavior

Top-to-bottom layout:

1. **Hero** — Three-line promise, brief explanation, four benefits, an "Explore the demo project" action (the public demo project, no account needed) and an "Open DataTug" action, a line saying who DataTug is free for, the intro video and a terminal link to the CLI installer, beside an illustrative product workspace whose caption also links to the demo project on two-column layouts.
2. **Data ecosystem strip** — Recognizable provider logos as a visual overview, without implying a verified connector matrix.
3. **Explore and join** — Relationship diagram, explanation, and five benefit points.
4. **Capabilities** — Connect, Explore, Query, Analyse, AI Chat, and Share.
5. **Visual query builder** — Illustrative workspace with data explorer, join builder, results, and context bag.
6. **Compact proof strip** — Product facts and a short value statement.
7. **Coastal closing section** — Tugboat artwork, app and documentation actions, local installation link, and a visual "Find public DataTug projects" search box. Public project search is not wired until that feature exists.

Product views on the homepage are illustrations. They do not promise that every shown interaction is currently available.

## Acceptance Criteria

- [ ] The homepage renders the new hero copy and each section above in order.
- [ ] Hero and builder illustrations, relationship diagram, provider logos, and coastal artwork are present at desktop and mobile widths.
- [ ] Primary, documentation, platform, and local-install links reach real destinations.
- [ ] The public project search box is visibly marked as coming soon and does not submit.
- [ ] The page fits viewports from 320px through desktop without horizontal page overflow or overlapping text.

## Open Questions

- What public-project index and search API should power the search box when that feature is built?

---

*This document follows the https://specscore.org/feature-specification*

---
*This document follows the https://specscore.org/feature-specification*
