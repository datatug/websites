---
title: DeepSeek Harness
description: Install the DataTug plugin into DeepSeek Harness and browse projects, tables and rows inside the Harness.
---

The DataTug plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) puts DataTug into the
Harness itself: a **DataTug tab in the right sidebar** for browsing projects, databases, schemas, tables, columns and
rows, a **`datatug` tool** for the agent, and the same agent skills this site documents for Claude Code.

## Prerequisite

The [DataTug CLI](/en/docs/install) must be installed and on the `PATH` of the process that runs DeepSeek Harness —
the plugin runs `datatug` for every read. Verify with `datatug --version`, then start (or restart) the Harness from a
shell where that command works.

## Install

The plugin lives in the [`dsh/` directory of the datatug/ai-plugin repository](https://github.com/datatug/ai-plugin/tree/main/dsh).

### In Creator mode (recommended)

[Creator mode](https://github.com/deepseek-ai/deepseek-harness) is the DeepSeek Harness mode whose agent can install
plugin bundles. Clone the repository and ask the agent to install the bundle from the `dsh` folder:

```bash
git clone https://github.com/datatug/ai-plugin
```

Then, in a Creator mode session:

```text
Install the DataTug plugin from /absolute/path/to/ai-plugin/dsh
```

The agent calls `plugin_manager` with `install_bundle` and that directory. The profile then depends on the package and
selects its bundle.

### From a shell

```bash
dsh plugin --profile web add /absolute/path/to/ai-plugin/dsh
```

Reload the Harness page afterwards. The Host half loads as the bundle is selected; a newly installed browser half is
picked up on the next page load.

## Use

Open the right sidebar, press the compass (guide), and pick **DataTug**.

- Pick one of your registered projects, or paste the folder of a DataTug project.
- Choose a table: its columns, keys and types are listed, with **Load 10 / 50 / 100 rows** and **Copy CSV**.
- The header shows the CLI version, or says why the CLI is unavailable.

The agent gets a `datatug` tool for the same work:

| Action | Reads |
|---|---|
| `projects` | Registered projects |
| `show` | A project's environments, sources, schemas, tables and columns |
| `queries`, `datasets` | Saved queries and datasets |
| `rows` | First rows of a table |
| `query` | One saved query |
| `scan`, `validate` | Scan a database into a project, or validate a project |

and the DataTug skills (`datatug-projects`, `datatug-queries`, `datatug-scan`, …) in its skill catalog.

## Configuration

Set the bundle row's `config` in the profile's `cordis.patch.yml`:

| Field | Default | Meaning |
|---|---|---|
| `command` | `datatug` | Executable name or absolute path |
| `cwd` | the Harness working directory | Working directory of every `datatug` run |
| `timeoutMs` | `20000` | Budget for one read |
| `maxRows` | `200` | Upper bound for a table read |
| `skills` | `true` | Set `false` to install the panel and tool without the skills |

## Uninstall

```bash
dsh plugin --profile web remove @datatug/dsh-plugin
```

## Limits

The panel is read-only, keeps no data of its own and holds no credentials: it runs your local `datatug` CLI, which
resolves `datatug://` references and applies your access policies. Writing (scanning, project setup) stays with the
`datatug` tool and the CLI. Rows reach the model only when the agent asks for them; what you open in the panel stays
in the panel.
