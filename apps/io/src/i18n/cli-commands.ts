import type { Locale } from './locale';

/**
 * Copy for the "Powerful commands" section of the CLI page and for the two command pages
 * (/apps/cli/compare/, /apps/cli/backup-migrate/). The commands and their real output are in
 * `@datatug/site-kit/cli-examples`; this file only has words. Every claim here was run with datatug 0.78.0
 * on public sample data (see that file's header); statements the author did not run are worded as
 * "the help lists ..." or left out.
 */

export interface StepCopy { label: string; text?: string; outputLabel?: string }
export interface CommandPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lede: string;
  problemTitle: string;
  problem: string[];
  exampleTitle: string;
  exampleIntro: string;
  steps: Record<string, StepCopy>;
  agentsTitle: string;
  agentsText: string;
  agentSteps: Record<string, StepCopy>;
  agentNotes: string[];
  limitsTitle: string;
  limitsIntro: string;
  limits: string[];
  startTitle: string;
  startText: string;
  docsLabel: string;
  back: string;
  skillsNote: string;
  skillsLink: string;
  checked: string;
  pathNote: string;
  helpHint: string;
}

export interface PowerfulCopy {
  eyebrow: string;
  title: string;
  lede: string;
  more: string;
  cards: {
    compare: { title: string; text: string };
    copy: { title: string; text: string };
    queryRun: { title: string; text: string };
    scanShow: { title: string; text: string };
    skills: { title: string; text: string; link: string };
  };
  queryRunLabel: string;
  checked: string;
}

export const powerfulCopy: Record<Locale, PowerfulCopy> = {
  en: {
    eyebrow: 'Powerful commands',
    title: 'Five commands worth knowing',
    lede: 'These are in the binary today. Each one below was run on public sample data, and the output shown is what the command printed.',
    more: 'Read the page',
    cards: {
      compare: { title: 'datatug compare', text: 'Compare two copies of a database: schema changes first, then every row, table by table. Prints counts and the exact fields that differ, or the same as JSON.' },
      copy: { title: 'datatug db copy / db export', text: 'Copy tables between databases, or export a database to plain files you can commit to Git. Today they back up, restore and move tables without date columns, and the page lists what else to know first.' },
      queryRun: { title: 'datatug query run', text: 'Run a query against a database URL and get the rows as JSON, JSONL, CSV or YAML on stdout. Access policies apply unless you turn them off.' },
      scanShow: { title: 'datatug scan and show', text: 'Scan a database into a DataTug project, then print its schemas, tables and columns as stable text or JSON that an agent can read.' },
      skills: { title: 'Agent skills', text: 'The DataTug plugin gives an AI coding agent skills for the CLI. Six work today (install, init, projects, scan, validate, serve); datasets, queries and the query builder are in the plugin but not usable yet. Compare, copy, export, query run and show have no skill.', link: 'See the skills' },
    },
    queryRunLabel: 'Example: the rows of one table as JSON (the $key field is an internal record id the command prints on every row)',
    checked: 'Checked with datatug {version} on {date}.',
  },
  ru: {
    eyebrow: 'Мощные команды',
    title: 'Пять команд, которые стоит знать',
    lede: 'Эти команды уже есть в бинарном файле. Каждую из них мы запускали на открытых учебных данных; показан вывод, который команда напечатала.',
    more: 'Открыть страницу',
    cards: {
      compare: { title: 'datatug compare', text: 'Сравнивает две копии базы данных: сначала изменения схемы, затем каждую строку, таблицу за таблицей. Печатает счётчики и точные поля, которые отличаются, либо то же самое в JSON.' },
      copy: { title: 'datatug db copy / db export', text: 'Копирует таблицы между базами или выгружает базу в обычные файлы, которые можно хранить в Git. Сегодня они подходят для резервных копий, восстановления и переноса таблиц без столбцов с датами; что ещё нужно знать, перечислено на странице.' },
      queryRun: { title: 'datatug query run', text: 'Выполняет запрос к базе по URL и выводит строки в stdout как JSON, JSONL, CSV или YAML. Политики доступа действуют, пока вы их не отключите.' },
      scanShow: { title: 'datatug scan и show', text: 'Сканирует базу в проект DataTug, затем печатает схемы, таблицы и столбцы стабильным текстом или JSON, понятным агенту.' },
      skills: { title: 'Навыки для агентов', text: 'Плагин DataTug даёт ИИ-агенту для разработки навыки для CLI. Шесть работают сегодня (install, init, projects, scan, validate, serve); datasets, queries и конструктор запросов есть в плагине, но пока непригодны. Для compare, copy, export, query run и show навыков нет.', link: 'Посмотреть навыки' },
    },
    queryRunLabel: 'Пример: строки одной таблицы в JSON (поле $key — внутренний идентификатор записи, команда печатает его в каждой строке)',
    checked: 'Проверено с datatug {version}, {date}.',
  },
};

