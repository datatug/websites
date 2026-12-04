/**
 * The words of datatug.ai's ETL landing, `/etl/` and `/ru/etl/` (founder 2026-12-03): "Build your ETL with your AI agent, using an open
 * standard and free tools". Its own dictionary: the page exists in English and Russian only, so the fourteen site dictionaries do not carry
 * it. The body is the kit's (components/EtlLanding.astro), shared with datatug.app's and datatug.io's ETL pages.
 *
 * What may be claimed, checked on 2026-12-03:
 *   - The tool is openflange-go v0.0.2, an experimental pre-release (2026-12-04; v0.0.1 was 2026-12-03) that implements the draft v0.1 specifications: public under
 *     Apache-2.0, installed with `go install …@v0.0.2` or built from source. It reports itself as `openflange 0.0.2`. Its README and
 *     docs/cli.md document `init`, `validate [--plan]`, `test`, `run` and `inspect`; no other command is shown here.
 *   - The example (the manifest, the test, the pipeline and the three commands with their full output) is `ETL_EXAMPLE` below, and
 *     tests/unit/etl-example.test.mjs runs it against openflange 0.0.2 and compares the output with the page (only timings may differ). It is
 *     what one agent run can look like, not a recording of one.
 *   - The DataTug plugin (datatug/ai-plugin, from datatug/ai-marketplace) exists and covers exploring data and running queries with the
 *     DataTug CLI (the registry's `skills-plugin`). It has no pipeline skill, and the page says so.
 *   - Running pipelines inside DataTug is the registry's `etl-pipelines`: available, released in DataTug CLI v0.162.0 (datatug-cli #657,
 *     2026-12-04), from the command line and the local server API. The visual designer (`pipeline-designer`) is in development.
 *
 * In prose, text between backticks is code and `[words](address)` is a link. Russian: «конвейер» for a pipeline, «блок» for a pipe, «ИИ»
 * never «AI»; names, commands and file contents stay as they are.
 */
import { ETL_SOURCES, OPENFLANGE, OPENFLANGE_TOOL_VERSION, type EtlLandingCopy, type EtlLocale } from '@datatug/site-kit/etl';

const MANIFEST = `---
spec: openflange.org/pipe/v0.1
id: clean-email
version: 0.1.0
title: Clean email
description: Trims and lower-cases e-mail addresses.
scope: record
cardinality: one-to-one
deterministic: true
inputs:
  email:
    description: E-mail addresses, one JSON string per line.
    schema:
      format: json-schema
      definition: {type: string}
outputs:
  email:
    description: The same addresses, trimmed and in lower case.
    schema:
      format: json-schema
      definition: {type: string}
implementation:
  type: expression
  language: starlark
  expression: email.strip().lower()
---

Implements the [OpenFlange](https://openflange.org/) specification.`;

const TEST = `spec: openflange.org/test/v0.1
pipe: ..
tests:
  - name: trims and lower-cases
    inputs:
      email: {values: [" Ada@Example.COM "]}
    expect:
      outputs:
        email: {values: ["ada@example.com"]}`;

const PIPELINE = `spec: openflange.org/pipeline/v0.1
nodes:
  clean:
    pipe: ../pipes/clean-email
    inputs:
      email:
        from: inputs.email
outputs:
  email:
    from: clean.outputs.email`;

const CHECKS = `$ openflange validate ./etl/customer-emails/pipeline.yaml
valid: ./etl/customer-emails/pipeline.yaml (1 node, 2 edges)

$ openflange test ./etl
etl/pipes/clean-email/tests/clean-email.test.yaml
  ok    trims and lower-cases
ok 1 test passed in 1 file (4ms)

$ printf '" Ada@Example.COM "\\n' | \\
    openflange run ./etl/customer-emails/pipeline.yaml
"ada@example.com"
completed in 161µs — email: 1 record`;

/** The example as files and a terminal transcript, for tests/unit/etl-example.test.mjs, which runs it against the tool and compares. */
export const ETL_EXAMPLE = {
  files: {
    'etl/pipes/clean-email/OPENFLANGE.md': MANIFEST,
    'etl/pipes/clean-email/tests/clean-email.test.yaml': TEST,
    'etl/customer-emails/pipeline.yaml': PIPELINE,
  },
  transcript: CHECKS,
} as const;

const INSTALL = `go install github.com/openflange/openflange-go/cmd/openflange@${OPENFLANGE_TOOL_VERSION}`;

