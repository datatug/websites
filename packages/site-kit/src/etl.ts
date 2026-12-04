/**
 * ETL across the DataTug sites (founder 2026-12-03): each site has its own ETL landing with its own angle, and they all
 * link to one another and to the three OpenFlange pages. What is shared lives here, once:
 *
 *   - the addresses of the six pages (three DataTug, three OpenFlange) and of the sources the copy cites;
 *   - the words every landing shows the same way: the "ETL across the ecosystem" strip and the labels of the flow diagram
 *     (components/EtlFlow.astro), in English and Russian, the two languages the landings ship in;
 *   - the shape of a landing's own copy (`EtlLandingCopy`), which components/EtlLanding.astro renders.
 *
 * The honesty contract. The runner, the `builtin:datatug/query` source and pipeline datasets are the registry's `etl-pipelines`:
 * available, released in DataTug CLI v0.162.0 (2026-12-04, datatug/datatug-cli#657), from the command line and the local server API.
 * The visual designer is `pipeline-designer` (in development: a draft pull request, datatug/datatug-apps#738), so nothing here says
 * a pipeline can be drawn in DataTug today. A landing shows a status only through the registry (features.ts), never by hand. The OpenFlange tool
 * is an experimental pre-release, openflange-go v0.0.2 (2026-12-04), that implements the draft v0.1 specifications: the copy keeps the tool's
 * version (0.0.2) and the specifications' version (v0.1) apart, and the commands shown are the ones openflange-go documents (init, validate,
 * test, run, inspect).
 *
 * The three OpenFlange `/etl/` pages are live (each answered 200 on 2026-12-04).
 */
import type { FeatureId } from './features';
import { DOORS } from './ecosystem.ts';

/** The languages the ETL landings exist in. Every other language of a site gets the English page, marked as English. */
export const ETL_LOCALES = ['en', 'ru'] as const;
export type EtlLocale = (typeof ETL_LOCALES)[number];
export const isEtlLocale = (locale: string): locale is EtlLocale => (ETL_LOCALES as readonly string[]).includes(locale);

export type EtlSite = 'app' | 'ai' | 'io';
export type EtlPlace = EtlSite | 'org' | 'com' | 'dev';

/** The path of a site's ETL landing in a language: datatug.ai keeps English at the root, the other two prefix every language. */
export function etlPath(site: EtlSite, locale: string): string {
  const code = isEtlLocale(locale) ? locale : 'en';
  if (site === 'ai') return code === 'en' ? '/etl/' : `/${code}/etl/`;
  return `/${code}/etl/`;
}

/** The full address of a site's ETL landing in a language. */
export function etlUrl(site: EtlSite, locale: string): string {
  return `${DOORS[site]}${etlPath(site, locale)}`;
}

export const OPENFLANGE = {
  /** the open standard */
  org: 'https://openflange.org/',
  /** the directory of building blocks */
  com: 'https://openflange.com/',
  /** the developer platform */
  dev: 'https://openflange.dev/',
  orgEtl: 'https://openflange.org/etl/',
  comEtl: 'https://openflange.com/etl/',
  devEtl: 'https://openflange.dev/etl/',
  /** the specifications as one plain-text index for agents */
  llms: 'https://openflange.org/llms.txt',
  /** the Go reference implementation: SDK, runner and the `openflange` command (public, Apache-2.0, checked 2026-12-03) */
  goRepo: 'https://github.com/openflange/openflange-go',
  /** the tool's latest tagged release: v0.0.2, an experimental pre-release (published 2026-12-04; v0.0.1 was the first, 2026-12-03) */
  goRelease: 'https://github.com/openflange/openflange-go/releases/tag/v0.0.2',
  specRepo: 'https://github.com/openflange/spec',
} as const;

/** The openflange tool version the pages install and the ETL example on datatug.ai runs with (apps/ai/tests/unit/etl-example.test.mjs). */
export const OPENFLANGE_TOOL_VERSION = 'v0.0.2';

export const ETL_SOURCES = {
  /** TugQL pipes: a proposed extension, in development, not part of the published TugQL specification */
  tugqlPipes: 'https://tugql.org/docs/pipes/',
  /** the pull request of the runner: `datatug pipe` and `datatug pipeline`, pipeline datasets; merged 2026-12-04 */
  cliPr: 'https://github.com/datatug/datatug-cli/pull/657',
  /** the release the `etl-pipelines` status rests on: DataTug CLI v0.162.0 (2026-12-04), the first with the pipeline runner */
  cliRelease: 'https://github.com/datatug/datatug-cli/releases/tag/v0.162.0',
  /** project storage of OpenFlange pipes and pipelines: MERGED 2026-12-03 and released in the datatug-core library v0.145.0 (nothing a user runs on its own) */
  corePr: 'https://github.com/datatug/datatug-core/pull/469',
  coreRelease: 'https://github.com/datatug/datatug-core/releases/tag/v0.145.0',
  /** the draft pull request the `pipeline-designer` status rests on: the visual designer in the DataTug app */
  designerPr: 'https://github.com/datatug/datatug-apps/pull/738',
  cliRepo: 'https://github.com/datatug/datatug-cli',
  aiPlugin: 'https://github.com/datatug/ai-plugin',
  aiMarketplace: 'https://github.com/datatug/ai-marketplace',
} as const;

