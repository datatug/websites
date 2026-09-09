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
`datatug-cli` main after downloading the database and cloning a project: *"Phase 0
repair in progress"* — see the [CLI reference](/docs/reference/cli#datatug-demo) for the
exact error. Use the demo project you just cloned instead.

## 2. Start the agent

```bash
datatug serve --project ./datatug-demo-projects/demo-project-1 --port 8989
```

`serve` starts without any config file. Confirm it's up in another terminal:

```bash
curl http://localhost:8989/datatug/ping   # -> pong
```

The web UI (`datatug.app`) can, in principle, point at a running agent at
`/store/localhost:8989/project/demo-project-1` — but as of this build the web client's
requests to a local agent are missing the server's `/datatug` path prefix, so that click
path is broken end to end (tracked in the `datatug/datatug` hub's current-state audit).
The reliable path today is the CLI itself, below.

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
