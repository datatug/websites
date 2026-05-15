---
title: Skills Plugin (Claude Code)
description: Install the DataTug skills plugin into Claude Code.
---

## Install

```bash
claude plugin install datatug/skills
```

Restart Claude Code.

## Use

In any session:

```
/datatug help
/datatug query --project demo --sql "SELECT 1"
```

The plugin exposes the full DataTug command surface as first-class tools the agent can call directly.
