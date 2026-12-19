---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: Knowledge Base

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/knowledge-base?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/knowledge-base?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/knowledge-base?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/knowledge-base?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

> **Moved 2026-10-11 (plan `datatug-app-landing`, Task 12).** The knowledge graph page is at **https://datatug.app/en/knowledge-graph/** (`apps/app`), while `datatug.io/knowledge-graph/` temporarily (302) redirects to it, and legacy `/knowledge-base` permanently (301) redirects to it.

/knowledge-base page. Dedicated landing for DataTug's semantic knowledge base — entity/field mapping, auto-classification, automatic context surfacing, collaborative sharing at private/team/department/company scopes.

## Problem

The semantic knowledge base is DataTug's strongest single differentiator versus generic SQL tools and AI chat DB tools, but it has no dedicated marketing surface. The homepage section can introduce it; it cannot fully explain entity mapping, auto-classification, sharing scopes, and the AI-context payoff. Decision-makers and agent builders need a page they can deep-link to, share in slack, and read end-to-end before deciding to evaluate DataTug.

## Behavior

A long-form marketing page that walks through the knowledge base in five movements:

1. **Hero** — eyebrow "Knowledge base", H1 "Your databases, with context.", lede covering the four pillars in one breath.
2. **The problem** — "Schemas are not the same as meaning." Names the wiki-page-nobody-updates / senior-engineer-head / SQL-comments fragmentation that the KB replaces.
3. **How it works (four cards)** — entity mapping, auto-classification by naming patterns, automatic context surfacing across surfaces, collaborative editing.
4. **Sharing scopes** — Private → Team → Department → Company, with one card per scope explaining when it's used.
5. **Why it matters for AI** — the cost-and-correctness argument: the KB pre-loads context so the agent doesn't burn tokens guessing semantics, and gets the right answer the first time.
6. **Where it lives** — one source, every surface (TUI / web / CLI / MCP / skills plugin).

The page is linked from the homepage Knowledge Base section, the global header nav, and the footer under "DataTug".

## Acceptance Criteria

- [ ] Page exists at `/knowledge-base` and renders without console errors.
- [ ] Page is linked from the global header nav, the global footer (DataTug column), and the homepage Knowledge Base section CTA.
- [ ] Hero clearly states: tables → entities, columns → fields, naming-pattern auto-classification, automatic context, collaborative sharing.
- [ ] All four pillars (mapping, auto-classification, automatic context, sharing) appear as distinct visual blocks.
- [ ] Sharing-scope ladder lists all four scopes (Private, Team, Department, Company) with concrete one-line use-cases.
- [ ] AI section explicitly names the token-cost / correctness payoff so it ties back to the homepage hero CTA "extends your agent's capabilities while cutting token usage".
- [ ] Page is reachable from `/platform` and links back to `/platform` and `/ai/skills`.

## Open Questions

- Do we ship a screenshot of the entity mapping UI in v1, or stay copy-only until the UI design is locked?
- Is the sharing model literally "private / team / department / company" four-tier, or do we want a custom-group dimension on top?
- What's the canonical example dataset for the page — a customer-orders schema, or something less generic?
- Should auto-classification rules be customer-extensible (configurable patterns), and should v1 say so?

---
*This document follows the https://specscore.org/feature-specification*
