/**
 * The words of datatug.app's ETL landing, `/en/etl/` and `/ru/etl/` (founder 2026-12-03): "Visual builder and out-of-the-box runner of
 * ETL". Its own dictionary, like the demo page's (demo-page.ts): the page exists in English and Russian only, and the other twelve home-page
 * dictionaries would otherwise carry copy for a page they never show. The body is the kit's (components/EtlLanding.astro), shared with
 * datatug.ai and datatug.io, whose pages tell the same story from their own side.
 *
 * What may be claimed, checked on 2026-12-03 (the receipts are in the kit's registry, features.ts):
 *   - works today: querying several databases, joins across them, TugQL (`tugql-joins`), the query workspace (`query-workspace`);
 *   - in development (`etl-pipelines`): running pipelines, `builtin:datatug/query` sources, pipeline datasets in DuckDB. The runner is the draft
 *     pull request datatug/datatug-cli#657; the project storage it builds on (datatug/datatug-core#469) is merged and released in the
 *     datatug-core library v0.145.0, which a user does not run on its own. No released CLI or app runs pipelines;
 *   - in development (`pipeline-designer`): the visual builder, the draft pull request datatug/datatug-apps#738; nothing is released.
 * So the headline names what DataTug is being built to be, and the first screen says where it stands. The diagram is a design sketch and
 * says so. There is no picture of the designer on the page: it is unreleased work, and a screenshot of it would read as a product.
 *
 * In prose, text between backticks is code and `[words](address)` is a link. Links to this site's own pages are root-relative; every other
 * address is a full one (see links.ts). Russian: «конвейер» for a pipeline, «блок» for a pipe, «ИИ» never «AI»; names and code stay as they are.
 */
import { ETL_SOURCES, OPENFLANGE, type EtlLandingCopy, type EtlLocale } from '@datatug/site-kit/etl';

const DEMO = 'https://datatug.app/demo/start';

