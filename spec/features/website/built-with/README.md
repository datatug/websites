---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Built With

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/built-with?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/built-with?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/built-with?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/built-with?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

/built-with page. Promotes upstream open-source building blocks DataTug is built on or co-developed with — inGitDB, DALgo, SpecScore, Synchestra.

## Problem

DataTug is not built in isolation. Several of its core capabilities depend on independently maintained open-source projects from the same author/ecosystem — and those projects deserve credit, traffic, and the credibility boost that comes from a real downstream user. Visitors evaluating DataTug should also be able to see the substrate it stands on, both as a trust signal (no proprietary black-box layer) and as discovery for adjacent tools they may need.

There is no current page that surfaces this. The homepage will get a short "Built With" section that links here for the full picture.

## Behavior

The page lists each upstream building block as a card with: logo, one-line proposition, role in DataTug, status (production / used in… / co-developed), and primary link. Initial set:

- **[inGitDB](https://ingitdb.com/)** — Versioned database that stores data in text files (JSON / YAML / columnar) with Git-based version control. Role in DataTug: backs DataTug projects that live in a Git repository, enabling readable, diff-friendly, version-controlled query sets, dashboards, and pipelines.
- **[DALgo](https://github.com/dal-go/dalgo)** — Database Abstraction Layer for Go. Role in DataTug: provides the storage-engine-agnostic data access layer that lets DataTug talk to multiple backends through one contract.
- **[SpecScore](https://specscore.md/)** — Specification methodology and lint contract for engineered software. Role in DataTug: the entire `spec/` tree of this site (and DataTug itself) is authored and validated against SpecScore; every page Feature here exists because SpecScore says it should.
- **[Synchestra](https://synchestra.io/)** — Spec-driven development tooling and AI agent ecosystem. Role in DataTug: drives the spec → feature → task workflow and the AI-agent skills used to build, review, and ship DataTug.

The card design and copy are deliberately consistent so the page can grow without redesign as new building blocks are added or promoted out.

The page also carries a short editorial intro (2–3 sentences) framing why these choices matter — open-source substrate, single-author ecosystem coherence, no vendor lock-in at any layer.

## Acceptance Criteria

- [ ] Page exists at `/built-with` and renders without console errors.
- [ ] Each of the four initial building blocks is present as a card with logo, one-line proposition, role in DataTug, and primary link.
- [ ] Every primary link returns HTTP 200 at build time (link checker in CI).
- [ ] Card layout is reusable so adding a fifth building block requires only a content change, not a layout change.
- [ ] Page is linked from the homepage "Built With" section and from the global footer under "Ecosystem" (or equivalent label).
- [ ] An editorial intro of 2–3 sentences appears above the card grid explaining the "why".

## Open Questions

- Should the page distinguish "we built this" from "we use this" visually, or is one badge per card enough?
- Does the page list only first-party / single-author ecosystem projects (inGitDB, DALgo, SpecScore, Synchestra), or also major third-party deps (Astro, Starlight, Cloudflare Pages, Go stdlib drivers)?
- Where do logos live — hot-linked from each project's CDN or vendored into this repo for reliability?

---
*This document follows the https://specscore.md/feature-specification*
