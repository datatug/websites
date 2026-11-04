---
title: Install
description: Install the DataTug CLI.
---

## macOS / Linux — curl

```bash
(p=$(mktemp) && trap 'rm -f "$p"' EXIT && curl -fsSL https://datatug.app/get-cli -o "$p" && sh "$p")
```

The script detects your OS and architecture, downloads the matching release from
[GitHub](https://github.com/datatug/datatug/releases), verifies its SHA-256
checksum, and installs the `datatug` binary into `~/.local/bin`.

Environment overrides:

- `DATATUG_VERSION` — version tag to install (default: latest release).
- `DATATUG_INSTALL_DIR` — install location.
- `DATATUG_MODIFY_PATH=0` — do not edit a shell startup file.

When the install directory is not on your `PATH`, the installer appends one line
that adds it to your shell's startup file: `~/.zshrc` for zsh, `~/.bashrc` for
bash (`~/.bash_profile` on macOS), `~/.config/fish/config.fish` for fish, and
`~/.profile` otherwise. It prints the file, the line number and the line, for
example `export PATH="/Users/you/.local/bin:$PATH"`, and never adds the same line
twice. Open a new terminal, or run that line in the current one. With
`DATATUG_MODIFY_PATH=0` it changes no file and prints the line to add yourself.

To audit before running:

```bash
curl -fsSL https://datatug.app/get-cli -o get-cli.sh
less get-cli.sh
sh get-cli.sh
```

## Windows — PowerShell

```powershell
$p=Join-Path $env:TEMP ("datatug-"+[guid]::NewGuid()+".ps1"); try { irm https://datatug.app/get-cli.ps1 -OutFile $p -EA Stop; & $p } finally { Remove-Item $p -EA SilentlyContinue }
```

Installs to `%LOCALAPPDATA%\DataTug\bin`. Current Windows releases support amd64.

Environment overrides: `DATATUG_VERSION`, `DATATUG_INSTALL_DIR`.

## Install if needed, then run

`run-cli` checks that the DataTug CLI is installed and recent enough, installs or
updates it with the installer above when it is not, and then runs it with your
arguments (none opens the terminal UI):

```bash
curl -fsSL https://datatug.app/run-cli | sh -s -- ui --deep-link 'https://datatug.app/project/...'
```

```powershell
& ([scriptblock]::Create((irm https://datatug.app/run-cli.ps1))) ui --deep-link 'https://datatug.app/project/...'
```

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
