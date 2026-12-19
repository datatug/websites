---
format: https://specscore.org/feature-specification
status: Implementing
---

# Feature: Features

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/features?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/features?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/features?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/websites/spec/features/website/features?op=request-change) |
**Status:** Implementing
**Source Ideas:** —

## Summary

/en/features/ section on datatug.app: one page per DataTug project feature, ordered by the demo story (the case of order 11045), with statuses read from the shared registry.

## Problem

The product grew faster than its feature pages. On 2026-10-22 the section listed eight
entries while the web app already shipped saved queries, cards, dashboards and column
meanings, and was building HTTP queries, Incidents, public data and a log viewer. Two pills
had drifted: the "Follow related records" page showed the CLI's TugQL join status for a web
workflow, and Incidents were marked planned although their routes exist. A visitor could not
tell what DataTug does today, and the pages did not share the one demo story every other
surface uses.

Founder direction, 2026-10-22: project-related features in the code are specified (at least
top level) and present on this section. Supporting features (sign-in, accounts, payments,
settings, GitHub linking) are not listed here.

## Behavior

The section is built by `apps/app` from `src/content/features.ts` (data),
`src/pages/en/features/index.astro` (index) and `src/pages/en/features/[slug].astro`
(detail). It is English only, like the other inner pages.

### REQ: project-feature-parity

Every user-facing project capability of the DataTug web app or terminal app MUST have an
entry in the section, and every entry MUST correspond to at least one top-level feature
specification in a DataTug repository (`datatug/backstage`, `datatug/datatug-apps` or
`datatug/datatug-cli` `spec/features/`). A capability without a specification gets a
top-level one before, or together with, its page. A project capability that has no entry yet
MUST be listed in the table below with the reason, so the gap is visible. Supporting features
(authentication, accounts, billing, settings, repository linking) are out of scope.

Current mapping (entry → specification):

| Entry | Specification |
|---|---|
| find-your-data | backstage `schema-browsing` (lands with datatug/backstage#53) |
| query-workspace | backstage `query-workspace` |
| cards | datatug-apps `project-cards` |
| follow-related-records | backstage `related-data-navigation`, `query-workspace` |
| work-across-sources | backstage `heterogeneous-sources` |
| http-queries | datatug-apps `http-query-editor` |
| public-data | backstage `public-data-fabric` |
| dashboards | backstage `dashboards` |
| log-viewer | backstage `log-viewer` (lands with datatug/backstage#53) |
| investigate-production-issues | backstage `core-investigation-loop` |
| incidents | backstage `incidents` |
| detective-cases | backstage `investigation-context`, `evidence-records` |
| context-bag | backstage `context-bag` |
| meanings | backstage `query-column-meanings` |
| reusable-checks | backstage `checks` |
| preserve-data-knowledge | backstage `executable-knowledge-library` |
| *no entry yet:* project chat (`-/chat`) | datatug-apps `browser-chat-phase-1`, `browser-chat-phase-4-bookmarks`, `browser-chat-phase-5`; registry `browser-chat-byok`. Chat is presented on datatug.ai and the ways-to-use page today; a /features entry is a follow-up. |
| *no entry yet:* project Quick Search (`quick-search`, `tags`, `search-schema`) | backstage `project-quick-search` (Implementing). Premium and consent-gated; an entry follows once its public-demo behavior is settled. |

### REQ: registry-statuses

Every entry MUST show one availability pill rendered by the site kit's `StatusPill` from
the shared registry (`packages/site-kit/src/features.ts`). No page hand-writes a status.
When a /features entry covers a narrower capability than an existing id that other pages
use (for example `public-data` versus `ovdb-directory`, `project-incidents` versus
`incidentius-integration`), it gets its own id, so one id never means two capabilities. A
registry status changes only with evidence from the product repositories' `origin/main`
(and, where it matters, the deployed app), recorded in a comment next to the entry. A web
workflow MUST carry a web status, never the status of a CLI-only capability.

### REQ: honest-examples

Each entry's example is labelled by what it is: a *Worked example* runs in today's public
demo project and links straight to it; an *Example investigation plan* or *Illustrative
workflow* says in its result that it is not a live demo and why. Visuals are either real
captures of the public demo (listed in `public/static/features/README.md`, captioned "Live
demo capture") or labelled illustrations; a fabricated screenshot of the product is never
used.

### REQ: one-demo-story

Entries follow "The case of order 11045" (backstage `spec/features/public-demo`). Every
entry names its act and one line of that story using the story's identifiers (orders 11045,
11062, 11038; Bottom-Dollar Markets). Illustrative workflows and illustrations added from
2026-10-22 on use those identifiers too. Entries are numbered in story order (the act never
decreases), the index groups them by story stage, and each detail page links to the next
entry, the last returning to the first. While the guided demo of the story is not live, every
detail page says so.

Worked examples link to what runs in today's public demo project, which does not run the
story's Northwind and Shipping sources in the hosted app yet. Until it does, these examples
and illustrations keep their existing data and are grandfathered; they move to the story
when its acts are live:

- Chinook worked examples: find-your-data, query-workspace, follow-related-records,
  work-across-sources, investigate-production-issues, preserve-data-knowledge.
- Invoice-based examples: context-bag, detective-cases, reusable-checks.
- Demo project content as it is: cards (Customer card), dashboards (Northwind showcase
  board), incidents (sample Incident), meanings (Customer meanings).
- Illustrations `schema`, `records`, `sources`, `debug`, `knowledge`, `detective`, `checks`
  (Customer #42, invoices 318/1042 and similar).

## Acceptance Criteria

### AC: every-entry-has-a-spec-and-a-pill (verifies REQ:project-feature-parity, REQ:registry-statuses)

**Given** the built site
**When** a reader opens `/en/features/` and each detail page
**Then** every entry shows a pill whose `data-feature` exists in the registry, the mapping
table above names a specification for every entry, and `tests/unit/features.test.mjs`
passes.

### AC: no-cli-pill-on-web-workflow (verifies REQ:registry-statuses)

**Given** the "Follow related records" page
**When** its pill is rendered
**Then** it reads `related-records` (the web app's Related tab), not `dtql-joins`.

### AC: unavailable-is-labelled (verifies REQ:honest-examples)

**Given** an entry whose registry status is in development, planned or exploring
**When** its detail page is rendered
**Then** its example is not labelled *Worked example* (curated read-only demo content is
labelled *Sample content*), and an illustrative or planned example says it is the intended
workflow or an investigation plan rather than a live demo. A *preview* entry may keep a
worked example only when the example uses its working paths.

### AC: story-order (verifies REQ:one-demo-story)

**Given** the feature data
**When** the unit tests run
**Then** entries are numbered 01..N in story order with acts that never decrease, each
`related` points to the next entry, every entry has an act, and the index stages list every
entry exactly once.

## Open Questions

- When the guided demo of order 11045 goes live, which acts get deep links from these
  pages, and which illustrations are replaced by real captures of it?

---
*This document follows the https://specscore.org/feature-specification*
