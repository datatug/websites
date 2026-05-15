---
title: MCP Server
description: Wire DataTug into MCP-aware agents.
---

## Claude Desktop

Add this to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "datatug": {
      "command": "datatug",
      "args": ["mcp"]
    }
  }
}
```

Restart Claude Desktop. The DataTug tools appear in the available-tools list.

## Verify

Ask: *"Use DataTug to introspect the demo project's schema."*