/** Where a card of the ecosystem strip leads, from a page in a given language. */
export function etlPlaceHref(place: EtlPlace, locale: string): string {
  if (place === 'org') return OPENFLANGE.orgEtl;
  if (place === 'com') return OPENFLANGE.comEtl;
  if (place === 'dev') return OPENFLANGE.devEtl;
  return etlUrl(place, locale);
}

export const ETL_PLACES: readonly EtlPlace[] = ['app', 'ai', 'io', 'org', 'com', 'dev'];

/** The nodes of the flow diagram, in reading order. `tech` is a product or language name and is never translated. */
export const ETL_FLOW_NODES = [
  { id: 'customers', phase: 'extract', tech: 'PostgreSQL' },
  { id: 'orders', phase: 'extract', tech: 'CSV' },
  { id: 'clean', phase: 'transform', tech: 'Starlark' },
  { id: 'join', phase: 'transform', tech: 'SQL' },
  { id: 'aggregate', phase: 'transform', tech: 'SQL' },
  { id: 'dataset', phase: 'load', tech: 'DuckDB' },
] as const;
export type EtlFlowNodeId = (typeof ETL_FLOW_NODES)[number]['id'];
export type EtlPhase = 'extract' | 'transform' | 'load';

export interface EtlShared {
  /** the mark on a figure that is a drawing of intent, not the product */
  sketch: string;
  flow: {
    /** the diagram's accessible name */
    title: string;
    /** the diagram read aloud: every node and where its output goes */
    desc: string;
    phases: Record<EtlPhase, { label: string; hint: string }>;
    nodes: Record<EtlFlowNodeId, string>;
  };
  ecosystem: {
    title: string;
    lede: string;
    here: string;
    groups: { datatug: string; openflange: string };
    places: Record<EtlPlace, { name: string; title: string; text: string }>;
  };
}

const en: EtlShared = {
  sketch: 'Design sketch',
  flow: {
    title: 'An ETL pipeline as a flow: extract, transform, load',
    desc: 'Two sources are extracted: customers from PostgreSQL and orders from a CSV export. Customers go through a Starlark pipe that cleans emails. A SQL pipe joins the cleaned customers with the orders, and a second SQL pipe totals revenue per customer. The result is loaded as the dataset customer-revenue in DuckDB.',
    phases: {
      extract: { label: 'Extract', hint: 'Your databases as sources' },
      transform: { label: 'Transform', hint: 'Pipes in any language' },
      load: { label: 'Load', hint: 'Materialise as a dataset' },
    },
    nodes: {
      customers: 'customers',
      orders: 'orders.csv',
      clean: 'Clean emails',
      join: 'Join with orders',
      aggregate: 'Revenue per customer',
      dataset: 'customer-revenue',
    },
  },
  ecosystem: {
    title: 'ETL across the ecosystem',
    lede: 'One open standard, several ways in. Each page tells the same story from its own side.',
    here: 'You are here',
    groups: { datatug: 'DataTug: build and run', openflange: 'OpenFlange: the standard and its tools' },
    places: {
      app: { name: 'DataTug.app', title: 'Visual builder and runner', text: 'Run pipelines with your databases as sources; the visual designer is in development.' },
      ai: { name: 'DataTug.ai', title: 'ETL with your AI agent', text: 'Your agent writes the pipes; free tools check what it wrote.' },
      io: { name: 'DataTug.io', title: 'ETL from the terminal, in Git', text: 'Pipelines as plain files in your project, run with one command.' },
      org: { name: 'OpenFlange.org', title: 'The open standard', text: 'The specification of pipes and pipelines that every tool here follows.' },
      com: { name: 'OpenFlange.com', title: 'Building blocks directory', text: 'Find ready-made pipes to extract, transform and load.' },
      dev: { name: 'OpenFlange.dev', title: 'Developer platform', text: 'Write, test and publish your own pipes.' },
    },
  },
};

