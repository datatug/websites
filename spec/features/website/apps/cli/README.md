---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Apps - CLI

> [SpecScore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/apps/cli?op=explore) | [Edit](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/apps/cli?op=edit) | [Ask question](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/apps/cli?op=ask) | [Request change](https://specscore.studio/app/github.com/datatug/datatug-io/spec/features/website/apps/cli?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

`/apps/cli` is the marketing + reference landing for the DataTug command-line application. Upstream source: <https://github.com/datatug/datatug-cli> (Go module `github.com/datatug/datatug-cli`, installable via `go install` or Homebrew tap `datatug/tap`). The page documents two distinct ways to invoke the binary — interactive TUI and one-shot CLI with parameters — and links to per-command sub-pages for the CLI mode.

## Problem

DataTug ships a single binary with two operating modes that serve very different audiences:

- A human exploring data interactively wants a screen-based interface with navigation, panes, and history.
- An AI agent or shell pipeline wants a deterministic command with arguments in and bytes out — no TTY, no prompts.

Without a clear page that names both modes and shows how to invoke each, evaluators conflate "DataTug CLI" with one mode or the other and miss half the product. The page must make the split obvious in seconds.

## Behavior

The page documents two top-level modes and links to a sub-page per mode.

### Mode 1 — TUI (interactive)

Invoked with `datatug --tui` (or whatever the canonical entry point is at ship time). Full-screen text UI for humans: project picker, tree of databases/schemas/tables, query editor, results pane, and history. Best for ad-hoc exploration on a developer workstation.

The page shows: a short demo (asciinema or animated GIF), the launch command, supported terminals, and a link to the TUI sub-page covering panes, keybindings, and limitations (e.g. requires a TTY).

### Mode 2 — CLI with parameters (stdin / stdout)

Invoked as `datatug <command> [flags]` — e.g. `datatug query --project … --sql …`, `datatug snapshot create …`, `datatug schema introspect …`. Reads parameters from flags and (where applicable) from stdin; writes machine-parseable output to stdout (JSON by default, table/CSV/NDJSON via flags); errors and human-readable diagnostics go to stderr; exit codes are stable and documented. Designed to be safe to call from shell pipelines, CI jobs, Makefiles, and AI agents (MCP server / function-calling adapters wrap this surface).

The page shows: install snippets, a copy-pasteable hello-world (`datatug query --project demo --sql 'SELECT 1'`), the global flags, the output-format matrix, and a link to a per-command sub-page for each top-level command. Per-command sub-pages are generated from the binary's own `--help` output so the reference cannot drift from the shipped behavior.

## Acceptance Criteria

- [ ] Page exists at `/apps/cli` and renders without console errors.
- [ ] Page links to <https://github.com/datatug/datatug-cli> in at least one prominent place (hero or install block).
- [ ] Page shows install snippets for `go install` and Homebrew tap `datatug/tap`.
- [ ] Page names "TUI" and "CLI with parameters" as distinct modes within the first viewport, with a one-line proposition for each.
- [ ] TUI section shows the launch command and links to the TUI sub-page.
- [ ] CLI section shows a working hello-world command, the global flags, the supported stdout output formats, and links to per-command sub-pages.
- [ ] Per-command sub-pages exist for every top-level command shipped by the upstream CLI at the version pinned by the site build.
- [ ] Per-command reference content is generated from `datatug … --help` (or the equivalent machine-readable source) at build time, not hand-written.

## Open Questions

- Which command is the canonical "hello world" example in the CLI section?
- Is the launch flag for TUI mode `--tui`, a `tui` subcommand, or both? Pin one for the marketing copy.
- How are per-command sub-pages generated at build time — script that shells out to `datatug … --help`, or a JSON schema the CLI exports?
- Does the page version-pin to a CLI release, or always reflect `main`?

---
*This document follows the https://specscore.md/feature-specification*
