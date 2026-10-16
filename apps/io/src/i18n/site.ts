import type { Locale } from './locale';

export const siteCopy = {
  en: {
    langName: 'English',
    tagline: 'Pull more from your data',
    brandHome: 'DataTug home',
    languageLabel: 'Language',
    navLabel: 'Main navigation',
    mobileNavLabel: 'Mobile navigation',
    menuLabel: 'Open menu',
    signIn: 'Sign in',
    openApp: 'Open app',
    nav: { interfaces: 'Interfaces', formats: 'Open formats', incidentius: 'Incidentius', ecosystem: 'Ecosystem', docs: 'Docs', install: 'Install', github: 'GitHub ↗' },
    footer: {
      dataTug: 'DataTug', resources: 'Resources', ecosystem: 'Ecosystem', legal: 'Legal',
      ways: 'Ways to use', knowledge: 'Knowledge graph', ai: 'AI and DataTug ↗', github: 'GitHub ↗',
      docs: 'Docs', install: 'Install CLI', compare: 'Compare', pricing: 'Pricing', builtWith: 'Built with',
      app: 'datatug.app ↗', privacy: 'Privacy', terms: 'Terms', copyright: 'Open source. Built with care.',
    },
  },
  ru: {
    langName: 'Русский',
    tagline: 'Больше возможностей для ваших данных',
    brandHome: 'На главную DataTug',
    languageLabel: 'Язык',
    navLabel: 'Основная навигация',
    mobileNavLabel: 'Мобильная навигация',
    menuLabel: 'Открыть меню',
    signIn: 'Войти',
    openApp: 'Открыть приложение',
    nav: { interfaces: 'Интерфейсы', formats: 'Открытые форматы', incidentius: 'Incidentius', ecosystem: 'Экосистема', docs: 'Документация', install: 'Установка', github: 'GitHub ↗' },
    footer: {
      dataTug: 'DataTug', resources: 'Материалы', ecosystem: 'Экосистема', legal: 'Правовая информация',
      ways: 'Как работать с DataTug (на английском)', knowledge: 'Граф знаний (на английском)', ai: 'ИИ и DataTug ↗', github: 'GitHub ↗',
      docs: 'Документация', install: 'Установить CLI', compare: 'Сравнение (на английском)', pricing: 'Цены (на английском)', builtWith: 'Технологии',
      app: 'datatug.app ↗', privacy: 'Конфиденциальность (на английском)', terms: 'Условия (на английском)', copyright: 'Открытый исходный код. Сделано с заботой.',
    },
  },
} satisfies Record<Locale, Record<string, unknown>>;

export type SiteCopy = (typeof siteCopy)[Locale];
