---
title: Установка
description: Установите CLI DataTug.
---

## macOS / Linux — curl

```bash
(p=$(mktemp) && trap 'rm -f "$p"' EXIT && curl -fsSL https://datatug.app/get-cli -o "$p" && sh "$p")
```

Скрипт определяет ОС и архитектуру, загружает подходящий выпуск из
[GitHub](https://github.com/datatug/datatug/releases), проверяет контрольную сумму
SHA-256 и устанавливает бинарный файл `datatug` в `~/.local/bin`.

Переменные окружения для настройки:

- `DATATUG_VERSION` — устанавливаемая версия (по умолчанию: последний выпуск).
- `DATATUG_INSTALL_DIR` — каталог установки.
- `DATATUG_MODIFY_PATH=0` — не изменять файл запуска оболочки.

Если каталога установки нет в `PATH`, установщик дописывает одну строку,
добавляющую его, в файл запуска вашей оболочки: `~/.zshrc` для zsh, `~/.bashrc`
для bash (`~/.bash_profile` на macOS), `~/.config/fish/config.fish` для fish и
`~/.profile` в остальных случаях. Он выводит файл, номер строки и саму строку,
например `export PATH="/Users/you/.local/bin:$PATH"`, и никогда не добавляет одну
и ту же строку дважды. Откройте новый терминал или выполните эту строку в текущем.
С `DATATUG_MODIFY_PATH=0` файлы не меняются, а строка выводится, чтобы вы добавили
её сами.

Чтобы проверить скрипт до запуска:

```bash
curl -fsSL https://datatug.app/get-cli -o get-cli.sh
less get-cli.sh
sh get-cli.sh
```

## Windows — PowerShell

```powershell
$p=Join-Path $env:TEMP ("datatug-"+[guid]::NewGuid()+".ps1"); try { irm https://datatug.app/get-cli.ps1 -OutFile $p -EA Stop; & $p } finally { Remove-Item $p -EA SilentlyContinue }
```

Файл устанавливается в `%LOCALAPPDATA%\DataTug\bin`. Текущие выпуски для Windows
поддерживают amd64.

Переменные окружения для настройки: `DATATUG_VERSION`, `DATATUG_INSTALL_DIR`.

## Установить при необходимости и запустить

`run-cli` проверяет, что CLI DataTug установлен и достаточно свежий, при
необходимости устанавливает или обновляет его установщиком выше и запускает с
вашими аргументами (без аргументов открывается терминальный интерфейс):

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

Для установки любым из этих способов Go не требуется. ИИ-агентам следует
руководствоваться [официальной инструкцией по установке](/ru/agent-instructions/install/)
и запрашивать разрешение перед изменением компьютера.

## Проверка установки

```bash
datatug --version
```

Релизы: <https://github.com/datatug/datatug/releases>
