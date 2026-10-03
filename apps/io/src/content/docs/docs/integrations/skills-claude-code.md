---
title: Skills Plugin (Claude Code)
description: Install the DataTug skills plugin into Claude Code.
---

## Prerequisite

The [DataTug CLI](https://github.com/datatug/datatug-cli#installation) must be installed and on your `PATH` first — the plugin's skills wrap the `datatug` CLI. Verify with `datatug --help`.

## Install

Inside Claude Code, add the [Sneat AI marketplace](https://github.com/sneat-co/ai-marketplace) and install the `datatug` plugin:

```
/plugin marketplace add sneat-co/ai-marketplace
/plugin install datatug@sneat-co
```

Then `/datatug:datatug-install` will guide CLI setup if you haven't installed it yet.

## Use

In any session:

```
/datatug help
/datatug query run --db sqlite://chinook.sqlite --from Customer \
  --policies-dir datatug-demo-projects/demo-project-1/policies \
  --as boss --role admin --format json
```

The plugin exposes the full DataTug command surface as first-class tools the agent can call directly.
