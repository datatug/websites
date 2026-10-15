import type { Locale } from './locale';

export const cliPageCopy = {
  en: {
    title: 'CLI', description: 'The DataTug command-line application — TUI for people, CLI for pipelines and AI agents.',
    eyebrow: 'Apps / CLI', headline: 'One binary. Two modes.', lede: 'datatug ships as a single binary with a full-screen TUI for people and one-shot CLI commands for shell pipelines and AI agents.',
    tuiTitle: 'Mode 1 — TUI (interactive)', tui: 'Full-screen text UI for people. Project picker, schema tree, query editor, results pane, history. Best for ad-hoc exploration on a developer workstation.',
    tty: 'Requires a TTY. Supported terminals: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.',
    cliTitle: 'Mode 2 — CLI with parameters (stdin / stdout)', cli: 'One-shot commands. Reads parameters from flags and (where applicable) stdin. Writes results to stdout and diagnostics to stderr; commands such as `query run` choose the format with `--format` (grid by default, or json, jsonl, csv, yaml), and `compare` has `--json`. Meant for shell pipelines, CI jobs, Makefiles, and AI agents.',
    query: 'Run a query against a database URL or a saved query of a project, as JSON, CSV or a grid.', snapshot: 'Create, list, and restore project / database snapshots.', diff: 'Compare two copies of a database: schema changes, then every row.', schema: 'Print the schemas, tables and columns of a scanned project as text or JSON.',
    reference: 'Every command and flag: `datatug -h` and `datatug <command> -h`, and the CLI reference in the docs.',
  },
  ru: {
    title: 'CLI', description: 'Командная строка DataTug: TUI для работы, CLI для конвейеров и ИИ-агентов.',
    eyebrow: 'Приложения / CLI', headline: 'Один бинарный файл. Два режима.', lede: 'datatug поставляется одним бинарным файлом: полноэкранный TUI для работы и одноразовые команды CLI для shell-конвейеров и ИИ-агентов.',
    tuiTitle: 'Режим 1 — TUI (интерактивный)', tui: 'Полноэкранный текстовый интерфейс: выбор проекта, дерево схем, редактор запросов, результаты и история. Подходит для исследования данных на рабочей станции разработчика.',
    tty: 'Требуется TTY. Поддерживаемые терминалы: iTerm2, Alacritty, kitty, Terminal.app и Windows Terminal.',
    cliTitle: 'Режим 2 — CLI с параметрами (stdin / stdout)', cli: 'Одноразовые команды. Читают параметры из флагов и, где применимо, stdin. Результаты идут в stdout, пояснения в stderr; такие команды, как `query run`, выбирают формат флагом `--format` (по умолчанию таблица, либо json, jsonl, csv, yaml), а у `compare` есть `--json`. Подходят для shell-конвейеров, CI, Makefile и ИИ-агентов.',
    query: 'Выполнить запрос к базе по URL или сохранённый запрос проекта; вывод в JSON, CSV или таблицей.', snapshot: 'Создавать, просматривать и восстанавливать снимки проекта или базы данных.', diff: 'Сравнивать две копии базы данных: изменения схемы, затем каждую строку.', schema: 'Печатать схемы, таблицы и столбцы просканированного проекта текстом или JSON.',
    reference: 'Все команды и флаги: `datatug -h` и `datatug <команда> -h`, а также справочник по CLI в документации.',
  },
} as const satisfies Record<Locale, object>;
