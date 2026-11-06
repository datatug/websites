---
title: Плагин Skills для Claude Code
description: Установите плагин навыков DataTug в Claude Code.
---

## Предварительные требования

Сначала установите [CLI DataTug](/ru/docs/install)
и убедитесь, что он доступен через `PATH`: навыки плагина используют CLI `datatug`.
Проверьте установку командой `datatug --help`.

## Установка

В Claude Code добавьте [маркетплейс DataTug AI](https://github.com/datatug/ai-marketplace)
и установите плагин `datatug`:

```
/plugin marketplace add datatug/ai-marketplace
/plugin install datatug@datatug
```

Или в терминале, теми же двумя шагами:

```
claude plugin marketplace add datatug/ai-marketplace
claude plugin install datatug@datatug
```

Команда `/datatug:datatug-install` поможет настроить CLI, если вы ещё не установили
его.

## Использование

У каждого навыка есть slash-команда вида `/datatug:datatug-<skill>`. Выполните её
в любой сессии Claude Code:

```
/datatug:datatug-projects
/datatug:datatug-validate
```

Можно также задать вопрос обычным языком — Claude выберет подходящий навык:

```
List my DataTug projects
```

Доступные сегодня навыки используют CLI `datatug`: `install`, `init`, `projects`,
`scan`, `validate` и `serve`. Навыки `datasets` и `queries` разрабатываются, а
`query-builder` запланирован. Полный список и статус каждого навыка приведены на
странице [datatug.ai/skills](https://datatug.ai/skills/).