export const comparePageCopy: Record<Locale, CommandPageCopy> = {
  en: {
    title: 'datatug compare',
    description: 'Compare two databases at the schema and at every row with datatug compare: counts, the exact fields that differ, and JSON for agents. Real output on sample data.',
    eyebrow: 'Apps / CLI / compare',
    headline: 'Find out exactly what differs between two databases.',
    lede: 'datatug compare reads the schema and every row of two copies of a database and tells you what was added, removed or changed. People read the text. Agents and scripts read the JSON.',
    problemTitle: 'The problem it solves',
    problem: [
      'You restored a backup, ran a migration, or copied data between environments, and you need proof that the copy matches, not a row count.',
      'A test or staging database has drifted from the reference, and you need to know which tables and which fields, not just that something is different.',
      'You want an agent to answer "what changed?" from facts. The comparison reads every row of every table and reports schema changes first, so the answer does not depend on a sample.',
    ],
    exampleTitle: 'A real run',
    exampleIntro: 'Two SQLite copies of the public Northwind sample database. The right copy has four seeded differences: two prices changed, one category added, one shipper deleted, and one column added to Regions.',
    steps: {
      setup: { label: '1. Make two copies and seed the differences', text: 'Needs git, curl, sqlite3 and the datatug CLI. The demo project supplies the environment and the database name the command needs.' },
      run: { label: '2. Compare them', text: 'The environment is dev on both sides; --left-source and --right-source bind each side to a database URL held in an environment variable, so no connection string appears in the command line.', outputLabel: 'Output, complete' },
    },
    agentsTitle: 'For agents and scripts',
    agentsText: 'Add --json and the same comparison comes back as one JSON document: a summary, the schema changes, and one entry per table with its counts and, with --details, the records that differ.',
    agentSteps: {
      json: { label: 'Ask for JSON and read what you need', outputLabel: 'Output, complete' },
    },
    agentNotes: [
      'The exit status is 0 whether or not the databases differ (checked with this run and with an identical pair). To gate a pipeline, read summary from the JSON and fail yourself when added, removed or changed is not zero.',
      '--details only limits how many example records are printed or returned (--limit, default 100). Every row is still compared.',
      'There is no DataTug skill for compare yet, so an AI coding agent runs the command in a shell. A skill is a follow-up.',
    ],
    limitsTitle: 'What this page does not claim',
    limitsIntro: 'The example is SQLite against SQLite, and that is all this page ran.',
    limits: [
      'The command reads two databases that a DataTug project declares for its environments, and you bind each side with --left-source and --right-source. It does not take two bare database URLs.',
      'Dates are strict. Northwind stores dates such as 1968-12-08 (Employees.BirthDate), and compare reads them. The Chinook sample stores 1962-02-18 00:00:00 in its DATETIME columns, and compare stops with "unsupported temporal value string" on Employee.BirthDate (datatug 0.78.0).',
      'A separate check of SQLite against PostgreSQL copies of the demo databases (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) is not part of this page and found, as current limitations: compare refused the Chinook, Northwind and AdventureWorks copies as shipped with "shared columns have incompatible DALgo types" (date or datetime against text, DECIMAL_TEXT against numeric); it reported "foreign keys differ" on tables whose keys match (from that separate check; comparing identical Chinook copies PostgreSQL against PostgreSQL showed no foreign-key differences); it exited 0 on differences; and, against the hosted PostgreSQL copies, it took about 9 to 20 seconds on the small databases and about 65 to 96 seconds on AdventureWorks.',
      'The help also lists BigQuery sources, table and key mappings for renamed tables, and keyless tables. None of that was run for this page, so none of it is promised here.',
      'Those timings are against hosted PostgreSQL copies, so they are mostly network time, not compare speed (a refusal takes about 0.1 s locally). Nothing is claimed about speed or scale.',
      'A column that exists on only one side is reported once as a schema change and then also as a changed value on every row, as the Regions lines above show (null to null).',
    ],
    startTitle: 'Try it',
    startText: 'Install the CLI, then run the commands above. For every flag run datatug compare -h; the CLI reference has the same list.',
    docsLabel: 'CLI reference: datatug compare',
    back: 'Back to the CLI page',
    skillsNote: 'Using an AI coding agent? The skills page lists what the DataTug plugin covers.',
    skillsLink: 'Skills',
    checked: 'Run with datatug {version} on {date}, on public sample data only.',
    pathNote: 'Paths in the recorded output are shown as /work, the folder the run was made in. Nothing else was edited.',
    helpHint: 'datatug compare -h',
  },
  ru: {
    title: 'datatug compare',
    description: 'Сравнение двух баз данных по схеме и по каждой строке командой datatug compare: счётчики, точные отличающиеся поля и JSON для агентов. Настоящий вывод на учебных данных.',
    eyebrow: 'Приложения / CLI / compare',
    headline: 'Узнайте, чем именно отличаются две базы данных.',
    lede: 'datatug compare читает схему и каждую строку двух копий базы данных и сообщает, что добавлено, удалено или изменено. Люди читают текст. Агенты и скрипты читают JSON.',
    problemTitle: 'Какую задачу решает',
    problem: [
      'Вы восстановили резервную копию, выполнили миграцию или перенесли данные между окружениями, и вам нужно доказательство, что копия совпадает, а не просто число строк.',
      'Тестовая или промежуточная база разошлась с эталонной, и нужно знать, какие таблицы и какие поля, а не только то, что есть отличие.',
      'Вы хотите, чтобы агент отвечал на вопрос «что изменилось?» по фактам. Сравнение читает каждую строку каждой таблицы и сначала сообщает об изменениях схемы, поэтому ответ не зависит от выборки.',
    ],
    exampleTitle: 'Настоящий запуск',
    exampleIntro: 'Две копии открытой учебной базы Northwind в SQLite. В правой копии заложены четыре отличия: изменены две цены, добавлена одна категория, удалён один перевозчик и добавлен один столбец в Regions.',
    steps: {
      setup: { label: '1. Сделайте две копии и заложите отличия', text: 'Нужны git, curl, sqlite3 и CLI datatug. Демо-проект даёт окружение и имя базы, которые нужны команде.' },
      run: { label: '2. Сравните их', text: 'С обеих сторон окружение dev; --left-source и --right-source привязывают каждую сторону к URL базы из переменной окружения, поэтому строка подключения не попадает в командную строку.', outputLabel: 'Вывод целиком' },
    },
    agentsTitle: 'Для агентов и скриптов',
    agentsText: 'Добавьте --json, и то же сравнение вернётся одним JSON-документом: итог, изменения схемы и запись на каждую таблицу со счётчиками и, с --details, отличающимися записями.',
    agentSteps: {
      json: { label: 'Запросите JSON и прочитайте нужное', outputLabel: 'Вывод целиком' },
    },
    agentNotes: [
      'Код завершения равен 0, отличаются базы или нет (проверено на этом запуске и на одинаковой паре). Чтобы остановить конвейер, прочитайте summary из JSON и завершите его сами, если added, removed или changed не равны нулю.',
      '--details лишь ограничивает, сколько примеров записей печатается или возвращается (--limit, по умолчанию 100). Все строки всё равно сравниваются.',
      'Навыка DataTug для compare пока нет, поэтому ИИ-агент для разработки запускает команду в оболочке. Навык — дальнейшая задача.',
    ],
    limitsTitle: 'Чего эта страница не утверждает',
    limitsIntro: 'Пример сравнивает SQLite с SQLite, и только это запускалось для страницы.',
    limits: [
      'Команда читает две базы, которые проект DataTug объявляет для своих окружений, а каждую сторону вы привязываете через --left-source и --right-source. Два «голых» URL баз она не принимает.',
      'С датами команда строга. Northwind хранит даты вида 1968-12-08 (Employees.BirthDate), и compare их читает. Учебная база Chinook хранит 1962-02-18 00:00:00 в столбцах DATETIME, и compare останавливается с «unsupported temporal value string» на Employee.BirthDate (datatug 0.78.0).',
      'Отдельная проверка SQLite против копий демо-баз в PostgreSQL (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) не входит в эту страницу и показала как текущие ограничения: compare отказался сравнивать копии Chinook, Northwind и AdventureWorks в том виде, как они поставляются, с ошибкой «shared columns have incompatible DALgo types» (дата или дата-время против текста, DECIMAL_TEXT против числа); сообщил «foreign keys differ» на таблицах, ключи которых совпадают (по итогам той отдельной проверки; при сравнении одинаковых копий Chinook PostgreSQL с PostgreSQL отличий во внешних ключах не было); завершился с кодом 0 при отличиях; и при работе с размещёнными копиями в PostgreSQL занял около 9–20 секунд на малых базах и около 65–96 секунд на AdventureWorks.',
      'В справке также перечислены источники BigQuery, сопоставление таблиц и ключей для переименованных таблиц и таблицы без ключа. Здесь ничего из этого не запускалось, поэтому ничего из этого не обещается.',
      'Это время получено на размещённых копиях в PostgreSQL, поэтому в основном это время сети, а не скорость compare (отказ локально занимает около 0,1 с). О скорости и масштабе ничего не утверждается.',
      'Столбец, который есть только с одной стороны, сообщается один раз как изменение схемы, а затем ещё и как изменённое значение в каждой строке, как показывают строки Regions выше (null и null).',
    ],
    startTitle: 'Попробуйте',
    startText: 'Установите CLI и выполните команды выше. Все флаги покажет datatug compare -h; тот же список есть в справочнике по CLI.',
    docsLabel: 'Справочник по CLI: datatug compare',
    back: 'Назад на страницу CLI',
    skillsNote: 'Работаете с ИИ-агентом для разработки? На странице навыков перечислено, что покрывает плагин DataTug.',
    skillsLink: 'Навыки',
    checked: 'Запущено с datatug {version}, {date}, только на открытых учебных данных.',
    pathNote: 'Пути в записанном выводе показаны как /work, папка, в которой сделан запуск. Больше ничего не правилось.',
    helpHint: 'datatug compare -h',
  },
};

