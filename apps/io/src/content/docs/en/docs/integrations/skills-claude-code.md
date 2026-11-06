---
title: Skills Plugin (Claude Code)
description: Install the DataTug skills plugin into Claude Code.
---

## Prerequisite

The [DataTug CLI](/en/docs/install) must be installed and on your `PATH` first — the plugin's skills wrap the `datatug` CLI. Verify with `datatug --help`.

## Install

Inside Claude Code, add the [DataTug AI marketplace](https://github.com/datatug/ai-marketplace) and install the `datatug` plugin:

```
/plugin marketplace add datatug/ai-marketplace
/plugin install datatug@datatug
```

Or, from a shell, the same two steps:

```
claude plugin marketplace add datatug/ai-marketplace
claude plugin install datatug@datatug
```

Then `/datatug:datatug-install` will guide CLI setup if you haven't installed it yet.

## Use

Each skill is a slash command named `/datatug:datatug-<skill>`. In any Claude Code session:

```
/datatug:datatug-projects
/datatug:datatug-validate
```

You can also just ask in plain language, and Claude picks the matching skill:

```
List my DataTug projects
```

The skills available today wrap the `datatug` CLI: `install`, `init`, `projects`, `scan`, `validate` and `serve`. `datasets` and `queries` are in development and `query-builder` is planned. The full list, with the status of each, is on [datatug.ai/skills](https://datatug.ai/skills/).