const BUILD = `git clone --branch ${OPENFLANGE_TOOL_VERSION} ${OPENFLANGE.goRepo}
cd openflange-go
go build -o openflange ./cmd/openflange`;

const en: EtlLandingCopy = {
  meta: {
    title: 'Build ETL with your AI agent',
    description: 'Let your AI agent write ETL pipes on OpenFlange, an open standard, and check its work with free tools you run locally. An example: prompt, files, commands.',
  },
  eyebrow: 'ETL with an AI agent',
  title: 'Build your ETL with your AI agent,',
  accent: 'on an open standard, with free tools.',
  lede: 'An agent can write a data pipeline. The hard part is knowing whether to trust it. OpenFlange keeps each step small enough to read, publishes its rules in a form agents can read too, and ships a command that validates and tests what the agent wrote, on your machine.',
  status: {
    title: 'Where it stands',
    rows: [
      { feature: 'skills-plugin', text: 'The DataTug plugin teaches Claude Code, Codex and other agents to explore data and run queries. It has no pipeline skill yet.' },
      { feature: 'etl-pipelines', text: 'Running these pipelines with the DataTug CLI, with your databases as sources.' },
      { feature: 'pipeline-designer', text: 'A visual designer for the pipelines your agent wrote.' },
    ],
    note: `OpenFlange’s tool, \`openflange\`, is an experimental pre-release, [v0.0.2](${OPENFLANGE.goRelease}), that implements draft v0.1 specifications: formats and commands may still change. Its source is [public](${OPENFLANGE.goRepo}). The example on this page runs with that tool. To run pipelines with your databases as sources, use the DataTug CLI, [v0.162.0](${ETL_SOURCES.cliRelease}) or later.`,
  },
  actions: [
    { label: 'See the example', href: '#etl-example' },
    { label: 'Read the specification for agents', href: OPENFLANGE.llms, external: true },
  ],
  sections: [
    {
      kind: 'cards', id: 'etl-why', title: 'Why an agent can do this well',
      lede: 'None of it depends on a particular model or a particular agent.',
      cards: [
        { title: 'The contract is one small file', text: 'Every pipe has an `OPENFLANGE.md`: its inputs, outputs, parameters and permissions in a few dozen lines of YAML, then plain notes. An agent can write it, and you can read it in a minute.' },
        { title: 'The rules are written for agents too', text: `The specification is published as plain text: [openflange.org/llms.txt](${OPENFLANGE.llms}) indexes it, and each page has a Markdown version. Your agent reads the rules instead of guessing them.` },
        { title: 'A command checks the work', text: '`openflange validate` reports every problem in one pass, with the file, the line and a suggestion. `openflange test` runs the tests that sit next to the pipe. The agent fixes what they find until both pass.' },
        { title: 'Free, and it runs on your machine', text: `The tool is open source under Apache-2.0: [openflange/openflange-go](${OPENFLANGE.goRepo}). No account, no service, no data leaving your laptop.` },
      ],
    },
    {
      kind: 'steps', id: 'etl-example', title: 'A scoped example: prompt, files, checks',
      lede: 'One step of a real job: customer emails arrive with stray spaces and mixed case. Ask for one pipe, one test and one pipeline, and ask the agent to prove them.',
      steps: [
        {
          label: 'Step 1', title: 'The prompt',
          text: 'Small, with the rules attached and the checks named.',
          codeLabel: 'prompt',
          code: `Read ${OPENFLANGE.llms} first.\n\nIn ./etl, write an OpenFlange pipe "clean-email" that trims and lower-cases an e-mail address, with a test next to it. Then write a pipeline "customer-emails" that runs it on its "email" input.\n\nRun "openflange validate" and "openflange test" and fix what they report until both pass. Show me their output.`,
        },
        {
          label: 'Step 2', title: 'The files the agent writes',
          text: 'Three files. The first is the contract: read it before anything else.',
          codeLabel: 'etl/pipes/clean-email/OPENFLANGE.md',
          code: MANIFEST,
        },
        { label: 'Step 2, continued', title: 'The test beside the pipe', codeLabel: 'etl/pipes/clean-email/tests/clean-email.test.yaml', code: TEST },
        { label: 'Step 2, continued', title: 'The pipeline that uses it', codeLabel: 'etl/customer-emails/pipeline.yaml', code: PIPELINE },
        {
          label: 'Step 3', title: 'The commands that verify them',
          text: 'Run them yourself. Do not take the agent’s word for it.',
          codeLabel: 'terminal',
          code: CHECKS,
        },
      ],
      note: 'The files and the commands above were run as printed against `openflange 0.0.2`, installed with `go install`, on 4 December 2026, and a test of this site runs them again on every change; only the timings differ from run to run. They show what one agent run can look like; your agent’s files will differ, and the checks stay the same.',
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'From one pipe to the whole job',
      lede: 'The same way of working scales to a real pipeline: customers from PostgreSQL, orders from a CSV export, one result.',
      caption: 'The whole job as a pipeline. A drawing, not a run: your agent can write and test the transform steps with the openflange tool, and the DataTug CLI adds the database source and the dataset.',
      steps: [
        { phase: 'extract', title: 'Your databases as sources', text: 'Reading a file is a standard pipe. Reading a database through DataTug’s connections and access policies is a DataTug step, `builtin:datatug/query`, in the DataTug CLI since v0.162.0.' },
        { phase: 'transform', title: 'Pipes in any language', text: 'This is where an agent earns its keep: small steps in SQL, R, Python or Starlark, each with a contract and a test.' },
        { phase: 'load', title: 'Materialise as a dataset', text: 'DataTug keeps the result as a named dataset in DuckDB, with a record of where it came from: the `builtin:datatug/dataset` step, also in the DataTug CLI since v0.162.0.' },
      ],
    },
    {
      kind: 'steps', id: 'etl-tools', title: 'Get the tool',
      lede: 'An experimental pre-release, v0.0.2. With Go installed, one command installs it (into Go’s bin directory, which should be on your PATH), or you can build it from source.',
      steps: [
        { label: 'Install', title: 'The openflange command', codeLabel: 'terminal', code: INSTALL },
        { label: 'Or build from source', title: 'The same version, from its tag', codeLabel: 'terminal', code: BUILD },
      ],
    },
    {
      kind: 'cards', id: 'etl-datatug', title: 'Where DataTug comes in',
      cards: [
        { title: 'The agent plugin, as it is today', text: `The \`datatug\` plugin installs from the [DataTug marketplace](${ETL_SOURCES.aiMarketplace}) into Claude Code and Codex. Its skills cover connecting, exploring and querying with the DataTug CLI. See [the skills](/skills/). None of them builds pipelines yet.`, feature: 'skills-plugin' },
        { title: 'Your databases as sources', text: `The DataTug CLI runs OpenFlange pipelines with a saved query, TugQL or SQL as a source, under the same access policies as any other query: released in [v0.162.0](${ETL_SOURCES.cliRelease}). A visual designer for them is in development.`, feature: 'etl-pipelines' },
        { title: 'Access the agent does not hold', text: 'A source step reads through DataTug’s policy path, so the agent that wrote the pipeline does not need a database password to have it run.', feature: 'etl-pipelines' },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'What to keep in mind',
      items: [
        { title: 'Experimental means experimental', text: 'The tool is an experimental pre-release, v0.0.2, of draft v0.1 specifications. Formats and commands can still change between versions: pin the version you install.' },
        { title: 'Permissions are consent, not a sandbox', text: 'A pipe that runs a program asks for a grant, such as `--grant subprocess`. Granting it does not confine the program. Read what the agent wrote before you grant anything.' },
        { title: 'Not a scheduler, not a warehouse', text: 'Nothing here runs on a timer or stores your data for reporting. A pipeline runs when you start it.' },
      ],
    },
  ],
  closing: {
    title: 'Give your agent the rules, then check its work',
    text: 'Start with one pipe and one test. The rest of the pipeline is the same move, repeated.',
    actions: [
      { label: 'Open the specification for agents', href: OPENFLANGE.llms, external: true },
      { label: 'The tool on GitHub', href: OPENFLANGE.goRepo, external: true },
    ],
  },
};

const ru: EtlLandingCopy = {
  meta: {
    title: 'ETL вместе с вашим ИИ-агентом',
    description: 'Пусть ИИ-агент пишет блоки ETL по открытому стандарту OpenFlange, а бесплатные инструменты проверяют его работу на вашем компьютере. Запрос, файлы, команды.',
  },
  eyebrow: 'ETL с ИИ-агентом',
  title: 'Соберите ETL вместе с ИИ-агентом:',
  accent: 'открытый стандарт и бесплатные инструменты.',
  lede: 'Агент может написать конвейер данных. Трудность в другом: как понять, можно ли ему доверять. OpenFlange делает каждый шаг настолько небольшим, что его можно прочитать, публикует правила в виде, понятном и агентам, и даёт команду, которая проверяет и тестирует написанное агентом — на вашем компьютере.',
  status: {
    title: 'Где мы сейчас',
    rows: [
      { feature: 'skills-plugin', text: 'Плагин DataTug учит Claude Code, Codex и других агентов исследовать данные и выполнять запросы. Навыка для конвейеров в нём пока нет.' },
      { feature: 'etl-pipelines', text: 'Запуск таких конвейеров в CLI DataTug, где источники — ваши базы данных.' },
      { feature: 'pipeline-designer', text: 'Визуальный конструктор для конвейеров, написанных агентом.' },
    ],
    note: `Инструмент OpenFlange, \`openflange\`, — экспериментальный предварительный выпуск [v0.0.2](${OPENFLANGE.goRelease}), реализующий черновые спецификации v0.1: форматы и команды ещё могут измениться. Его [исходный код](${OPENFLANGE.goRepo}) открыт. Пример на этой странице запускается этим инструментом. Чтобы запускать конвейеры на ваших базах данных, используйте CLI DataTug [v0.162.0](${ETL_SOURCES.cliRelease}) или новее.`,
  },
  actions: [
    { label: 'Посмотреть пример', href: '#etl-example' },
    { label: 'Спецификация для агентов', href: OPENFLANGE.llms, external: true },
  ],
  sections: [
    {
      kind: 'cards', id: 'etl-why', title: 'Почему агент справляется с этим хорошо',
      lede: 'Ничто из этого не зависит от конкретной модели или конкретного агента.',
      cards: [
        { title: 'Описание — один небольшой файл', text: 'У каждого блока есть `OPENFLANGE.md`: входы, выходы, параметры и разрешения в нескольких десятках строк, а ниже — обычные заметки. Агент может его написать, а вы — прочитать за минуту.' },
        { title: 'Правила написаны и для агентов', text: `Спецификация опубликована обычным текстом: [openflange.org/llms.txt](${OPENFLANGE.llms}) служит оглавлением, и у каждой страницы есть текстовая версия. Агент читает правила, а не угадывает их.` },
        { title: 'Работу проверяет команда', text: '`openflange validate` за один проход сообщает обо всех ошибках: файл, строка и подсказка. `openflange test` запускает тесты, лежащие рядом с блоком. Агент исправляет найденное, пока не пройдут обе.' },
        { title: 'Бесплатно и на вашем компьютере', text: `Инструмент распространяется с открытым исходным кодом по лицензии Apache-2.0: [openflange/openflange-go](${OPENFLANGE.goRepo}). Без учётной записи, без сервиса, данные не покидают ваш компьютер.` },
      ],
    },
    {
      kind: 'steps', id: 'etl-example', title: 'Небольшой пример: запрос, файлы, проверки',
      lede: 'Один шаг настоящей задачи: адреса почты клиентов приходят с лишними пробелами и в разном регистре. Попросите один блок, один тест и один конвейер — и попросите агента доказать, что они работают.',
      steps: [
        {
          label: 'Шаг 1', title: 'Запрос агенту',
          text: 'Короткий, с правилами и с названными проверками.',
          codeLabel: 'запрос',
          code: `Сначала прочитай ${OPENFLANGE.llms}.\n\nВ папке ./etl напиши блок OpenFlange "clean-email", который убирает пробелы по краям адреса почты и переводит его в нижний регистр, и тест рядом с ним. Затем напиши конвейер "customer-emails", который применяет этот блок ко входу "email".\n\nЗапусти "openflange validate" и "openflange test" и исправляй найденное, пока обе команды не пройдут. Покажи мне их вывод.`,
        },
        {
          label: 'Шаг 2', title: 'Файлы, которые пишет агент',
          text: 'Три файла. Первый — описание блока: прочитайте его раньше остального.',
          codeLabel: 'etl/pipes/clean-email/OPENFLANGE.md',
          code: MANIFEST,
        },
        { label: 'Шаг 2, продолжение', title: 'Тест рядом с блоком', codeLabel: 'etl/pipes/clean-email/tests/clean-email.test.yaml', code: TEST },
        { label: 'Шаг 2, продолжение', title: 'Конвейер, который использует блок', codeLabel: 'etl/customer-emails/pipeline.yaml', code: PIPELINE },
        {
          label: 'Шаг 3', title: 'Команды, которые это проверяют',
          text: 'Запустите их сами. Не верьте агенту на слово.',
          codeLabel: 'терминал',
          code: CHECKS,
        },
      ],
      note: 'Эти файлы и команды были выполнены в точности как показано на `openflange 0.0.2`, установленном через `go install`, 4 декабря 2026 года, и тест этого сайта повторяет их при каждом изменении; от запуска к запуску меняется только время выполнения. Они показывают, как может выглядеть работа агента; у вашего агента файлы будут другими, а проверки — теми же.',
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'От одного блока — ко всей задаче',
      lede: 'Тот же способ работы годится и для настоящего конвейера: клиенты из PostgreSQL, заказы из выгрузки CSV, один результат.',
      caption: 'Вся задача в виде конвейера. Это рисунок, а не запуск: шаги преобразования агент пишет и тестирует инструментом openflange, а источник из базы данных и набор данных добавляет CLI DataTug.',
      steps: [
        { phase: 'extract', title: 'Ваши базы данных как источники', text: 'Чтение файла — стандартный блок. Чтение базы данных через подключения и политики доступа DataTug — шаг самого DataTug, `builtin:datatug/query`; он есть в CLI DataTug с версии v0.162.0.' },
        { phase: 'transform', title: 'Блоки на любом языке', text: 'Здесь агент полезнее всего: небольшие шаги на SQL, R, Python или Starlark, у каждого — описание и тест.' },
        { phase: 'load', title: 'Результат как набор данных', text: 'DataTug хранит результат как именованный набор данных в DuckDB вместе с записью о его происхождении: это шаг `builtin:datatug/dataset`, тоже в CLI DataTug с версии v0.162.0.' },
      ],
    },
    {
      kind: 'steps', id: 'etl-tools', title: 'Как получить инструмент',
      lede: 'Экспериментальный предварительный выпуск v0.0.2. Если установлен Go, его ставит одна команда (в папку bin Go, которая должна быть в PATH); можно и собрать из исходников.',
      steps: [
        { label: 'Установка', title: 'Команда openflange', codeLabel: 'терминал', code: INSTALL },
        { label: 'Или сборка из исходников', title: 'Та же версия, по её метке', codeLabel: 'терминал', code: BUILD },
      ],
    },
    {
      kind: 'cards', id: 'etl-datatug', title: 'Какова здесь роль DataTug',
      cards: [
        { title: 'Плагин для агентов — каков он сегодня', text: `Плагин \`datatug\` устанавливается из [каталога плагинов DataTug](${ETL_SOURCES.aiMarketplace}) в Claude Code и Codex. Его навыки — подключение, исследование данных и запросы через CLI DataTug. Смотрите [навыки](/ru/skills/). Конвейеры ни один из них пока не собирает.`, feature: 'skills-plugin' },
        { title: 'Ваши базы данных как источники', text: `CLI DataTug запускает конвейеры OpenFlange, где источником служит сохранённый запрос, TugQL или SQL, — с теми же политиками доступа, что и для любого другого запроса: выпущено в [v0.162.0](${ETL_SOURCES.cliRelease}). Визуальный конструктор для них в разработке.`, feature: 'etl-pipelines' },
        { title: 'Доступ, которого у агента нет', text: 'Шаг-источник читает данные через политики DataTug, поэтому агенту, написавшему конвейер, не нужен пароль от базы данных, чтобы конвейер заработал.', feature: 'etl-pipelines' },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'О чём стоит помнить',
      items: [
        { title: 'Экспериментальный — значит экспериментальный', text: 'Инструмент — экспериментальный предварительный выпуск v0.0.2, реализующий черновые спецификации v0.1. Форматы и команды ещё могут меняться от версии к версии: закрепите версию, которую устанавливаете.' },
        { title: 'Разрешения — это согласие, а не песочница', text: 'Блок, запускающий программу, просит разрешение, например `--grant subprocess`. Выданное разрешение программу не ограничивает. Прочитайте написанное агентом, прежде чем что-либо разрешать.' },
        { title: 'Не планировщик и не хранилище', text: 'Здесь ничто не работает по расписанию и не хранит ваши данные для отчётности. Конвейер выполняется, когда вы его запускаете.' },
      ],
    },
  ],
  closing: {
    title: 'Дайте агенту правила — и проверьте его работу',
    text: 'Начните с одного блока и одного теста. Остальной конвейер — тот же приём, повторённый несколько раз.',
    actions: [
      { label: 'Открыть спецификацию для агентов', href: OPENFLANGE.llms, external: true },
      { label: 'Инструмент на GitHub', href: OPENFLANGE.goRepo, external: true },
    ],
  },
};

export const etlPageCopy: Record<EtlLocale, EtlLandingCopy> = { en, ru };
