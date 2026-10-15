---
title: Install
description: Install the DataTug CLI.
---

## macOS / Linux — curl

```bash
(p=$(mktemp) && trap 'rm -f "$p"' EXIT && curl -fsSL https://datatug.app/install/get-cli -o "$p" && sh "$p")
```

The script detects your OS and architecture, downloads the matching release from
[GitHub](https://github.com/datatug/datatug/releases), verifies its SHA-256
checksum, and installs the `datatug` binary into `~/.local/bin`.

Environment overrides:

- `DATATUG_VERSION` — version tag to install (default: latest release).
- `DATATUG_INSTALL_DIR` — install location.

To audit before running:

```bash
curl -fsSL https://datatug.app/install/get-cli -o get-cli.sh
less get-cli.sh
sh get-cli.sh
```

## Windows — PowerShell

```powershell
$p=Join-Path $env:TEMP ("datatug-"+[guid]::NewGuid()+".ps1"); try { irm https://datatug.app/install/get-cli.ps1 -OutFile $p -EA Stop; & $p } finally { Remove-Item $p -EA SilentlyContinue }
```

Installs to `%LOCALAPPDATA%\DataTug\bin`. Current Windows releases support amd64.

Environment overrides: `DATATUG_VERSION`, `DATATUG_INSTALL_DIR`.

## macOS / Linux — Homebrew

```bash
brew install --cask datatug/tap/datatug
```

None of these installation methods requires Go. AI agents should follow the
[official installation instructions](/en/agent-instructions/install/) and ask for
authorization before changing the machine.

## Verify

```bash
datatug --version
```

Releases: <https://github.com/datatug/datatug/releases>
