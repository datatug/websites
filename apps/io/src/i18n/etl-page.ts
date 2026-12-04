/**
 * The words of datatug.io's ETL landing, `/en/etl/` and `/ru/etl/` (founder 2026-12-03). datatug.io is the home of the CLI, the open
 * formats, the installer and the docs, so its angle is the one a person at a terminal cares about: ETL you run with one command and keep in
 * Git. English and Russian only; the body is the kit's (components/EtlLanding.astro), shared with datatug.app's and datatug.ai's ETL pages.
 *
 * What may be claimed, checked on 2026-12-04:
 *   - works today: `datatug query run` and cross-source TugQL joins in the CLI (the registry's `tugql-joins`), `datatug db copy` and
 *     `datatug db export` (the backup and migrate page), and the standalone `openflange` command: openflange-go v0.0.2, an experimental
 *     pre-release of draft v0.1 specifications, installed with `go install` (its `test ./examples/email` passes 26 of 26 on a plain machine;
 *     the whole `./examples` needs R, DuckDB and more, so the page does not show it);
 *   - available (`etl-pipelines`), released in DataTug CLI v0.162.0 (datatug/datatug-cli#657): `datatug pipeline validate|run`,
 *     `datatug pipeline dataset ...` (the canonical singular commands; the plurals are hidden aliases), `datatug pipe validate|test|search`,
 *     the files `pipes/<id>/OPENFLANGE.md` and `pipelines/<id>/pipeline.yaml` in a project, the `builtin:datatug/query` source and the
 *     `builtin:datatug/dataset` sink. PIPELINE and COMMANDS below were run as printed with the v0.162.0 linux/amd64 release binary on
 *     2026-12-04 in a `datatug demo install` project, with a saved TugQL query `customers` (CustomerId, Country of chinook.Customer: no
 *     labelled column) and with the demo's `policies/` folder removed. Then validate --plan printed the plan and `valid`, run completed (59 rows)
 *     and dataset list showed `customers-snapshot` fresh with 59 rows. With the demo's access policy kept, `pipeline run` exits 1 (E_PARAM: a
 *     policy set was found but no principal was named) and completes only with `--as agent --role agent` (8 Canadian rows, but dataset list
 *     then reports 0 rows); a query that reads a labelled column such as Customer.Email is refused (E_PERMISSION, pii). The page states
 *     this precondition next to the commands. `--project .` is needed: v0.162.0 does not find the project in the current folder without it.
 *     DataTug v0.162.0 embeds openflange-go v0.0.1 (its go.mod), not the standalone tool's v0.0.2; the page says so;
 *   - in development (`pipeline-designer`): the visual builder, the draft pull request datatug/datatug-apps#738.
 *
 * In prose, text between backticks is code and `[words](address)` is a link. Russian: «конвейер» for a pipeline, «блок» for a pipe; names,
 * commands and file contents stay as they are.
 */
import { ETL_SOURCES, OPENFLANGE, OPENFLANGE_TOOL_VERSION, type EtlLandingCopy, type EtlLocale } from '@datatug/site-kit/etl';

const TREE = `my-project/
  pipes/
    clean-email/
      OPENFLANGE.md
  pipelines/
    customer-revenue/
      pipeline.yaml
      pipeline.layout.yaml`;

const PIPELINE = `spec: openflange.org/pipeline/v0.1
nodes:
  customers:
    pipe: builtin:datatug/query
    parameters: {query: customers}
  keep:
    pipe: builtin:datatug/dataset
    inputs:
      records:
        from: customers.outputs.records
    parameters: {name: customers-snapshot}`;

const COMMANDS = `datatug pipeline validate customer-revenue --plan --project .
datatug pipeline run customer-revenue --project .
datatug pipeline dataset list --project .`;

/** Run on 2026-12-04 with Go's bin directory on PATH: the last command prints `ok 26 tests passed in 4 files`. */
const BUILD = `go install github.com/openflange/openflange-go/cmd/openflange@${OPENFLANGE_TOOL_VERSION}
git clone --depth 1 --branch ${OPENFLANGE_TOOL_VERSION} ${OPENFLANGE.goRepo}
openflange test ./openflange-go/examples/email`;

