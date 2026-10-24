import type { Locale } from './locale';

export const aiCopy = {
  en: {
    title: 'AI', description: 'DataTug for AI agents and AI coding assistants — deterministic execution under intelligent intent.',
    eyebrow: 'AI', headline: 'Let AI work with your data, safely.',
    lede: 'AI decides intent; DataTug executes deterministically. Built for autonomous agents and AI coding assistants alike, with stable contracts the model can rely on.',
    whyTitle: 'Why an AI surface, specifically?',
    why: 'LLMs are excellent at choosing what should happen. They are unreliable at producing free-form SQL that runs safely against production data. DataTug closes that gap with a structured command layer the model calls instead.',
    waysTitle: 'Three ways to work with DataTug and AI', waysAria: 'Three ways to work with DataTug and AI',
    statusesLabel: 'Feature status',
    ways: [
      { title: 'In your browser', text: 'Explore projects, inspect data, build queries, and chat with AI in the hosted DataTug app. Browser chat can use your own provider key or managed AI, depending on the configured path.', first: 'Open DataTug.app', label: 'Start with' },
      { title: 'In your terminal', text: 'Use the interactive TUI, chat about your data in plain words, or run repeatable commands in scripts and pipelines. The browser and terminal chat paths can hand a session across surfaces.', first: 'datatug chat', label: 'Start with' },
      { title: 'Integrated into your AI agent', text: 'Claude Code skills support project setup, discovery, schema scans, and validation. The local MCP server exposes project discovery, schemas, and saved SQL queries. Explore saved SQLite results as tables and records, sort and page rows, and rerun queries with parameters in the MCP Apps explorer developer preview. Tested with the contributor reference host; see the MCP guide for supported scope.', first: '/plugin marketplace add sneat-co/ai-marketplace', label: 'Start with' },
    ],
    openApp: 'Open DataTug.app ↗', terminalGuide: 'Read the terminal app guide →', skillsGuide: 'Claude Code integration guide →', mcpGuide: 'MCP setup guide →',
    seeAi: 'See the three ways in action on DataTug.ai →', installSkills: 'Install the skills plugin', integrations: 'Integrations',
    featuresTitle: 'AI features inside those paths', features: 'DataTug chat is available in the browser and terminal. The query builder and schema discovery can grow to include AI-suggested joins, table explanations, and proposed queries; these capabilities are planned.',
    plannedLabel: 'Planned AI feature status', sessionHandoff: 'Carry an AI chat session between browser and terminal',
    compareTitle: 'vs SQL assistants and AI chat DB tools', comparisons: [
      'No free-form SQL execution. Structured commands with typed parameters.',
      'Deterministic: same call, same result. No model temperature in the execution path.',
      'Safe by construction: snapshots, dry-runs, and cross-DB diffs as primitives.',
      'Observable: machine-parseable output, stable exit codes, explicit errors.',
    ], compare: 'Full comparison →',
  },
  ru: {
    title: 'ИИ', description: 'DataTug для ИИ-агентов и помощников разработчика: модель определяет намерение, а DataTug выполняет команды предсказуемо.',
    eyebrow: 'ИИ', headline: 'Безопасная работа ИИ с вашими данными.',
    lede: 'ИИ определяет намерение, а DataTug выполняет его детерминированно. Платформа подходит для автономных агентов и помощников разработчика и опирается на стабильные контракты.',
    whyTitle: 'Зачем нужен отдельный путь для ИИ?',
    why: 'Языковые модели хорошо выбирают, что нужно сделать, но могут ошибаться при создании произвольного SQL для рабочей базы. DataTug закрывает этот разрыв структурированным набором команд, который вызывает модель.',
    waysTitle: 'Три способа работать с DataTug и ИИ', waysAria: 'Три способа работать с DataTug и ИИ',
    statusesLabel: 'Статус возможностей',
    ways: [
      { title: 'В браузере', text: 'Исследуйте проекты и данные, собирайте запросы и общайтесь с ИИ в облачном приложении DataTug. Для браузерного чата можно использовать собственный ключ провайдера или управляемую модель — в зависимости от настроек.', first: 'Открыть DataTug.app', label: 'Начать с' },
      { title: 'В терминале', text: 'Работайте в интерактивном TUI, задавайте вопросы о данных обычными словами или запускайте повторяемые команды в скриптах и пайплайнах. Сессию ИИ-чата можно передавать между браузером и терминалом.', first: 'datatug chat', label: 'Начать с' },
      { title: 'Внутри ИИ-агента', text: 'Навыки Claude Code помогают настроить проект, изучить схемы, выполнить сканирование и проверить запросы. Локальный MCP-сервер предоставляет проекты, схемы и сохранённые SQL-запросы. Предварительная версия обозревателя MCP Apps показывает результаты SQLite в таблицах и записях, поддерживает сортировку, страницы и повторный запуск с параметрами. Проверена с эталонным клиентом для разработчиков; поддерживаемые возможности описаны в руководстве MCP.', first: '/plugin marketplace add sneat-co/ai-marketplace', label: 'Начать с' },
    ],
    openApp: 'Открыть DataTug.app ↗', terminalGuide: 'Руководство по терминальному приложению →', skillsGuide: 'Интеграция с Claude Code →', mcpGuide: 'Настройка MCP →',
    seeAi: 'Посмотреть примеры трёх способов на DataTug.ai →', installSkills: 'Установить плагин навыков', integrations: 'Интеграции (на английском)',
    featuresTitle: 'Функции ИИ внутри этих путей', features: 'ИИ-чат доступен в браузере и терминале. В будущем конструктор запросов и исследование схем могут получить подсказки связей, объяснения таблиц и варианты запросов; эти возможности запланированы.',
    plannedLabel: 'Статус запланированных функций ИИ', sessionHandoff: 'Передача сессии ИИ-чата между браузером и терминалом',
    compareTitle: 'Сравнение с SQL-помощниками и ИИ-чатами для баз данных', comparisons: [
      'Без выполнения произвольного SQL: структурированные команды и типизированные параметры.',
      'Детерминированное выполнение: одинаковый вызов даёт одинаковый результат; температура модели не влияет на выполнение.',
      'Безопасность заложена в основы: снимки, пробные запуски и сравнение баз данных.',
      'Результат можно проверить: машиночитаемый вывод, стабильные коды завершения и явные ошибки.',
    ], compare: 'Полное сравнение (на английском) →',
  },
} satisfies Record<Locale, object>;
