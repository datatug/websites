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
    lede: 'These are in the binary today. Each one below was run on public sample data, and the two with their own pages show real output.',
    more: 'Read the page',
    cards: {
      compare: { title: 'datatug compare', text: 'Compare two copies of a database: schema changes first, then every row, table by table. Prints counts and the exact fields that differ, or the same as JSON.' },
      copy: { title: 'datatug db copy / db export', text: 'Copy tables between databases, or export a database to plain files you can commit to Git. Use them to back up, restore and move data between environments.' },
      queryRun: { title: 'datatug query run', text: 'Run a query against a database URL and get the rows as JSON, JSONL, CSV or YAML on stdout. Access policies apply unless you turn them off.' },
      scanShow: { title: 'datatug scan and show', text: 'Scan a database into a DataTug project, then print its schemas, tables and columns as stable text or JSON that an agent can read.' },
      skills: { title: 'Agent skills', text: 'The DataTug plugin gives a coding agent skills for the CLI. Today they wrap install, init, projects, scan, validate and serve; compare, copy and query run have no skill yet.', link: 'See the skills' },
    },
    queryRunLabel: 'Example: the rows of one table as JSON',
    checked: 'Checked with datatug {version} on {date}.',
  },
  ru: {
    eyebrow: 'Сильные команды',
    title: 'Пять команд, которые стоит знать',
    lede: 'Эти команды уже есть в бинарном файле. Каждую из них мы запускали на открытых учебных данных; у двух есть отдельные страницы с настоящим выводом.',
    more: 'Открыть страницу',
    cards: {
      compare: { title: 'datatug compare', text: 'Сравнивает две копии базы данных: сначала изменения схемы, затем каждую строку, таблицу за таблицей. Печатает счётчики и точные поля, которые отличаются, либо то же самое в JSON.' },
      copy: { title: 'datatug db copy / db export', text: 'Копирует таблицы между базами или выгружает базу в обычные файлы, которые можно хранить в Git. Подходит для резервных копий, восстановления и переноса данных между окружениями.' },
      queryRun: { title: 'datatug query run', text: 'Выполняет запрос к базе по URL и выводит строки в stdout как JSON, JSONL, CSV или YAML. Политики доступа действуют, пока вы их не отключите.' },
      scanShow: { title: 'datatug scan и show', text: 'Сканирует базу в проект DataTug, затем печатает схемы, таблицы и столбцы стабильным текстом или JSON, понятным агенту.' },
      skills: { title: 'Навыки для агентов', text: 'Плагин DataTug даёт кодирующему агенту навыки для CLI. Сегодня они оборачивают install, init, projects, scan, validate и serve; для compare, copy и query run навыков пока нет.', link: 'Посмотреть навыки' },
    },
    queryRunLabel: 'Пример: строки одной таблицы в JSON',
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
      run: { label: '2. Compare them', text: 'The environment is dev on both sides; --left-source and --right-source bind each side to a database URL held in an environment variable, so no connection string appears in the command line.', outputLabel: 'Output (the nine relations with no differences are left out here)' },
    },
    agentsTitle: 'For agents and scripts',
    agentsText: 'Add --json and the same comparison comes back as one JSON document: a summary, the schema changes, and one entry per table with its counts and, with --details, the records that differ.',
    agentSteps: {
      json: { label: 'Ask for JSON and read what you need', outputLabel: 'Output' },
    },
    agentNotes: [
      'The exit status is 0 whether or not the databases differ (checked with this run and with an identical pair). To gate a pipeline, read summary from the JSON and fail yourself when added, removed or changed is not zero.',
      '--details only limits how many example records are printed or returned (--limit, default 100). Every row is still compared.',
      'There is no DataTug skill for compare yet, so a coding agent runs the command in a shell. A skill is a follow-up.',
    ],
    limitsTitle: 'What this page does not claim',
    limitsIntro: 'The example is SQLite against SQLite, and that is all it shows.',
    limits: [
      'The command reads two databases that a DataTug project declares for its environments, and you bind each side with --left-source and --right-source. It does not take two bare database URLs.',
      'The help text also lists PostgreSQL and BigQuery sources, schema selection for PostgreSQL, table and key mappings for renamed tables, and keyless tables. None of that is run here, so none of it is promised here.',
      'No speed or size figures are given; none were measured for publication.',
      'A column that exists on only one side is reported once as a schema change and then also as a changed value on every row, as the Regions lines above show (null to null).',
      'Comparing the Chinook sample SQLite file fails in 0.78.0 with "unsupported temporal value string" on Employee.BirthDate. Northwind has no such columns in the tables compared here.',
    ],
    startTitle: 'Try it',
    startText: 'Install the CLI, then run the commands above. The full flag list is in the CLI reference.',
    docsLabel: 'CLI reference: datatug compare',
    back: 'Back to the CLI page',
    skillsNote: 'Using a coding agent? The skills page lists what the DataTug plugin covers.',
    skillsLink: 'Skills',
    checked: 'Run with datatug {version} on {date}, on public sample data only.',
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
      run: { label: '2. Сравните их', text: 'С обеих сторон окружение dev; --left-source и --right-source привязывают каждую сторону к URL базы из переменной окружения, поэтому строка подключения не попадает в командную строку.', outputLabel: 'Вывод (девять таблиц без отличий здесь опущены)' },
    },
    agentsTitle: 'Для агентов и скриптов',
    agentsText: 'Добавьте --json, и то же сравнение вернётся одним JSON-документом: итог, изменения схемы и запись на каждую таблицу со счётчиками и, с --details, отличающимися записями.',
    agentSteps: {
      json: { label: 'Запросите JSON и прочитайте нужное', outputLabel: 'Вывод' },
    },
    agentNotes: [
      'Код завершения равен 0, отличаются базы или нет (проверено на этом запуске и на одинаковой паре). Чтобы остановить конвейер, прочитайте summary из JSON и завершите его сами, если added, removed или changed не равны нулю.',
      '--details лишь ограничивает, сколько примеров записей печатается или возвращается (--limit, по умолчанию 100). Все строки всё равно сравниваются.',
      'Навыка DataTug для compare пока нет, поэтому кодирующий агент запускает команду в оболочке. Навык — дальнейшая задача.',
    ],
    limitsTitle: 'Чего эта страница не утверждает',
    limitsIntro: 'Пример сравнивает SQLite с SQLite, и это всё, что он показывает.',
    limits: [
      'Команда читает две базы, которые проект DataTug объявляет для своих окружений, а каждую сторону вы привязываете через --left-source и --right-source. Два «голых» URL баз она не принимает.',
      'В справке также перечислены источники PostgreSQL и BigQuery, выбор схемы PostgreSQL, сопоставление таблиц и ключей для переименованных таблиц и таблицы без ключа. Здесь ничего из этого не запускалось, поэтому ничего из этого не обещается.',
      'Цифр скорости и размера нет: для публикации они не измерялись.',
      'Столбец, который есть только с одной стороны, сообщается один раз как изменение схемы, а затем ещё и как изменённое значение в каждой строке, как показывают строки Regions выше (null и null).',
      'Сравнение учебного файла SQLite Chinook в версии 0.78.0 завершается ошибкой «unsupported temporal value string» на Employee.BirthDate. В таблицах Northwind, которые сравниваются здесь, таких столбцов нет.',
    ],
    startTitle: 'Попробуйте',
    startText: 'Установите CLI и выполните команды выше. Полный список флагов есть в справочнике по CLI.',
    docsLabel: 'Справочник по CLI: datatug compare',
    back: 'Назад на страницу CLI',
    skillsNote: 'Работаете с кодирующим агентом? На странице навыков перечислено, что покрывает плагин DataTug.',
    skillsLink: 'Навыки',
    checked: 'Запущено с datatug {version}, {date}, только на открытых учебных данных.',
  },
};