const en: EtlLandingCopy = {
  meta: {
    title: 'ETL from the terminal, kept in Git',
    description: 'ETL you run with one command and keep in Git: pipelines as plain OpenFlange files in your DataTug project, with your databases as sources. In the DataTug CLI since v0.162.0.',
  },
  eyebrow: 'ETL with the DataTug CLI',
  title: 'ETL you run from a terminal',
  accent: 'and keep in Git.',
  lede: 'A pipeline should be a folder you can read, diff and review, and one command you can run again. DataTug keeps pipelines as plain files in your project and runs them from the CLI, with your own databases as sources.',
  status: {
    title: 'Where it stands',
    rows: [
      { feature: 'tugql-joins', text: 'Query your databases and join across them from the CLI.' },
      { feature: 'etl-pipelines', text: '`datatug pipeline run`: pipelines in the project, databases as sources, results as datasets in DuckDB.' },
      { feature: 'pipeline-designer', text: 'A visual designer over the same files.' },
    ],
    note: `The pipeline commands are released in the DataTug CLI [v0.162.0](${ETL_SOURCES.cliRelease}) ([datatug-cli #657](${ETL_SOURCES.cliPr})). Pipes that start a program are not sandboxed: \`datatug pipeline run\` starts one only with \`--grant subprocess\`, and \`datatug serve\` only for pipes its operator allows with \`--allow-pipes\`. The visual designer is in development.`,
  },
  actions: [
    { label: 'Install the CLI', href: '/en/install/' },
    { label: 'See the files and the commands', href: '#etl-files' },
  ],
  sections: [
    {
      kind: 'prose', id: 'etl-why', title: 'If you cannot diff it, you cannot trust it',
      paragraphs: [
        'ETL built in a web console lives in somebody’s account. Nobody reviews a change to it, nobody can say what it looked like last month, and it does not run on your laptop.',
        'DataTug already keeps a project as files in a repository: connections, saved queries, boards. Pipelines live the same way, next to the queries they read from, so a change to a pipeline is a pull request like any other.',
      ],
    },
    {
      kind: 'steps', id: 'etl-files', title: 'A pipeline is a folder; a run is a command', feature: 'etl-pipelines',
      lede: 'This is how the DataTug CLI v0.162.0 lays it out. The pipeline and the commands below were run as printed with that release, in a project with a saved query named `customers` that reads no personal-data columns, and with no access policies (no `policies/` folder).',
      steps: [
        { label: 'Files', title: 'Where pipes and pipelines live in a project', text: 'A pipe is a folder with its contract, `OPENFLANGE.md`. A pipeline is a `pipeline.yaml`. Where a visual tool drew each box is kept apart, in `pipeline.layout.yaml`, so moving a box never changes the logic you review.', codeLabel: 'the project folder', code: TREE },
        { label: 'A pipeline', title: 'A saved query in, a dataset out', text: 'The smallest useful pipeline: read the saved query `customers` and keep its rows as a dataset. These are standard OpenFlange files, with no DataTug-specific format around them.', codeLabel: 'pipelines/customer-revenue/pipeline.yaml', code: PIPELINE },
        { label: 'Commands', title: 'Validate, run, look at the result', text: 'Validation reports every problem with its file and line before anything runs. A run streams records between steps and prints what each step did. In v0.162.0 the commands need `--project`; `.` is the current folder. A project with access policies, such as the one `datatug demo install` creates, refuses the run until you name who is running it, for example `--as agent --role agent`; a saved query that reads a column labelled as personal data, such as `Email` in the demo, is refused.', codeLabel: 'terminal (DataTug CLI v0.162.0)', code: COMMANDS },
      ],
      note: 'The commands and their formats are new in v0.162.0 and may still change in later releases. DataTug v0.162.0 runs pipelines with the OpenFlange engine of openflange-go v0.0.1, not the v0.0.2 of the standalone tool below.',
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'The whole job, as files',
      lede: 'Customers from PostgreSQL, orders from a CSV export, revenue per customer in DuckDB. Every box below is a file in your repository.',
      caption: 'The example as a pipeline. A drawing, not output of the CLI: this example was not run for the page; the pipeline and commands above were.',
      steps: [
        { phase: 'extract', title: 'Your databases as sources', text: 'A source step names a saved query of the project. It reads through the same connections and access policies as `datatug query run`; no credential is a parameter of a pipeline.' },
        { phase: 'transform', title: 'Pipes in any language', text: 'A step can be SQL, R, Python or Starlark, or one of the standard pipes. Each one has a contract and can carry its own tests, run with `datatug pipe test`. A step that starts a program is not sandboxed and runs only when you grant it.' },
        { phase: 'load', title: 'Materialise as a dataset', text: 'A dataset is one DuckDB file below `~/.datatug/pipeline-datasets/`, outside every Git repository, with a record of the pipeline and the run that wrote it.' },
      ],
    },
    {
      kind: 'cards', id: 'etl-today', title: 'What the terminal does today',
      lede: 'Released, documented, and useful on its own.',
      cards: [
        { title: 'Query and join across databases', text: 'Run SQL or TugQL against any connected source, and join two of them in one query. See the [CLI page](/en/apps/cli/).', feature: 'tugql-joins' },
        { title: 'Copy and export a database', text: '`datatug db copy` and `datatug db export` move whole tables between databases and into files in Git: [backup and migrate](/en/apps/cli/backup-migrate/). Extract and load, without the transform.' },
        { title: 'OpenFlange on its own', text: `The standalone \`openflange\` command validates, tests and runs pipes and pipelines without DataTug. It is an experimental pre-release, [v0.0.2](${OPENFLANGE.goRelease}), of a tool that implements draft v0.1 specifications, and open source under Apache-2.0: [openflange/openflange-go](${OPENFLANGE.goRepo}). It cannot read your DataTug sources; \`datatug pipeline run\` can.` },
      ],
    },
    {
      kind: 'steps', id: 'etl-openflange', title: 'Try the open part now',
      lede: 'The tool’s latest release, v0.0.2, is an experimental pre-release: formats and commands may still change. With Go installed and its bin directory on your PATH, install it and run the tests of one of its examples:',
      steps: [
        { label: 'Install and test', title: 'The openflange command and an example', text: 'The last command reports `ok 26 tests passed in 4 files` and the time it took. Some other examples need R, Python or DuckDB installed.', codeLabel: 'terminal', code: BUILD },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'What DataTug is not',
      items: [
        { title: 'Not a scheduler', text: 'A pipeline runs when you run the command. For a nightly run, call that command from cron, from CI or from the orchestrator you already use.' },
        { title: 'Not a data warehouse', text: 'A pipeline dataset is a local snapshot in DuckDB that changes only when a run writes it again. It is working storage, not the store you report from.' },
        { title: 'Not a hosted service you must use', text: 'The files are yours and the run is local. Nothing on this page needs an account.' },
      ],
    },
  ],
  closing: {
    title: 'Install the CLI and run a pipeline',
    text: 'Install the CLI, query your databases, and run your first pipeline. The visual designer is in development.',
    actions: [
      { label: 'Install the CLI', href: '/en/install/' },
      { label: 'Release notes: v0.162.0', href: ETL_SOURCES.cliRelease, external: true },
    ],
  },
};

const ru: EtlLandingCopy = {
  meta: {
    title: 'ETL из терминала и в Git',
    description: 'ETL, который запускается одной командой и хранится в Git: конвейеры — обычные файлы OpenFlange в проекте DataTug, источники — ваши базы данных. В CLI DataTug с версии v0.162.0.',
  },
  eyebrow: 'ETL в командной строке DataTug',
  title: 'ETL, который запускают из терминала',
  accent: 'и хранят в Git.',
  lede: 'Конвейер должен быть папкой, которую можно прочитать, сравнить и проверить, и одной командой, которую можно запустить снова. DataTug хранит конвейеры как обычные файлы проекта и запускает их из командной строки на ваших собственных базах данных.',
  status: {
    title: 'Где мы сейчас',
    rows: [
      { feature: 'tugql-joins', text: 'Запросы к вашим базам и соединения между ними из командной строки.' },
      { feature: 'etl-pipelines', text: '`datatug pipeline run`: конвейеры в проекте, базы данных как источники, результаты — наборы данных в DuckDB.' },
      { feature: 'pipeline-designer', text: 'Визуальный конструктор поверх тех же файлов.' },
    ],
    note: `Команды для конвейеров выпущены в CLI DataTug [v0.162.0](${ETL_SOURCES.cliRelease}) ([datatug-cli #657](${ETL_SOURCES.cliPr})). Блоки, которые запускают программу, не изолированы: \`datatug pipeline run\` запускает такой блок только с \`--grant subprocess\`, а \`datatug serve\` — только блоки, которые оператор разрешил через \`--allow-pipes\`. Визуальный конструктор в разработке.`,
  },
  actions: [
    { label: 'Установить CLI', href: '/ru/install/' },
    { label: 'Файлы и команды', href: '#etl-files' },
  ],
  sections: [
    {
      kind: 'prose', id: 'etl-why', title: 'Если изменения нельзя сравнить, им нельзя доверять',
      paragraphs: [
        'ETL, собранный в веб-консоли, живёт в чьей-то учётной записи. Его изменения никто не проверяет, никто не скажет, каким он был месяц назад, и на вашем ноутбуке он не запускается.',
        'DataTug уже хранит проект в виде файлов в репозитории: подключения, сохранённые запросы, панели. Конвейеры хранятся так же: они лежат рядом с запросами, из которых читают, и изменение конвейера — такой же запрос на слияние, как любой другой.',
      ],
    },
    {
      kind: 'steps', id: 'etl-files', title: 'Конвейер — это папка, запуск — это команда', feature: 'etl-pipelines',
      lede: 'Так это устроено в CLI DataTug v0.162.0. Конвейер и команды ниже выполнены в точности как показано на этом выпуске, в проекте с сохранённым запросом `customers`, который не читает столбцы с персональными данными, и без политик доступа (без папки `policies/`).',
      steps: [
        { label: 'Файлы', title: 'Где в проекте лежат блоки и конвейеры', text: 'Блок — папка с описанием, `OPENFLANGE.md`. Конвейер — файл `pipeline.yaml`. Положение прямоугольников в визуальном инструменте хранится отдельно, в `pipeline.layout.yaml`: перемещение блока на схеме не меняет логику, которую вы проверяете.', codeLabel: 'папка проекта', code: TREE },
        { label: 'Конвейер', title: 'На входе сохранённый запрос, на выходе набор данных', text: 'Самый маленький полезный конвейер: прочитать сохранённый запрос `customers` и сохранить его строки как набор данных. Это стандартные файлы OpenFlange, без особого формата DataTug вокруг них.', codeLabel: 'pipelines/customer-revenue/pipeline.yaml', code: PIPELINE },
        { label: 'Команды', title: 'Проверить, запустить, посмотреть результат', text: 'Проверка сообщает обо всех ошибках с файлом и строкой ещё до запуска. При запуске записи идут от шага к шагу, а в конце печатается, что сделал каждый шаг. В v0.162.0 командам нужен `--project`; `.` — текущая папка. В проекте с политиками доступа, например в том, что создаёт `datatug demo install`, запуск отклоняется, пока вы не укажете, кто запускает, например `--as agent --role agent`; сохранённый запрос, который читает столбец с пометкой персональных данных, например `Email` в демо, отклоняется.', codeLabel: 'терминал (CLI DataTug v0.162.0)', code: COMMANDS },
      ],
      note: 'Команды и их форматы появились в v0.162.0 и ещё могут измениться в следующих выпусках. DataTug v0.162.0 запускает конвейеры движком OpenFlange из openflange-go v0.0.1, а не версии v0.0.2 отдельного инструмента ниже.',
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'Вся задача — в виде файлов',
      lede: 'Клиенты из PostgreSQL, заказы из выгрузки CSV, выручка по клиентам в DuckDB. Каждый прямоугольник ниже — файл в вашем репозитории.',
      caption: 'Пример в виде конвейера. Это рисунок, а не вывод CLI: этот пример для страницы не запускался, а конвейер и команды выше — запускались.',
      steps: [
        { phase: 'extract', title: 'Ваши базы данных как источники', text: 'Шаг-источник называет сохранённый запрос проекта. Он читает через те же подключения и политики доступа, что и `datatug query run`; учётные данные не бывают параметром конвейера.' },
        { phase: 'transform', title: 'Блоки на любом языке', text: 'Шаг может быть написан на SQL, R, Python или Starlark или взят из стандартных блоков. У каждого есть описание и могут быть собственные тесты, их запускает `datatug pipe test`. Шаг, который запускает программу, не изолирован и выполняется, только если вы это разрешили.' },
        { phase: 'load', title: 'Результат как набор данных', text: 'Набор данных — один файл DuckDB в папке `~/.datatug/pipeline-datasets/`, вне любого репозитория Git, с записью о конвейере и запуске, которые его создали.' },
      ],
    },
    {
      kind: 'cards', id: 'etl-today', title: 'Что терминал умеет уже сегодня',
      lede: 'Выпущено, описано в документации и полезно само по себе.',
      cards: [
        { title: 'Запросы и соединения между базами', text: 'Выполняйте SQL или TugQL на любом подключённом источнике и соединяйте два источника в одном запросе. Смотрите [страницу CLI](/ru/apps/cli/).', feature: 'tugql-joins' },
        { title: 'Копирование и выгрузка базы', text: '`datatug db copy` и `datatug db export` переносят целые таблицы между базами и в файлы в Git: [резервные копии и перенос](/ru/apps/cli/backup-migrate/). Извлечение и загрузка, без преобразования.' },
        { title: 'OpenFlange сам по себе', text: `Отдельная команда \`openflange\` проверяет, тестирует и запускает блоки и конвейеры без DataTug. Это экспериментальный предварительный выпуск [v0.0.2](${OPENFLANGE.goRelease}) инструмента, реализующего черновые спецификации v0.1, с открытым исходным кодом по лицензии Apache-2.0: [openflange/openflange-go](${OPENFLANGE.goRepo}). Читать источники DataTug она не умеет, а \`datatug pipeline run\` умеет.` },
      ],
    },
    {
      kind: 'steps', id: 'etl-openflange', title: 'Открытую часть можно попробовать сейчас',
      lede: 'Последний выпуск инструмента, v0.0.2, — экспериментальный предварительный выпуск: форматы и команды ещё могут измениться. Если установлен Go и его папка bin есть в PATH, установите инструмент и запустите тесты одного из примеров:',
      steps: [
        { label: 'Установка и тесты', title: 'Команда openflange и пример', text: 'Последняя команда сообщает `ok 26 tests passed in 4 files` и затраченное время. Некоторым другим примерам нужны R, Python или DuckDB.', codeLabel: 'терминал', code: BUILD },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'Чем DataTug не является',
      items: [
        { title: 'Не планировщик', text: 'Конвейер выполняется, когда вы запускаете команду. Для ночного запуска вызывайте её из cron, из системы сборки или из оркестратора, который у вас уже есть.' },
        { title: 'Не хранилище данных', text: 'Набор данных конвейера — локальный снимок в DuckDB, который меняется, только когда запуск записывает его заново. Это рабочее место, а не хранилище для отчётности.' },
        { title: 'Не сервис, которым обязательно пользоваться', text: 'Файлы ваши, запуск локальный. Ни для чего на этой странице не нужна учётная запись.' },
      ],
    },
  ],
  closing: {
    title: 'Установите CLI и запустите конвейер',
    text: 'Установите CLI, выполняйте запросы к своим базам и запустите первый конвейер. Визуальный конструктор в разработке.',
    actions: [
      { label: 'Установить CLI', href: '/ru/install/' },
      { label: 'Описание выпуска v0.162.0', href: ETL_SOURCES.cliRelease, external: true },
    ],
  },
};

export const etlPageCopy: Record<EtlLocale, EtlLandingCopy> = { en, ru };