export const backupPageCopy: Record<Locale, CommandPageCopy> = {
  en: {
    title: 'Copy and export databases',
    description: 'Copy tables between databases with datatug db copy, export a database to Git-friendly files with datatug db export, and prove the copy with datatug compare. Works today for tables without date columns. Real output on sample data.',
    eyebrow: 'Apps / CLI / db copy and db export',
    headline: 'Back up, restore and move tables without date columns, then prove the copy.',
    lede: 'datatug db copy copies tables from one database to another. datatug db export writes a database as plain files you can keep in Git. Run datatug compare afterwards and the check does not depend on trust. Today this is dependable for tables without date columns; the limits are listed below the example.',
    problemTitle: 'The problem they solve',
    problem: [
      'Backup and restore: keep a copy of a database as readable files in Git, and load it back into a database when you need it.',
      'Migrate or deploy: move tables from one environment to another, all of them or a chosen part, without writing a script for each table.',
      'Trust: after any copy, compare the result with the source row by row instead of counting rows.',
    ],
    exampleTitle: 'A real round trip',
    exampleIntro: 'Start from the public Northwind sample database, copy it into a second SQLite file, export it to inGitDB files, restore from those files into a third file, and compare each result with the source.',
    steps: {
      setup: { label: '1. A working copy of the sample', text: 'This drops the views and the four tables that have date columns or reference them. Dates are the first limit listed below.' },
      backup: { label: '2. Copy it to another database', text: 'The target SQLite file has to exist before db copy runs; an empty file made by sqlite3 is enough.', outputLabel: 'Output' },
      verify: { label: '3. Check the copy with compare', text: 'Every row matches. The three schema lines are real: the copy does not carry foreign keys, and compare reports exactly that.', outputLabel: 'Output, complete' },
      export: { label: '4. Export to files you can commit', text: 'One records file per table, in a folder that does not exist yet; the folder appears only after every table has been written.', outputLabel: 'Output (the {n} timestamped log lines that the export prints first are left out)' },
      restore: { label: '5. Restore from those files and compare again', text: 'The restored file compares the same as the copy in step 3: 267 unchanged, nothing added, removed or changed.', outputLabel: 'Output, complete' },
      partial: { label: '6. Copy part of a database', text: 'Choose tables with --include or --exclude and rows with --where. The first run succeeds.', outputLabel: 'Output' },
      again: { label: '7. Run the same copy again', text: 'The target table already holds those rows, so the command refuses and exits 1 unless you pass --overwrite=recreate or --overwrite=reload.', outputLabel: 'Output (exit status 1)' },
    },
    agentsTitle: 'For agents and scripts',
    agentsText: 'Both commands take plain flags and print progress and errors to stderr; there is no --json on them today. For a machine-readable verdict, finish with datatug compare --json and read its summary, as the compare page shows.',
    agentSteps: {},
    agentNotes: [
      'Errors exit non-zero: 1 in the refusal above, and 4 in the date and missing-file cases listed under the limits below; a successful copy exits 0.',
      '--progress prints a line per table on stderr while copying.',
      'There is no DataTug skill for db copy or db export yet.',
    ],
    limitsTitle: 'Know these limits first',
    limitsIntro: 'Checked with datatug 0.78.0. These are real findings from the runs on this page, not guesses.',
    limits: [
      'Tables only. Views are not copied, and foreign keys are not carried to the copy (compare reports them as schema differences).',
      'Dates are not safe yet. Copying SQLite to SQLite rewrote date text such as 1968-12-08 as "1968-12-08 00:00:00 +0000 UTC" and exited 0, and compare then refused to read the copy ("unsupported temporal value string"). That is why the example drops Employees and Orders.',
      'The target SQLite file must already exist. If it does not, the error says "source file does not exist" and suggests running datatug demo, which is not the fix; create an empty file, as step 2 does.',
      'db export checks foreign keys and stops, writing nothing, when a table they point to is missing.',
      'The example moves SQLite and inGitDB data. The help lists PostgreSQL (a preview that needs DATATUG_PREVIEW_POSTGRES=1) and BigQuery targets; none was run for this page, so none is promised.',
      'No speed or size figures are given; none were measured for publication.',
    ],
    startTitle: 'Try it',
    startText: 'Install the CLI, then run the commands above in an empty folder. For every flag run datatug db copy -h and datatug db export -h.',
    docsLabel: 'CLI reference: datatug db',
    back: 'Back to the CLI page',
    skillsNote: 'Using an AI coding agent? The skills page lists what the DataTug plugin covers.',
    skillsLink: 'Skills',
    checked: 'Run with datatug {version} on {date}, on public sample data only.',
    pathNote: 'Paths in the recorded output are shown as /work, the folder the run was made in. The only other edit is the one named at step 4.',
    helpHint: 'datatug db copy -h',
  },
  ru: {
    title: 'Копирование и выгрузка баз данных',
    description: 'Копируйте таблицы между базами командой datatug db copy, выгружайте базу в файлы для Git командой datatug db export и проверяйте копию командой datatug compare. Сегодня работает для таблиц без столбцов с датами. Настоящий вывод на учебных данных.',
    eyebrow: 'Приложения / CLI / db copy и db export',
    headline: 'Резервные копии, восстановление и перенос таблиц без столбцов с датами, и доказательство, что копия верна.',
    lede: 'datatug db copy копирует таблицы из одной базы в другую. datatug db export записывает базу в обычные файлы, которые можно хранить в Git. После этого запустите datatug compare, и проверка не будет держаться на доверии. Сегодня это надёжно для таблиц без столбцов с датами; ограничения перечислены под примером.',
    problemTitle: 'Какие задачи они решают',
    problem: [
      'Резервная копия и восстановление: хранить копию базы как читаемые файлы в Git и загружать её обратно в базу, когда нужно.',
      'Миграция или развёртывание: переносить таблицы из одного окружения в другое, все или выбранные, без отдельного скрипта на каждую таблицу.',
      'Доверие: после любого копирования сравнить результат с источником строка за строкой, а не считать строки.',
    ],
    exampleTitle: 'Настоящий запуск: копия, выгрузка и восстановление',
    exampleIntro: 'Возьмите открытую учебную базу Northwind, скопируйте её во второй файл SQLite, выгрузите в файлы inGitDB, восстановите из этих файлов в третий файл и сравните каждый результат с источником.',
    steps: {
      setup: { label: '1. Рабочая копия учебной базы', text: 'Здесь удаляются представления и четыре таблицы со столбцами дат или ссылками на них. Даты — первое из ограничений ниже.' },
      backup: { label: '2. Скопируйте её в другую базу', text: 'Целевой файл SQLite должен существовать до запуска db copy; достаточно пустого файла, созданного sqlite3.', outputLabel: 'Вывод' },
      verify: { label: '3. Проверьте копию командой compare', text: 'Все строки совпадают. Три строки про схему настоящие: копия не переносит внешние ключи, и compare сообщает именно об этом.', outputLabel: 'Вывод целиком' },
      export: { label: '4. Выгрузите в файлы, которые можно закоммитить', text: 'Один файл записей на таблицу, в папке, которой ещё нет; папка появляется только после записи всех таблиц.', outputLabel: 'Вывод (опущены {n} строк журнала с временем, которые выгрузка печатает первыми)' },
      restore: { label: '5. Восстановите из этих файлов и сравните снова', text: 'Восстановленный файл сравнивается так же, как копия на шаге 3: 267 без изменений, ничего не добавлено, не удалено и не изменено.', outputLabel: 'Вывод целиком' },
      partial: { label: '6. Скопируйте часть базы', text: 'Таблицы выбирают через --include или --exclude, строки через --where. Первый запуск проходит успешно.', outputLabel: 'Вывод' },
      again: { label: '7. Запустите то же копирование ещё раз', text: 'В целевой таблице эти строки уже есть, поэтому команда отказывает и завершается с кодом 1, пока вы не передадите --overwrite=recreate или --overwrite=reload.', outputLabel: 'Вывод (код завершения 1)' },
    },
    agentsTitle: 'Для агентов и скриптов',
    agentsText: 'Обе команды принимают обычные флаги, а ход выполнения и ошибки печатают в stderr; флага --json у них сегодня нет. Для машиночитаемого вердикта завершите работу командой datatug compare --json и прочитайте её summary, как показано на странице compare.',
    agentSteps: {},
    agentNotes: [
      'Ошибки завершаются ненулевым кодом: 1 при отказе выше и 4 в случаях с датами и отсутствующим файлом, описанных в ограничениях ниже; успешное копирование завершается кодом 0.',
      '--progress печатает в stderr строку на каждую таблицу во время копирования.',
      'Навыка DataTug для db copy и db export пока нет.',
    ],
    limitsTitle: 'Сначала узнайте об ограничениях',
    limitsIntro: 'Проверено с datatug 0.78.0. Это настоящие находки из запусков на этой странице, а не догадки.',
    limits: [
      'Только таблицы. Представления не копируются, внешние ключи в копию не переносятся (compare сообщает об этом как об отличиях схемы).',
      'Даты пока небезопасны. При копировании SQLite в SQLite даты вида 1968-12-08 были записаны как «1968-12-08 00:00:00 +0000 UTC» с кодом завершения 0, и после этого compare отказался читать копию («unsupported temporal value string»). Поэтому в примере удалены Employees и Orders.',
      'Целевой файл SQLite должен уже существовать. Если его нет, ошибка гласит «source file does not exist» и советует запустить datatug demo; это не решение, создайте пустой файл, как на шаге 2.',
      'db export проверяет внешние ключи и останавливается, ничего не записав, если таблица, на которую они ссылаются, отсутствует.',
      'Пример переносит данные SQLite и inGitDB. В справке перечислены цели PostgreSQL (предварительная версия, нужен DATATUG_PREVIEW_POSTGRES=1) и BigQuery; для этой страницы ничего из этого не запускалось, поэтому ничего не обещается.',
      'Цифр скорости и размера нет: для публикации они не измерялись.',
    ],
    startTitle: 'Попробуйте',
    startText: 'Установите CLI и выполните команды выше в пустой папке. Все флаги покажут datatug db copy -h и datatug db export -h.',
    docsLabel: 'Справочник по CLI: datatug db',
    back: 'Назад на страницу CLI',
    skillsNote: 'Работаете с ИИ-агентом для разработки? На странице навыков перечислено, что покрывает плагин DataTug.',
    skillsLink: 'Навыки',
    checked: 'Запущено с datatug {version}, {date}, только на открытых учебных данных.',
    pathNote: 'Пути в записанном выводе показаны как /work, папка, в которой сделан запуск. Единственная другая правка названа на шаге 4.',
    helpHint: 'datatug db copy -h',
  },
};
