---
title: Access policies
description: The file format datatug query run enforces before it reads a row.
---

`datatug query run` (see the [CLI reference](/en/docs/reference/cli#datatug-query-run))
enforces access policies before it opens a database session — the same
`pkg/accesspolicies` package `datatug-cli` wires into that command, built on the DALgo
`access` package (`github.com/dal-go/dalgo/access`). This page describes the file
format it loads, using the demo project's own policy as the example.

## Where policies live

`query run` looks for policy documents in, in order:

1. `--policies-dir <dir>` — explicit, must exist.
2. `$DATATUG_POLICIES_DIR` — explicit, must exist.
3. `~/.datatug/policies` — the default; missing is fine, and means "no policies."

Every `*.yaml`, `*.yml` and `*.json` file directly in that directory is loaded, in file
name order. `--policy <file>` adds one more document after the directory. `--no-policies`
skips discovery entirely and runs unrestricted — an explicit, visible opt-out, never a
silent one.

With no policy loaded and no `--no-policies`, `query run` refuses to run at all:

```
no access policies loaded; pass --no-policies to run unrestricted
```

## The demo's policy

[`demo-project-1/policies/customers.yaml`](https://github.com/datatug/datatug-demo-project/blob/main/demo-project-1/policies/customers.yaml):

```yaml
apiVersion: dalgo.io/access/v1
kind: AccessPolicy
metadata:
  name: demo-project-1
default: deny
ruleSets:
  admin:
    - path: /**
      rules:
        - id: admin-full-access
          effect: allow
          operations: [readwrite]
    - opaqueQuery: true
      rules:
        - id: admin-native-sql
          effect: allow
          operations: [query]
  support:
    - path: /Customer
      rules:
        - id: customers-support
          effect: allow
          operations: [query]
          where:
            op: "=="
            left: { field: Country }
            right: { value: Canada }
          fields:
            - CustomerId
            - FirstName
            - LastName
            - Company
            - Address
            - City
            - State
            - Country
            - PostalCode
            - Phone
            - Fax
            - SupportRepId
bindings:
  roles:
    admin: [admin]
    support: [support]
```

Run it: `datatug query run --db sqlite://chinook.sqlite --from Customer --policies-dir demo-project-1/policies --as <user> --role <role>` — see [Quickstart](/en/docs/quickstart) for
the full walkthrough, admin vs. support, side by side.

## Document shape

Top level (`github.com/dal-go/dalgo/access.Document`):

| Field | Meaning |
|---|---|
| `apiVersion` | `dalgo.io/access/v1` (the only stable version so far) |
| `kind` | `AccessPolicy` (this page) or `AuditPolicy` |
| `metadata.name` | The policy's name — appears in `query run`'s stderr explanation line |
| `default` | `deny` (or `allow`, though every example ships `deny`) — what applies when no rule matches |
| `ruleSets` + `bindings` | A **principal policy set**: named rule sets (each a scope tree, like the two above) plus who is bound to which. This is the shape the demo uses. |
| `scopes` | The alternative to `ruleSets`/`bindings` — a single unnamed scope tree with no principal binding, for callers that decide the policy out of band. A document has one or the other, not both. |

`bindings` maps `roles`, `groups`, `users` (each `name → [rule set, ...]`) and
`everyone` (`[rule set, ...]`) to rule-set names. `query run --as <user> --role <r> --group <g>`
builds the principal `query run` authorizes against; a rule set applies when its binding
matches that principal.

Each entry under a rule set is a **scope**, and selects exactly one of two resource
kinds — a document with both `path` and `opaqueQuery` on the same scope is rejected:

| Field | Meaning |
|---|---|
| `path` | **Structured** resource: a path this scope covers, e.g. `/Customer` (a collection at the root) or `/**` (everything). Nested `scopes` append their path to the parent. Every read `query run` executes through `--from` or a TugQL `-f`/`--query` document is structured — DALgo parses it, so row conditions and field allow-lists apply. |
| `opaqueQuery` | **Opaque** resource (`true`/`false`): raw, unparsed query text — a native `SQL`-type saved query (see [Native SQL](#native-sql-the-opaquequery-resource) below). Must be a top-level entry in the rule set (cannot nest under a `path` scope). |
| `rules` | The rules that apply within this scope. |

Each **rule**:

| Field | Meaning |
|---|---|
| `id` | Rule name — appears in `query run`'s explanation (`rule "support/customers-support"`) |
| `effect` | `allow` or `deny` |
| `operations` | Any of `get`, `exists`, `query`, `insert`, `set`, `update`, `delete`, `truncate`, or the group shorthands `read`, `write`, `readwrite` |
| `where` | Optional, allow rules only: a row condition, written in TugQL condition syntax (`op` + `left`/`right`, or `and`/`or` groups of the same) — rows that don't satisfy it aren't returned |
| `check` | Optional, allow rules only: a post-write condition (defaults to `where`) — not used by `query run`, which is read-only |
| `fields` | Optional, allow rules only: a field allow-list — every other field is stripped from the result, not merely blanked |

A `where` comparison's `left`/`right` is one of `field: <name>`, `value: <literal>`,
`values: [<literal>, ...]` (for `in`), or `param: <name>` (resolved from `--var`, or
from `--as` via the built-in `$currentUser` variable). Supported operators: `==`, `in`,
`>`, `>=`, `<`, `<=`.

Rule precedence, most to least specific: the deepest matching path wins; among rules at
the same depth, an unconditional rule (no `where`) settles the request outright, while
conditional (`where`-bearing) rules combine as an OR of their row conditions.

## What `query run` reports

Unless `-q/--quiet` is passed, every run prints one line per matching policy to stderr,
naming the policy source file, the winning rule, the row condition applied (if any), the
field allow-list (if any), and the principal it matched — exactly what the demo's
`support` example above shows. This is the "limitations" record — never silent, always
attributable to a named rule.

## Native SQL: the `opaqueQuery` resource

The [Phase 1 core-investigation-loop spec](https://github.com/datatug/datatug/blob/main/spec/features/core-investigation-loop/README.md)
(hub repo, `datatug/datatug`) records a deliberate limitation: DALgo cannot rewrite SQL
text it doesn't parse, so a project's `SQL`-type saved queries (stored as
`<id>.query.sql` + `<id>.query.json`, e.g. the demo's `customers/customer-purchases-by-genre`)
run as opaque text — only **source-level** policy (allow the whole native-SQL resource,
or don't) applies, never row conditions or field allow-lists, and the result says so
plainly. This is why `opaqueQuery` is a separate resource kind from every `path` scope
above: a policy that grants `admin` `path: /**` says nothing about whether `admin` may
run native SQL at all — that needs its own, explicit `opaqueQuery: true` scope, as the
demo's policy above now has.

`datatug query run --project <dir> --query <id>` runs a project's saved library query
(`SQL`, `TugQL` / `DTQL`, or `HTTP`) by ID against an environment's database, through this exact
policy path — see [the CLI reference](/en/docs/reference/cli#running-a-saved-query-by-id)
for its flags. The same `secureread.Executor` also backs `datatug serve`'s
`exec/run_query` and `exec/execute_commands` endpoints, so this is one enforcement
point, not three.

### A verified run

Built from `datatug-cli` main (`CGO_ENABLED=0 go build .`) against a copy of
`demo-project-1` with its `local` environment's `chinook-local` catalog pointed at a
real SQLite file. `admin` (bound to the policy's `opaqueQuery: true` scope above):

```bash
$ datatug query run --project demo-project-1 --query customers/customer-purchases-by-genre \
  --env local --as boss --role admin --var CustomerId=5
row/column policies not applied to native SQL
$key  GenreName           TotalSpent          TracksPurchased
      Rock                14.85               15
      Metal               5.9399999999999995  6
      TV Shows            3.98                2
      Pop                 3.96                4
      Alternative & Punk  3.96                4
      Latin               2.9699999999999998  3
      Jazz                2.9699999999999998  3
      Drama               1.99                1
```

`support` (no `opaqueQuery` grant — still denied, unchanged from before this policy was
fixed):

```bash
$ datatug query run --project demo-project-1 --query customers/customer-purchases-by-genre \
  --env local --as agent --role support --var CustomerId=5
Dalgo access denied: policy="demo-project-1" source="demo-project-1/policies/customers.yaml"
operation=query resource=opaque-query:SELECT
    g.Name AS GenreName, ...
: no matching allow rule.
```
(exit 5 — `exitCodeAccessDenied`, the same code every other policy refusal uses,
structured or opaque; SQL text trimmed above for length, not edited for content.)

The `row/column policies not applied to native SQL` line on the admin run is the
limitation this section opened with, reported plainly rather than left implicit — the
same "limitations" record [above](#what-query-run-reports) describes for structured
reads, extended to native SQL's one coarser-grained rule.
