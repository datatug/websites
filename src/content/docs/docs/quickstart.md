---
title: Quickstart
description: Run your first DataTug query, with real access-policy enforcement, against the demo project.
---

After [installing](/docs/install), clone the demo project — it's a separate repo, and
this walkthrough uses its `demo-project-1`:

```bash
git clone https://github.com/datatug/datatug-demo-projects
```

## 1. `datatug demo` — skip it for now

`datatug demo` (installs a demo DB and project into `~/datatug/`) currently fails on
`datatug-cli` main — *"Phase 0 repair in progress"*. Exactly where it fails depends on
how the binary was built (a Homebrew/released binary fails earlier than one you build
yourself with a plain `go build`) — see the [CLI
reference](/docs/reference/cli#datatug-demo) for both exact errors. Either way it
downloads the DB first; use the demo project you just cloned instead.

## 2. Start the agent

`demo-project-1` ships an access policy (`policies/customers.yaml`, see step 3), so
`serve` now refuses to start without a principal:

```bash
datatug serve --project ./datatug-demo-projects/demo-project-1 --port 8989 \
  --as boss --role admin
```

`serve` starts without any config file. It prints, then keeps running:

```
serve: 1 access policy document(s) loaded; serving as principal &{ID:boss Roles:[admin] Groups:[]}
DataTug agent API: http://localhost:8989/datatug
DataTug web UI for this agent: https://datatug.app/store/http-localhost:8989
```

Confirm it's up in another terminal:

```bash
curl http://localhost:8989/datatug/ping   # -> pong
```

The web UI (`datatug.app`) can, in principle, point at a running agent at the
`DataTug web UI for this agent` link printed above (`/store/http-<host>:<port>` — the
CLI changed this URL's shape recently to carry the scheme explicitly). Whether the web
client's own requests to a local agent still 404 on a missing `/datatug` path prefix is
tracked in the `datatug/datatug` hub's current-state audit and wasn't re-tested from
this repo. The reliable path today is the CLI itself, below.

## 3. Run a policy-secured query

The demo ships an access policy (`demo-project-1/policies/customers.yaml`) with two
roles: `admin` (unrestricted) and `support` (Canada-only rows, `Email` column hidden).
See [Access policies](/docs/concepts/access-policies) for the file format.

You'll need a Chinook SQLite file — `datatug demo`'s failed run above still downloads
one to `~/datatug/dbs/chinook-local.sqlite` before it errors, or fetch it yourself:

```bash
curl -fsSL -o chinook.sqlite \
  "https://github.com/datatug/chinook-database/blob/master/ChinookDatabase/DataSources/Chinook_Sqlite.sqlite?raw=true"
```

As `admin`, every `Customer` column comes back, `Email` included:

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-projects/demo-project-1/policies \
  --as boss --role admin --format json
```

As `support`, only Canadian rows come back, and the `Email` column is gone from the
output entirely — not blanked, absent:

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-projects/demo-project-1/policies \
  --as agent --role support --format json
```

## 4. Query the inGitDB source

The demo also ships an inGitDB collection — support-ticket notes keyed by customer,
outside the SQL database entirely:

```bash
datatug query run --db ingitdb://datatug-demo-projects/demo-project-1/data/ingitdb \
  --from support-notes --no-policies
```

(`--no-policies` because the demo's policy set has no rule for this collection, and the
default is deny — an unrestricted principal would otherwise see zero rows, not an
error.)

That's the loop: one CLI, three ways to read the same kind of question — a SQL table
with row/column policy enforcement, and a Git-native collection alongside it — through
the same `query run` command.
