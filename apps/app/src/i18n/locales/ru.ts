import type { Dict } from './en';

/**
 * Русский словарь лендинга datatug.app. Структура обязана совпадать с английским (`Dict`): ключи, длины списков и
 * плейсхолдеры проверяются тестом. Общие строки (полоса «Что такое DataTug», статусы, блок «Спросить DataTug»,
 * сводка тарифов, названия стран) живут в строках @datatug/site-kit.
 *
 * Это не дословный перевод datatug.io, а русский текст для русскоязычного читателя. Названия продуктов, команды и код
 * остаются как есть (DataTug, TugQL, CLI, Chinook, Claude Code). На картинках интерфейса переводятся подписи интерфейса
 * и названия стран (как на русской странице datatug.ai); данные — таблицы и столбцы Chinook, имена клиентов — и код
 * запроса остаются в оригинале.
 *
 * Правило честности: предложение в настоящем времени должно быть правдой о продукте уже сегодня.
 * Термин: investigation = «исследование», не «расследование» (везде одинаково, как на datatug.ai).
 */
export const ru: Dict = {
  meta: {
    title: 'Запрос к нескольким базам сразу — DataTug',
    description: 'Запрашивайте несколько баз сразу и соединяйте данные между базами. DataTug — инструмент исследования данных для SQL, файлов и API, в браузере или из CLI.',
    notFoundTitle: 'Страница не найдена',
    notFoundHeading: 'Такой страницы здесь нет.',
    notFoundText: 'Возможно, ссылка устарела или страница переехала. Всё начинается на главной.',
    notFoundHome: 'Вернуться на главную DataTug',
    notFoundApp: 'Открыть приложение',
  },

  chrome: {
    homeLabel: 'DataTug: главная',
    tagline: 'Больше от ваших данных',
    nav: { features: 'Возможности', waysToUse: 'Способы работы', knowledgeGraph: 'Граф знаний', pricing: 'Тарифы', docs: 'Документация', github: 'GitHub ↗' },
    mainNav: 'Основная навигация',
    mobileNav: 'Мобильная навигация',
    openMenu: 'Открыть меню',
    signIn: 'Войти',
    getStarted: 'Начать',
    language: 'Сменить язык',
    homeInRussian: 'Русский (главная)',
    englishOnly: '(англ.)',
    englishOnlyCompact: 'EN',
    englishOnlyLabel: '(страница на английском)',
  },

  footer: {
    datatug: { title: 'DataTug', features: 'Возможности', waysToUse: 'Способы работы', knowledgeGraph: 'Граф знаний', ai: 'ИИ и DataTug ↗', github: 'GitHub ↗' },
    resources: { title: 'Ресурсы', docs: 'Документация', painPoints: 'Болевые точки', underTheHood: 'Под капотом', install: 'Установить CLI', compare: 'Сравнение', pricing: 'Тарифы' },
    ecosystem: { title: 'Экосистема', builtWith: 'На чём построен DataTug', dalgo: 'DALgo ↗', app: 'Открыть приложение ↗', github: 'GitHub ↗' },
    legal: { title: 'Правовая информация', privacy: 'Конфиденциальность', terms: 'Условия' },
    copyright: '© {year} DataTug. Сделано с заботой.',
    poweredBy: { prefix: 'На базе', name: 'DALgo', label: 'На базе DALgo, слоя абстракции баз данных для Go' },
  },

  home: {
    hero: {
      title: ['Запрос к разным', 'базам данных', 'сразу.'],
      intro: 'DataTug — инструмент исследования данных: несколько баз одним запросом и соединение данных между базами. SQL, файлы и API остаются в одном проекте, в браузере или в CLI.',
      benefits: ['Подключение к любым источникам', 'Соединение данных за секунды', 'Подсказки и выводы от ИИ', 'Облако или свой сервер'],
      tryDemo: 'Посмотреть демо-проект',
      openApp: 'Открыть DataTug', openWebUi: 'Открыть веб-интерфейс DataTug', subtitle: 'Соединение в 1 клик — по смыслу, без ручного условия.', vision: 'Стройте свой граф смыслов вместе с ИИ.',
      fine: ['Демо без регистрации', 'Бесплатно для личных и публичных проектов'],
      installCli: 'или установите CLI',
      scribble: ['Любые данные.', 'Ваш путь. ↙'],
      illustrationNote: 'Иллюстрация продукта',
      illustrationLink: 'Открыть этот демо-проект',
    },

    window: {
      label: 'Иллюстрация DataTug: источники данных, редактор запросов, результаты, ИИ-помощник и график',
      workspace: 'Моё пространство',
      sources: {
        title: 'Источники данных',
        connect: 'Подключить',
        search: 'Поиск источников...',
        local: 'Локальные',
        cloud: 'Облачные',
        apis: 'API',
        files: 'CSV / файлы',
      },
      tabs: ['Запрос', 'Результаты', 'График', 'ИИ-чат', 'Схема'],
      run: 'Выполнить',
      queryComment: 'Крупнейшие клиенты по странам и общая сумма покупок',
      resultTabs: ['Таблица', 'График', 'Сводка', 'Выводы'],
      columns: ['#', 'Страна', 'Счета', 'Сумма покупок'],
      foot: '{n, plural, one {{n} строка} few {{n} строки} many {{n} строк} other {{n} строки}} за {s} с',
      openTab: '↗ Открыть в новой вкладке',
      ai: {
        title: '✦ ИИ-помощник',
        question: 'Покажи крупнейших клиентов по странам и общую сумму покупок',
        found: 'Нашлось 10 стран. Можно также:',
        actions: ['Разбить по городам', 'Показать динамику по месяцам', 'Построить график'],
        followUp: 'Задать уточняющий вопрос...',
        chartTabs: ['Столбчатая', 'Круговая', 'Карта'],
      },
    },

    sources: {
      title: 'Подключайте источники данных, которыми уже пользуетесь',
      worksToday: 'Уже работает',
      comingSoon: 'Скоро появятся',
      details: 'Что поддерживает каждый источник',
      http: 'REST API',
    },

    pricingActions: 'Действия с тарифами',

    // the pricing summary's own words, which the kit sets for datatug.ai: «ИИ», never «AI», in prose; the currency after the amount; «тарифы» (never «планы») as in the title and the header
    pricing: {
      title: 'Исследуйте бесплатно. Облачные тарифы — по мере необходимости.',
      body: 'Начните бесплатно с локального CLI. Сравните облачные тарифы для индивидуальной работы и команд. Подключите своего ИИ-провайдера или выберите управляемый ИИ, если он доступен.',
      month: '/мес.',
      priceFormat: '{amount} {currency}',
      // «199 €/мес. + использование»: the kit's order would read «199 € база /мес. + использование», with «база» (jargon) between the price and the period
      businessFormat: '{price}{month} {usage}',
    },

    ask: {
      title: 'Спросите обычными словами.',
      text: 'Выберите вопрос о музыкальном магазине Chinook или напишите свой. DataTug спланирует запрос, выполнит его по всем источникам и покажет, на чём основан ответ.',
      scribble: 'Выберите вопрос ↝',
      // the kit's note says the prototype opens "here, on the page" (true on datatug.ai); here the button opens the live demo, DataTug.app/demo/start
      previewNote: 'Живое демо открыто в DataTug.app. Кнопка открывает демо-проект, без регистрации.',
    },

    explore: {
      title: 'Исследуйте. Соединяйте. Открывайте.',
      text: 'Визуальные инструменты, умные подсказки и мощный язык запросов (TugQL) помогают находить связи, соединять данные и выявлять закономерности, даже если данные лежат в разных системах.',
      seeHow: 'Как это работает',
      joinScribble: ['Соедините сами', 'или доверьте это', 'DataTug ↝'],
      diagramLabel: 'Таблицы данных Customer, Invoice и InvoiceLine, связанные с таблицами Country, Track и Genre',
      rows: '{n, plural, one {{shown} строка} few {{shown} строки} many {{shown} строк} other {{shown} строки}}',
      lift: {
        title: 'Тяжёлую работу берёт на себя DataTug',
        items: ['Подсказки соединений и подстановок', 'Предпросмотр данных и связей', 'Переключение между таблицей, графиком и подробностями', 'Выводы и следующие шаги от ИИ', 'Сохранение запросов, обмен ими и повторное использование'],
      },
      decisionScribble: ['От данных', 'к решениям. ↶'],
    },

    features: [
      { title: 'Подключение', body: 'Базы данных, файлы, API и облачные сервисы.' },
      { title: 'Исследование', body: 'Просматривайте данные, изучайте схему и находите связи.' },
      { title: 'Запросы', body: 'Визуальный конструктор или TugQL. Фильтрация, соединение, агрегация.' },
      { title: 'Анализ', body: 'Графики, сводки и поиск выбросов.' },
      { title: 'ИИ-чат', body: 'Задавайте вопросы, получайте выводы и создавайте запросы.' },
      { title: 'Общий доступ', body: 'Сохраняйте, помечайте тегами и работайте вместе с командой.' },
    ],
    featuresLink: 'Все возможности',
    painPoints: {
      title: "The usual tools leave the hard part with you",
      lead: "An export disagrees with the other export. A generated query was never checked. An agent holds a database password, or each engine opens in its own client. These are ordinary weeks, and the tool did the job it was built for.",
      cards: [
        "An agent that can query the database can also change a row, and the password often lives in the prompt.",
        "Ask for customers and the model picks a column. The definition never appears in the answer.",
        "A generated query that returns zero can be a true zero, or a denial the chat never names.",
        "Two files, one fact, and a weekly match that breaks on a space in the name."
      ],
      cta: "Read the eight pains",
    },

    builder: {
      label: 'Иллюстрация визуального конструктора запросов DataTug: обозреватель данных, соединённые таблицы Customer и Invoice, результаты и контекст',
      explorer: { title: 'Обозреватель данных', search: 'Поиск таблиц...', tables: 'Таблицы' },
      builder: {
        title: 'Конструктор запросов',
        joinType: 'Тип соединения',
        innerJoin: 'Внутреннее',
        on: 'По условию',
        addCondition: '＋ Добавить условие',
        scribble: 'Собирайте запросы визуально... ↘',
        options: [
          { label: 'Столбцы', value: 'Выбрано: 4' },
          { label: 'Фильтр', value: '0 условий' },
          { label: 'Группировка', value: '1 столбец' },
          { label: 'Сортировка', value: 'Итого, убыв.' },
        ],
        preview: 'Предпросмотр',
        runQuery: 'Выполнить',
        save: 'Сохранить',
      },
      output: { tabs: ['Результаты', 'График', 'Выводы'], columns: ['#', 'Клиент', 'Страна', 'Итого'], foot: '{n, plural, one {{n} строка} few {{n} строки} many {{n} строк} other {{n} строки}} ({s} с)' },
      context: {
        title: 'Контекст',
        items: ['Chinook (SQLite)', 'Customer (отфильтровано)', 'Счета за 30 дней', 'Самые ценные клиенты', 'Подсказка соединения: Country'],
        scribble: ['Сохраните то,', 'что важно ↶'],
      },
    },

    introVideo: {
      title: 'Видео о DataTug · 1 мин',
      close: 'Закрыть видео',
      play: 'Смотреть видео о DataTug',
      player: 'Знакомство с DataTug',
      all: 'Все видео',
      // not shown yet: the Russian page gets the short film once its Russian cut exists
      short: 'Нет времени? Смотрите за 30 секунд',
    },
    exploreVideo: {
      title: 'Смотрите: где мы продаём меньше, чем могли бы?',
      play: 'Смотреть видео о продажах на душу населения',
      player: 'Где мы продаём меньше, чем могли бы? — видео-объяснение DataTug',
    },
    sourcesVideo: {
      title: 'Смотрите: любой стек, одна гавань',
      play: 'Смотреть фильм: DataTug работает с базами данных, которые вы уже используете',
      player: 'Любой стек, одна гавань — фильм DataTug',
    },
    meaningGraph: {
      eyebrow: 'Смысл — вместе с MeaningGraph.I/O',
      title: ['Ваши данные', 'вместе с их смыслом.'],
      text: 'MeaningGraph.I/O — это открытый реестр общих значений — Country, Order, Customer, — которые одинаково могут читать люди, инструменты и ИИ-агенты. DataTug исходит из той же идеи: задайте столбцу его смысл один раз и следуйте за связанными записями по всем своим базам данных по тому, что они означают, а не по тому, как случайно названы их столбцы. Подключение DataTug к реестру MeaningGraph — следующий шаг.',
      points: [
        'Сопоставьте столбец с его смыслом прямо в таблице результатов',
        'Следуйте за связанными записями между источниками по смыслу',
        'Далее: искать и делиться значениями в реестре MeaningGraph прямо из DataTug',
      ],
      link: 'Узнать о MeaningGraph.I/O',
      film: {
        title: 'Что означает число',
        play: 'Смотреть вводный фильм о MeaningGraph.I/O',
        player: 'Вводный фильм о MeaningGraph.I/O',
      },
    },
    aiInvite: {
      eyebrow: 'ИИ и DataTug',
      title: ['ИИ, который работает с вашими данными.', 'DataTug, который работает с ИИ.'],
      text: 'Пользуйтесь доступным ИИ-чатом в DataTug или подключите DataTug к своему ИИ-агенту для разработки через навыки Claude Code. Более глубокая интеграция на основе общего смысла данных пока в планах.',
      link: 'Для этой работы есть отдельный сайт. Откройте',
      destination: 'DataTug.ai ↗',
      seeAi: 'Как DataTug работает с ИИ',
      integrations: 'Интеграции с агентами',
      art: ['ЛЮДИ + ИИ', '↗ одна общая карта'],
    },

    incidentius: {
      title: 'Инциденты вскрывают правду. Сохраните её.',
      text: 'Инциденты — напряжённые моменты, когда всплывает важная правда о системах и данных. DataTug помогает разобраться, пока инцидент ещё идёт. Incidentius хранит сам инцидент, собранные доказательства и решение, чтобы всё, что вы выяснили, пригодилось в следующий раз.',
      visit: 'Перейти на Incidentius.com',
      status: 'На каком этапе',
      rows: [
        { what: 'Сайт Incidentius', state: 'Работает' },
        { what: 'Рабочее пространство для инцидентов', state: 'В разработке' },
        { what: 'Интеграция с DataTug', state: 'В планах' },
      ],
    },

    proof: {
      sources: { label: 'Типов источников, которые CLI читает уже сейчас' },
      tugql: { value: '1', label: 'Переносимый язык запросов TugQL' },
      licence: { value: 'Бесплатно', label: 'CLI для личных и рабочих задач, в пределах бесплатного тарифа' },
      quote: 'Соберите разрозненные данные вместе и превратите вопросы в понятный следующий шаг.',
    },

    underTheHood: {
      eyebrow: 'Как устроен DataTug',
      title: 'Под капотом',
      text: 'Инструменты, открытые стандарты и инженерные решения, благодаря которым DataTug заслуживает доверия.',
      all: 'Все статьи о разработке продукта',
      read: 'Читать статью',
      tools: {
        kicker: 'Разработка · Открытый код',
        title: 'Инструменты, которые мы создали для разработки DataTug',
        text: 'От идеи до проверенного кода: как мы опираемся на открытый код и делимся своими инструментами с разработчиками.',
      },
      storage: {
        kicker: 'Хранение данных · Архитектура в разработке',
        title: 'Почему DataTug использует OVDB для рабочего контекста',
        text: 'Как мы объединяем сессии, наборы контекста и входные данные запусков в локальном SQLite и размещённом Firestore.',
      },
    },
    etl: {
      kicker: 'ETL-конвейеры',
      title: 'Соберите конвейер. Запустите его на своих базах данных.',
      text: 'Клиенты в PostgreSQL, заказы в выгрузке CSV: очистить, соединить, посчитать итоги и сохранить результат как набор данных — без связующего кода. Конвейеры собираются из открытых блоков OpenFlange. Запуск и визуальный конструктор в разработке.',
      steps: [
        { title: 'Извлечение', text: 'Ваши базы данных как источники' },
        { title: 'Преобразование', text: 'Блоки на SQL, R, Python или Starlark' },
        { title: 'Загрузка', text: 'Результат как набор данных в DuckDB' },
      ],
      link: 'Как ETL устроен в DataTug',
    },


    closing: {
      title: 'Готовы получить от данных больше?',
      text: 'Присоединяйтесь к тем, кто исследует и анализирует данные и создаёт своё на DataTug.',
      getStarted: 'Начать бесплатно',
      docs: 'Открыть документацию',
      local: 'Хотите работать локально? Установите CLI →',
      search: { label: 'Найдите открытые проекты DataTug', badge: 'Пока недоступно', placeholder: 'Поиск открытых проектов', button: 'Найти →' },
    },
  },
};
