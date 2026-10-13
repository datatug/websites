import type { Locale } from './locale';

export const cliPageCopy = {
  en: {
    title: 'CLI', description: 'The DataTug command-line application — TUI for people, CLI for pipelines and AI agents.',
    eyebrow: 'Apps / CLI', headline: 'One binary. Two modes.', lede: 'datatug ships as a single binary with a full-screen TUI for people and one-shot CLI commands for shell pipelines and AI agents.',
    tuiTitle: 'Mode 1 — TUI (interactive)', tui: 'Full-screen text UI for people. Project picker, schema tree, query editor, results pane, history. Best for ad-hoc exploration on a developer workstation.',
    tty: 'Requires a TTY. Supported terminals: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.',
    cliTitle: 'Mode 2 — CLI with parameters (stdin / stdout)', cli: 'One-shot commands. Reads parameters from flags and (where applicable) stdin. Writes machine-parseable output to stdout (JSON by default, table/CSV/NDJSON via flags). Errors and human-readable diagnostics go to stderr. Exit codes are stable. Safe for shell pipelines, CI jobs, Makefiles, and AI agents — the MCP server and function-calling adapters wrap this surface.',
    query: 'Run a parameterized query against any configured project.', snapshot: 'Create, list, and restore project / database snapshots.', diff: 'Compare two databases or snapshots at schema or row level.', schema: 'Inspect schemas, tables, columns, and relationships.',
    reference: 'Per-command reference is generated from `datatug … --help` at build time so it cannot drift.',
  },
  ru: {
    title: 'CLI', description: 'Командная строка DataTug: TUI для работы, CLI для конвейеров и ИИ-агентов.',
    eyebrow: 'Приложения / CLI', headline: 'Один бинарный файл. Два режима.', lede: 'datatug поставляется одним бинарным файлом: полноэкранный TUI для работы и одноразовые команды CLI для shell-конвейеров и ИИ-агентов.',
    tuiTitle: 'Режим 1 — TUI (интерактивный)', tui: 'Полноэкранный текстовый интерфейс: выбор проекта, дерево схем, редактор запросов, результаты и история. Подходит для исследования данных на рабочей станции разработчика.',
    tty: 'Требуется TTY. Поддерживаемые терминалы: iTerm2, Alacritty, kitty, Terminal.app и Windows Terminal.',
    cliTitle: 'Режим 2 — CLI с параметрами (stdin / stdout)', cli: 'Одноразовые команды. Читают параметры из флагов и, где применимо, stdin. Пишут машиночитаемый вывод в stdout (по умолчанию JSON; таблица, CSV и NDJSON доступны через флаги). Ошибки и пояснения идут в stderr. Коды завершения стабильны. Команды подходят для shell-конвейеров, CI, Makefile и ИИ-агентов; сервер MCP и адаптеры вызова функций используют этот интерфейс.',
    query: 'Выполнить параметризованный запрос в любом настроенном проекте.', snapshot: 'Создавать, просматривать и восстанавливать снимки проекта или базы данных.', diff: 'Сравнивать две базы данных или снимка на уровне схемы или строк.', schema: 'Исследовать схемы, таблицы, столбцы и связи.',
    reference: 'Справочник команд формируется во время сборки из `datatug … --help`, поэтому он соответствует CLI.',
  },
} as const satisfies Record<Locale, object>;