const en: EtlLandingCopy = {
  meta: {
    title: 'Visual ETL builder and pipeline runner',
    description: 'Build ETL pipelines visually and run them with your databases as sources. Built from OpenFlange pipes. The runner and the designer are in development.',
  },
  eyebrow: 'ETL with DataTug',
  title: 'A visual builder and out-of-the-box runner',
  accent: 'for ETL.',
  lede: 'Customers live in Postgres. Orders arrive as a CSV export. You need clean emails, one join, revenue per customer, and the result somewhere you can query it. DataTug is being built to do that without glue code: draw the pipeline, then run it with your own databases as sources.',
  status: {
    title: 'Where it stands',
    rows: [
      { feature: 'tugql-joins', text: 'Query several databases at once and join across them with TugQL.' },
      { feature: 'etl-pipelines', text: 'Run pipelines with your databases as sources and keep the result as a dataset in DuckDB.' },
      { feature: 'pipeline-designer', text: 'Draw the pipeline instead of writing it.' },
    ],
    note: `Nothing on this page about running pipelines is released yet. The runner is a draft pull request you can read, [datatug-cli #657](${ETL_SOURCES.cliPr}), and so is the visual designer, [datatug-apps #738](${ETL_SOURCES.designerPr}). The storage of pipes and pipelines in a project, which the runner builds on, is merged ([datatug-core #469](${ETL_SOURCES.corePr})) and released in the datatug-core library [v0.145.0](${ETL_SOURCES.coreRelease}): a library, with nothing you can run on its own.`,
  },
  actions: [
    { label: 'Try what works today: the live demo', href: DEMO },
    { label: 'See the pipeline, step by step', href: '#etl-flow' },
  ],
  sections: [
    {
      kind: 'prose', id: 'etl-problem', title: 'The job is small. The glue around it is not.',
      paragraphs: [
        'Most ETL is not a platform problem. It is one script: two connection strings, a file path, a loop that fixes emails, a join written by hand, and an insert at the end. It works until a column is renamed, the person who wrote it moves on, or someone asks where a number came from.',
        'The steps are easy to say out loud: take customers from Postgres and orders from a CSV export, clean the emails, join, total the revenue per customer, and land the result in DuckDB. A tool should let you build exactly that, see every step, and run it again tomorrow.',
      ],
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'Extract, transform, load: one picture',
      lede: 'The same example as a pipeline. Each box is a step you can open; each arrow is a stream of records.',
      caption: 'How the example reads as a pipeline. This is a drawing of the design, not a screenshot: the runner and the visual designer are both in development.',
      steps: [
        { phase: 'extract', title: 'Your databases as sources', text: 'A saved query, a TugQL query or SQL becomes a source step. It reads through the same connections and access policies as a query you run by hand. Files such as a CSV export come in through standard OpenFlange pipes.' },
        { phase: 'transform', title: 'Pipes in any language', text: 'A pipe is a small step with declared inputs and outputs. Write it in SQL, R, Python or Starlark, or take a ready-made one. Cleaning emails is a few lines of Starlark; the join and the totals are SQL.' },
        { phase: 'load', title: 'Materialise as a dataset', text: 'The result is kept as a named dataset in a local DuckDB file, with a record of the pipeline, the run and the sources it came from. Query it with SQL, or join it with another dataset.' },
      ],
    },
    {
      kind: 'cards', id: 'etl-openflange', title: 'Built from OpenFlange pipes',
      lede: `A DataTug pipeline is not a private format. It is built from [OpenFlange](${OPENFLANGE.org}) pipes, an open standard for small, typed steps and the pipelines that connect them.`,
      cards: [
        { title: 'Plain files in your project', text: 'A pipe is a folder with one readable contract, `OPENFLANGE.md`. A pipeline is a `pipeline.yaml`. They live in your DataTug project, next to your saved queries, and go through code review like everything else.', feature: 'etl-pipelines' },
        { title: 'Blocks you do not have to write', text: `The standard comes with a library of common steps: read a file, decode CSV, filter, rename, cast, merge. [OpenFlange.com](${OPENFLANGE.com}) is the directory for finding more, and [OpenFlange.dev](${OPENFLANGE.dev}) is where you write and test your own.` },
        { title: 'What DataTug adds', text: 'Your databases. The step that turns a DataTug query into a source, `builtin:datatug/query`, exists only inside DataTug, because it uses DataTug’s connections and access policies. Everything downstream of it is portable.', feature: 'etl-pipelines' },
        { title: 'Pipes inside a query', text: `A separate proposal lets a TugQL query call a pipe as a function: [TugQL pipes](${ETL_SOURCES.tugqlPipes}). It is a proposed extension, in development, and not part of the published TugQL specification.` },
      ],
    },
    {
      kind: 'cards', id: 'etl-today', title: 'What you can use today',
      lede: 'The extract half of the story already works, without pipelines.',
      cards: [
        { title: 'Query several databases at once', text: 'Connect PostgreSQL, MySQL, SQLite, BigQuery and more, and [work across your sources](/en/features/work-across-sources/) in one project. The full list is on the [supported databases](/en/supported-databases/) page.', feature: 'query-workspace' },
        { title: 'Join across databases', text: 'One TugQL query can read from two databases and join the rows: [cross-source joins](/en/features/cross-source-joins/).', feature: 'tugql-joins' },
        { title: 'Saved queries in Git', text: `Queries are files in a repository, reviewed and versioned with your code. Open the [live demo](${DEMO}) to see a real project, no account needed.` },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'What DataTug is not',
      lede: 'Saying no here keeps the rest of the page honest.',
      items: [
        { title: 'Not a scheduler', text: 'DataTug runs a pipeline when you ask it to. It has no cron, no retries policy and no backfills. If a pipeline must run every night, start it from the scheduler you already have.' },
        { title: 'Not a data warehouse', text: 'A pipeline dataset is a local DuckDB file for working results. It is not a governed, shared store, and it does not replace the warehouse you report from.' },
        { title: 'Not a connector catalogue', text: 'Sources are the databases and files DataTug already reads. There is no marketplace of hundreds of SaaS connectors, and no streaming or change-data-capture.' },
      ],
    },
  ],
  closing: {
    title: 'Start with the part that works',
    text: 'Explore a real project with live sample databases, then follow the pipeline work as it lands.',
    actions: [
      { label: 'Open the live demo', href: DEMO },
      { label: 'Follow the work on GitHub', href: ETL_SOURCES.cliPr, external: true },
    ],
  },
};

const ru: EtlLandingCopy = {
  meta: {
    title: 'Визуальный конструктор ETL и запуск конвейеров',
    description: 'Собирайте ETL-конвейеры визуально и запускайте их на своих базах данных. Они состоят из блоков OpenFlange. Запуск и конструктор в разработке.',
  },
  eyebrow: 'ETL в DataTug',
  title: 'Визуальный конструктор и готовый запуск',
  accent: 'для ETL.',
  lede: 'Клиенты лежат в PostgreSQL. Заказы приходят выгрузкой CSV. Нужно привести в порядок адреса почты, соединить таблицы, посчитать выручку по каждому клиенту и положить результат туда, где к нему можно обратиться запросом. DataTug создаётся, чтобы делать это без связующего кода: нарисуйте конвейер и запустите его на своих базах данных.',
  status: {
    title: 'Где мы сейчас',
    rows: [
      { feature: 'tugql-joins', text: 'Запросы сразу к нескольким базам и соединения между ними на TugQL.' },
      { feature: 'etl-pipelines', text: 'Запуск конвейеров с вашими базами в роли источников; результат хранится как набор данных в DuckDB.' },
      { feature: 'pipeline-designer', text: 'Рисовать конвейер, а не писать его.' },
    ],
    note: `Ничего из сказанного здесь о запуске конвейеров пока не выпущено. Запуск — черновой запрос на слияние, его можно прочитать: [datatug-cli #657](${ETL_SOURCES.cliPr}); визуальный конструктор — тоже черновик: [datatug-apps #738](${ETL_SOURCES.designerPr}). Хранение блоков и конвейеров в проекте, на котором строится запуск, уже влито ([datatug-core #469](${ETL_SOURCES.corePr})) и выпущено в библиотеке datatug-core [v0.145.0](${ETL_SOURCES.coreRelease}): это библиотека, и запустить в ней самой нечего.`,
  },
  actions: [
    { label: 'Попробовать то, что работает: живое демо', href: DEMO },
    { label: 'Конвейер по шагам', href: '#etl-flow' },
  ],
  sections: [
    {
      kind: 'prose', id: 'etl-problem', title: 'Задача маленькая. Обвязка вокруг неё — нет.',
      paragraphs: [
        'Обычно ETL — это не задача для платформы. Это один скрипт: две строки подключения, путь к файлу, цикл, который чинит адреса почты, соединение, написанное вручную, и вставка в конце. Он работает, пока не переименуют столбец, пока не уйдёт его автор или пока кто-нибудь не спросит, откуда взялось число.',
        'Вслух шаги звучат просто: взять клиентов из PostgreSQL и заказы из выгрузки CSV, привести в порядок адреса, соединить, посчитать выручку по клиентам и сохранить результат в DuckDB. Инструмент должен позволять собрать ровно это, видеть каждый шаг и запустить всё снова завтра.',
      ],
    },
    {
      kind: 'flow', id: 'etl-flow', title: 'Извлечение, преобразование, загрузка — на одной схеме',
      lede: 'Тот же пример в виде конвейера. Каждый прямоугольник — шаг, который можно открыть; каждая стрелка — поток записей.',
      caption: 'Так пример выглядит в виде конвейера. Это рисунок замысла, а не снимок экрана: запуск конвейеров и визуальный конструктор в разработке.',
      steps: [
        { phase: 'extract', title: 'Ваши базы данных как источники', text: 'Сохранённый запрос, запрос на TugQL или SQL становится шагом-источником. Он читает данные через те же подключения и политики доступа, что и запрос, запущенный вручную. Файлы, например выгрузка CSV, подключаются стандартными блоками OpenFlange.' },
        { phase: 'transform', title: 'Блоки на любом языке', text: 'Блок — небольшой шаг с объявленными входами и выходами. Напишите его на SQL, R, Python или Starlark или возьмите готовый. Очистка адресов — несколько строк на Starlark; соединение и итоги — SQL.' },
        { phase: 'load', title: 'Результат как набор данных', text: 'Результат хранится как именованный набор данных в локальном файле DuckDB, вместе с записью о конвейере, запуске и источниках. К нему можно обращаться на SQL и соединять его с другими наборами.' },
      ],
    },
    {
      kind: 'cards', id: 'etl-openflange', title: 'Конвейеры из блоков OpenFlange',
      lede: `Конвейер DataTug — не закрытый формат. Он собирается из блоков [OpenFlange](${OPENFLANGE.org}): это открытый стандарт небольших типизированных шагов и конвейеров, которые их соединяют.`,
      cards: [
        { title: 'Обычные файлы в проекте', text: 'Блок — это папка с одним читаемым описанием, `OPENFLANGE.md`. Конвейер — файл `pipeline.yaml`. Они лежат в проекте DataTug рядом с сохранёнными запросами и проходят проверку кода, как всё остальное.', feature: 'etl-pipelines' },
        { title: 'Блоки, которые не нужно писать', text: `В стандарт входит библиотека частых шагов: прочитать файл, разобрать CSV, отфильтровать, переименовать, привести типы, объединить. [OpenFlange.com](${OPENFLANGE.com}) — каталог, где ищут остальные, а на [OpenFlange.dev](${OPENFLANGE.dev}) пишут и тестируют свои.` },
        { title: 'Что добавляет DataTug', text: 'Ваши базы данных. Шаг, который превращает запрос DataTug в источник, `builtin:datatug/query`, существует только внутри DataTug: он пользуется его подключениями и политиками доступа. Всё, что идёт после него, переносимо.', feature: 'etl-pipelines' },
        { title: 'Блоки внутри запроса', text: `Отдельное предложение позволяет запросу на TugQL вызывать блок как функцию: [блоки в TugQL](${ETL_SOURCES.tugqlPipes}). Это предлагаемое расширение, оно в разработке и не входит в опубликованную спецификацию TugQL.` },
      ],
    },
    {
      kind: 'cards', id: 'etl-today', title: 'Чем можно пользоваться уже сегодня',
      lede: 'Половина истории, извлечение, работает и без конвейеров.',
      cards: [
        { title: 'Запросы сразу к нескольким базам', text: 'Подключите PostgreSQL, MySQL, SQLite, BigQuery и другие и [работайте со всеми источниками](/en/features/work-across-sources/) в одном проекте. Полный список — на странице [поддерживаемых баз данных](/en/supported-databases/). Обе страницы на английском.', feature: 'query-workspace' },
        { title: 'Соединения между базами', text: 'Один запрос на TugQL читает из двух баз и соединяет строки: [соединения между источниками](/en/features/cross-source-joins/) (страница на английском).', feature: 'tugql-joins' },
        { title: 'Сохранённые запросы в Git', text: `Запросы — это файлы в репозитории: их проверяют и версионируют вместе с кодом. Откройте [живое демо](${DEMO}), чтобы увидеть настоящий проект; учётная запись не нужна.` },
      ],
    },
    {
      kind: 'not', id: 'etl-not', title: 'Чем DataTug не является',
      lede: 'Честное «нет» здесь делает правдивым всё остальное.',
      items: [
        { title: 'Не планировщик', text: 'DataTug запускает конвейер, когда вы об этом просите. В нём нет расписаний, политик повторов и дозагрузки за прошлые периоды. Если конвейер должен работать каждую ночь, запускайте его из планировщика, который у вас уже есть.' },
        { title: 'Не хранилище данных', text: 'Набор данных конвейера — локальный файл DuckDB для рабочих результатов. Это не общее управляемое хранилище, и оно не заменяет то, из которого вы строите отчётность.' },
        { title: 'Не каталог коннекторов', text: 'Источники — это базы и файлы, которые DataTug уже умеет читать. Здесь нет витрины из сотен коннекторов к облачным сервисам, потоковой обработки и захвата изменений.' },
      ],
    },
  ],
  closing: {
    title: 'Начните с того, что уже работает',
    text: 'Изучите настоящий проект с живыми учебными базами, а потом следите, как появляются конвейеры.',
    actions: [
      { label: 'Открыть живое демо', href: DEMO },
      { label: 'Следить за работой на GitHub', href: ETL_SOURCES.cliPr, external: true },
    ],
  },
};

export const etlPageCopy: Record<EtlLocale, EtlLandingCopy> = { en, ru };