export const backupPageCopy: Record<Locale, CommandPageCopy> = {
  en: {
    title: 'Back up, restore and migrate',
    description: 'Copy tables between databases with datatug db copy, export a database to Git-friendly files with datatug db export, and prove the copy with datatug compare. Real output on sample data.',
    eyebrow: 'Apps / CLI / db copy and db export',
    headline: 'Back up, restore and move a database, then prove the copy.',
    lede: 'datatug db copy copies tables from one database to another. datatug db export writes a database as plain files you can keep in Git. Run datatug compare afterwards and you have a check that does not depend on trust.',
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
      backup: { label: '2. Copy it to another database', outputLabel: 'Output' },
      verify: { label: '3. Check the copy with compare', text: 'Every row matches. The three schema lines are real: the copy does not carry foreign keys, and compare reports exactly that.', outputLabel: 'Output (the first lines)' },
      export: { label: '4. Export to files you can commit', text: 'One records file per table, in a folder that does not exist yet; the folder appears only after every table has been written.', outputLabel: 'Output' },
      restore: { label: '5. Restore from those files', text: 'Comparing the restored file with the source prints the same line as step 3: 267 unchanged, nothing added, removed or changed.', outputLabel: 'Output' },
      partial: { label: '6. Copy part of a database, and what happens to a table that already exists', text: 'Choose tables with --include or --exclude and rows with --where. A table that already has rows in the target is refused unless you pass --overwrite=recreate or --overwrite=reload.', outputLabel: 'Refusal when Shippers already holds rows' },
    },
    agentsTitle: 'For agents and scripts',
    agentsText: 'Both commands take plain flags and print progress and errors to stderr; there is no --json on them today. For a machine-readable verdict, finish with datatug compare --json and read its summary, as the compare page shows.',
    agentSteps: {},
    agentNotes: [
      'Errors exit non-zero (1 or 4 in the runs for this page); a successful copy or export exits 0.',
      '--progress prints a line per table on stderr while copying.',
      'There is no DataTug skill for db copy or db export yet.',
    ],
    limitsTitle: 'Know these limits first',
    limitsIntro: 'Checked with datatug 0.78.0. These are real findings from the runs on this page, not guesses.',
    limits: [
      'Tables only. Views are not copied, and foreign keys are not carried to the copy (compare reports them as schema differences).',
      'Dates are not safe yet. Copying SQLite to SQLite rewrote date text such as 1968-12-08 as "1968-12-08 00:00:00 +0000 UTC", and compare then refused to read the copy ("unsupported temporal value string"). That is why the example drops Employees and Orders.',
      'The target SQLite file must already exist; db copy does not create it.',
      'db export checks foreign keys and stops, writing nothing, when a table they point to is missing.',
      'The example moves SQLite and inGitDB data. The help lists PostgreSQL (a preview that needs DATATUG_PREVIEW_POSTGRES=1) and BigQuery targets; none was run here, so none is promised.',
      'No speed or size figures are given; none were measured for publication.',
    ],
    startTitle: 'Try it',
    startText: 'Install the CLI, then run the commands above in an empty folder.',
    docsLabel: 'CLI reference: datatug db',
    back: 'Back to the CLI page',
    skillsNote: 'Using a coding agent? The skills page lists what the DataTug plugin covers.',
    skillsLink: 'Skills',
    checked: 'Run with datatug {version} on {date}, on public sample data only.',
  },
  ru: {
    title: 'Резервные копии, восстановление и перенос',
    description: 'Копируйте таблицы между базами командой datatug db copy, выгружайте базу в файлы для Git командой datatug db export и проверяйте копию командой datatug compare. Настоящий вывод на учебных данных.',
    eyebrow: 'Приложения / CLI / db copy и db export',
    headline: 'Сделайте копию базы, восстановите или перенесите её и докажите, что копия верна.',
    lede: 'datatug db copy копирует таблицы из одной базы в другую. datatug db export записывает базу в обычные файлы, которые можно хранить в Git. После этого запустите datatug compare, и проверка не будет держаться на доверии.',
    problemTitle: 'Какие задачи они решают',
    problem: [
      'Резервная копия и восстановление: хранить копию базы как читаемые файлы в Git и загружать её обратно в базу, когда нужно.',
      'Миграция или развёртывание: переносить таблицы из одного окружения в другое, все или выбранные, без отдельного скрипта на каждую таблицу.',
      'Доверие: после любого копирования сравнить результат с источником строка за строкой, а не считать строки.',
    ],
    exampleTitle: 'Настоящий круг: копия и возврат',
    exampleIntro: 'Возьмите открытую учебную базу Northwind, скопируйте её во второй файл SQLite, выгрузите в файлы inGitDB, восстановите из этих файлов в третий файл и сравните каждый результат с источником.',
    steps: {
      setup: { label: '1. Рабочая копия учебной базы', text: 'Здесь удаляются представления и четыре таблицы со столбцами дат или ссылками на них. Даты — первое из ограничений ниже.' },
      backup: { label: '2. Скопируйте её в другую базу', outputLabel: 'Вывод' },
      verify: { label: '3. Проверьте копию командой compare', text: 'Все строки совпадают. Три строки про схему настоящие: копия не переносит внешние ключи, и compare сообщает именно об этом.', outputLabel: 'Вывод (первые строки)' },
      export: { label: '4. Выгрузите в файлы, которые можно закоммитить', text: 'Один файл записей на таблицу, в папке, которой ещё нет; папка появляется только после записи всех таблиц.', outputLabel: 'Вывод' },
      restore: { label: '5. Восстановите из этих файлов', text: 'Сравнение восстановленного файла с источником печатает ту же строку, что и шаг 3: 267 без изменений, ничего не добавлено, не удалено и не изменено.', outputLabel: 'Вывод' },
      partial: { label: '6. Скопируйте часть базы и посмотрите, что будет с уже существующей таблицей', text: 'Таблицы выбирают через --include или --exclude, строки через --where. Таблица, в которой в целевой базе уже есть строки, не перезаписывается, пока вы не передадите --overwrite=recreate или --overwrite=reload.', outputLabel: 'Отказ, когда в Shippers уже есть строки' },
    },
    agentsTitle: 'Для агентов и скриптов',
    agentsText: 'Обе команды принимают обычные флаги, а ход выполнения и ошибки печатают в stderr; флага --json у них сегодня нет. Для машиночитаемого вердикта завершите работу командой datatug compare --json и прочитайте её summary, как показано на странице compare.',
    agentSteps: {},
    agentNotes: [
      'Ошибки завершаются ненулевым кодом (1 или 4 в запусках для этой страницы); успешное копирование или выгрузка завершается кодом 0.',
      '--progress печатает в stderr строку на каждую таблицу во время копирования.',
      'Навыка DataTug для db copy и db export пока нет.',
    ],
    limitsTitle: 'Сначала узнайте об ограничениях',
    limitsIntro: 'Проверено с datatug 0.78.0. Это настоящие находки из запусков на этой странице, а не догадки.',
    limits: [
      'Только таблицы. Представления не копируются, внешние ключи в копию не переносятся (compare сообщает об этом как об отличиях схемы).',
      'Даты пока небезопасны. При копировании SQLite в SQLite даты вида 1968-12-08 были записаны как «1968-12-08 00:00:00 +0000 UTC», и после этого compare отказался читать копию («unsupported temporal value string»). Поэтому в примере удалены Employees и Orders.',
      'Целевой файл SQLite должен уже существовать; db copy его не создаёт.',
      'db export проверяет внешние ключи и останавливается, ничего не записав, если таблица, на которую они ссылаются, отсутствует.',
      'Пример переносит данные SQLite и inGitDB. В справке перечислены цели PostgreSQL (предварительная версия, нужен DATATUG_PREVIEW_POSTGRES=1) и BigQuery; здесь ничего из этого не запускалось, поэтому ничего не обещается.',
      'Цифр скорости и размера нет: для публикации они не измерялись.',
    ],
    startTitle: 'Попробуйте',
    startText: 'Установите CLI и выполните команды выше в пустой папке.',
    docsLabel: 'Справочник по CLI: datatug db',
    back: 'Назад на страницу CLI',
    skillsNote: 'Работаете с кодирующим агентом? На странице навыков перечислено, что покрывает плагин DataTug.',
    skillsLink: 'Навыки',
    checked: 'Запущено с datatug {version}, {date}, только на открытых учебных данных.',
  },
};