const ru: EtlShared = {
  sketch: 'Эскиз',
  flow: {
    title: 'ETL-конвейер как поток: извлечение, преобразование, загрузка',
    desc: 'Извлекаются два источника: клиенты из PostgreSQL и заказы из выгрузки CSV. Клиенты проходят через блок на Starlark, который приводит адреса почты в порядок. Блок на SQL соединяет клиентов с заказами, второй блок на SQL считает выручку по каждому клиенту. Результат загружается как набор данных customer-revenue в DuckDB.',
    phases: {
      extract: { label: 'Извлечение', hint: 'Ваши базы данных как источники' },
      transform: { label: 'Преобразование', hint: 'Блоки на любом языке' },
      load: { label: 'Загрузка', hint: 'Результат как набор данных' },
    },
    nodes: {
      customers: 'customers',
      orders: 'orders.csv',
      clean: 'Очистка адресов',
      join: 'Соединение с заказами',
      aggregate: 'Выручка по клиентам',
      dataset: 'customer-revenue',
    },
  },
  ecosystem: {
    title: 'ETL во всей экосистеме',
    lede: 'Один открытый стандарт и несколько входов. Каждая страница рассказывает ту же историю со своей стороны.',
    here: 'Вы здесь',
    groups: { datatug: 'DataTug: собрать и запустить', openflange: 'OpenFlange: стандарт и его инструменты' },
    places: {
      app: { name: 'DataTug.app', title: 'Визуальный конструктор и запуск', text: 'Запуск конвейеров на ваших базах данных; визуальный конструктор в разработке.' },
      ai: { name: 'DataTug.ai', title: 'ETL вместе с ИИ-агентом', text: 'Агент пишет блоки, бесплатные инструменты проверяют написанное.' },
      io: { name: 'DataTug.io', title: 'ETL из терминала и в Git', text: 'Конвейеры — обычные файлы проекта, запуск одной командой.' },
      org: { name: 'OpenFlange.org', title: 'Открытый стандарт', text: 'Спецификация блоков и конвейеров, которой следуют все эти инструменты.' },
      com: { name: 'OpenFlange.com', title: 'Каталог готовых блоков', text: 'Готовые блоки для извлечения, преобразования и загрузки.' },
      dev: { name: 'OpenFlange.dev', title: 'Платформа для разработчиков', text: 'Пишите, тестируйте и публикуйте свои блоки.' },
    },
  },
};

const SHARED: Record<EtlLocale, EtlShared> = { en, ru };

/** The shared words of the ETL landings in a language (English for a language the landings do not ship in). */
export function etlShared(locale: string): EtlShared {
  return SHARED[isEtlLocale(locale) ? locale : 'en'];
}

/* ---------- the shape of one landing's own copy ---------- */

/** A status line: the registry's feature decides the pill; the text says what the thing is. */
export interface EtlStatusRow { feature: FeatureId; text: string }

export interface EtlAction { label: string; href: string; /** the destination is another site or the app */ external?: boolean }

interface SectionBase { id: string; title: string; lede?: string }
export type EtlSection =
  /** paragraphs of running text */
  | (SectionBase & { kind: 'prose'; paragraphs: readonly string[] })
  /** the flow diagram with the three phases explained under it */
  | (SectionBase & { kind: 'flow'; caption: string; steps: readonly { phase: EtlPhase; title: string; text: string }[] })
  /** a grid of cards; a card may carry a registry status */
  | (SectionBase & { kind: 'cards'; cards: readonly { title: string; text: string; feature?: FeatureId }[] })
  /** numbered steps, each with an optional block of code or file content under it */
  | (SectionBase & { kind: 'steps'; feature?: FeatureId; note?: string; steps: readonly { label: string; title: string; text?: string; code?: string; codeLabel?: string }[] })
  /** what the product is not */
  | (SectionBase & { kind: 'not'; items: readonly { title: string; text: string }[] });

/**
 * One landing's copy. In every prose string, text between backticks is code and `[words](address)` is a link; nothing else is
 * interpreted (`etlRich`).
 */
export interface EtlLandingCopy {
  meta: { title: string; description: string };
  eyebrow: string;
  /** the headline, and the part of it set in the accent colour */
  title: string;
  accent: string;
  lede: string;
  status: { title: string; rows: readonly EtlStatusRow[]; note: string };
  actions: readonly EtlAction[];
  sections: readonly EtlSection[];
  closing: { title: string; text: string; actions: readonly EtlAction[] };
}

export type EtlRichPart = { kind: 'text' | 'code'; text: string } | { kind: 'link'; text: string; href: string };

/** Split a prose string into text, `code` and [link](address) parts. */
export function etlRich(source: string): EtlRichPart[] {
  const parts: EtlRichPart[] = [];
  // Link text holds no bracket and an address no parenthesis, so no part of the pattern can match the same characters two ways (no backtracking blow-up).
  const pattern = /`([^`]+)`|\[([^[\]]+)\]\(([^()\s]+)\)/g;
  let last = 0;
  for (const m of source.matchAll(pattern)) {
    if (m.index > last) parts.push({ kind: 'text', text: source.slice(last, m.index) });
    if (m[1] !== undefined) parts.push({ kind: 'code', text: m[1] });
    else parts.push({ kind: 'link', text: m[2], href: m[3] });
    last = m.index + m[0].length;
  }
  if (last < source.length) parts.push({ kind: 'text', text: source.slice(last) });
  return parts;
}

/** Every address a landing's copy links to, for the tests that check them. */
export function etlCopyLinks(copy: EtlLandingCopy): string[] {
  const strings: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === 'string') strings.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  walk(copy);
  return strings.flatMap((s) => etlRich(s).flatMap((p) => (p.kind === 'link' ? [p.href] : [])));
}
