---
title: Quickstart
description: Run your first DataTug query, with real access-policy enforcement, against the demo project.
---

After [installing](/en/docs/install), the fastest way to see DataTug work is `datatug
demo` — one command that installs and serves a real, policy-secured demo project. If
you'd rather wire up your own project directory by hand, skip to [the manual
path](#2-manual-path-clone--serve---project) below; either way, section 3 below runs
the same policy-secured queries against what you end up with.

## 1. `datatug demo` — the fastest path

```bash
datatug demo
```

This clones/refreshes
[`datatug-demo-project`](https://github.com/datatug/datatug-demo-project) into
`~/datatug/`, downloads and verifies the Chinook SQLite fixture(s) it needs, registers
`demo-project-1`, then serves it — equivalent to `datatug serve --project <dir> --as
admin --role admin`. Run for real, it prints, then keeps running:

```
Cloning/updating demo project repo from https://github.com/datatug/datatug-demo-project.git ...
Downloading SQLite version of Chinook database...
DataTug demo project is ready at ~/datatug/github.com/datatug/datatug-demo-project/demo-project-1
serve: 1 access policy document(s) loaded; serving as principal &{ID:admin Roles:[admin] Groups:[]}
DataTug agent API: http://localhost:8989/datatug
DataTug web UI for this agent: https://datatug.app/store/http-localhost:8989
...
Serving on: http://localhost:8989
```

(The `...` stands in for ~30 route-registration log lines — every `/datatug/*` route
`serve` mounts; see [`datatug serve`](/en/docs/reference/cli#datatug-serve) for what they
cover.)

Confirm it's up in another terminal:

```bash
curl http://localhost:8989/datatug/ping   # -> pong
```

Re-running `datatug demo` later just fast-forwards the clone and re-verifies the
SQLite file(s) already on disk — pass `--reset-db`/`--reset-project` to force a fresh
download/clone instead. With this path, the SQLite fixture you'll query in step 3 is
already at `~/datatug/dbs/chinook-local.sqlite`, and the project at
`~/datatug/github.com/datatug/datatug-demo-project/demo-project-1` — no separate
clone or download needed. Stop it with `Ctrl+C` before trying the manual path below on
the same port.

## 2. Manual path: clone + `serve --project`

Prefer to point `serve` at a project directory you control? Clone the demo project
yourself:

```bash
git clone https://github.com/datatug/datatug-demo-project
```

`demo-project-1` ships an access policy (`policies/customers.yaml`, see step 3), so
`serve` refuses to start without a principal:

```bash
datatug serve --project ./datatug-demo-project/demo-project-1 --port 8989 \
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
See [Access policies](/en/docs/concepts/access-policies) for the file format.

You'll need a Chinook SQLite file. If you ran `datatug demo` above, it's already at
`~/datatug/dbs/chinook-local.sqlite` — use that path below. Following the manual path
instead, fetch one yourself:

```bash
curl -fsSL -o chinook.sqlite \
  "https://github.com/datatug/chinook-database/blob/master/ChinookDatabase/DataSources/Chinook_Sqlite.sqlite?raw=true"
```

As `admin`, every `Customer` column comes back, `Email` included:

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-project/demo-project-1/policies \
  --as boss --role admin --format json
```

As `support`, only Canadian rows come back, and the `Email` column is gone from the
output entirely — not blanked, absent:

```bash
datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-project/demo-project-1/policies \
  --as agent --role support --format json
```

## 4. Query the inGitDB source

The demo also ships an inGitDB collection — support-ticket notes keyed by customer,
outside the SQL database entirely:

```bash
datatug query run --db ingitdb://datatug-demo-project/demo-project-1/data/ingitdb \
  --from support-notes --no-policies
```

(`--no-policies` because the demo's policy set has no rule for this collection, and the
default is deny — an unrestricted principal would otherwise see zero rows, not an
error.)

That's the loop: one CLI, three ways to read the same kind of question — a SQL table
with row/column policy enforcement, and a Git-native collection alongside it — through
the same `query run` command. The demo project ships a fourth: two live public HTTP
APIs (country facts, currency rates) wired in as DALgo collections the exact same
way — see [HTTP Reference Sources](/en/docs/concepts/http-sources) for a runnable
walkthrough, including the live-vs-snapshot fallback that keeps them answering with the
network disabled.
