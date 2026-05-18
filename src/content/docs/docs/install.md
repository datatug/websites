---
title: Install
description: Install the DataTug CLI.
---

## macOS / Linux — curl

```bash
curl -fsSL https://datatug.io/install/get-cli | sh
```

The script detects your OS and architecture, downloads the matching release from
[GitHub](https://github.com/datatug/datatug-cli/releases), verifies its SHA-256
checksum, and installs the `datatug` binary into `/usr/local/bin` (or
`~/.local/bin` if that's not writable).

Environment overrides:

- `DATATUG_VERSION` — version tag to install (default: latest release).
- `DATATUG_INSTALL_DIR` — install location.

To audit before running:

```bash
curl -fsSL https://datatug.io/install/get-cli -o get-cli.sh
less get-cli.sh
sh get-cli.sh
```

## Windows — PowerShell

```powershell
powershell -c "irm https://datatug.io/install/get-cli.ps1 | iex"
```

Installs to `%LOCALAPPDATA%\Programs\datatug\bin` and adds it to your user PATH.

Environment overrides: `DATATUG_VERSION`, `DATATUG_INSTALL_DIR`.

## macOS — Homebrew

```bash
brew tap datatug/tap
brew install datatug
```

## Any platform — Go

```bash
go install github.com/datatug/datatug-cli@latest
```

## Verify

```bash
datatug --version
```

Source: <https://github.com/datatug/datatug-cli>
