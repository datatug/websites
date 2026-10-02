import type { ProvenanceId } from '@datatug/site-kit/provenance';
import type { FeatureId } from '@datatug/site-kit/features';
import { HERO_RUN, COUNTRY_ROWS } from '@datatug/site-kit/demo';

/**
 * The investigation trace for the hero question, in two honest halves.
 *
 * REAL_RUN is what actually happened: the DataTug CLI executed one saved DTQL
 * query (figures and log lines come from the recorded run in the site kit).
 *
 * TARGET_TRACE is a PROTOTYPE of the investigation DataTug.app will show. Each
 * step says whether it `happened` in the real run or is target behaviour, and
 * names the registry feature whose status applies; the page prints both on the
 * step itself, visible without expanding it. Nothing invented may be marked as
 * having happened.
 *
 * Language-neutral: titles, summaries and labels live in the locale
 * dictionaries under `trace`; values here are identifiers and numbers.
 */
const C = HERO_RUN.counts;
const manual = COUNTRY_ROWS.filter((r) => r.match === 'manual');
const usa = COUNTRY_ROWS.find((r) => r.iso3 === 'USA')!;

export const REAL_RUN = {
  command: `datatug query run sales/chinook-sales-per-capita`,
  script: HERO_RUN.source.command,
  log: HERO_RUN.log,
  repository: HERO_RUN.source.repository.replace('https://github.com/', ''),
  repositoryUrl: HERO_RUN.source.repository,
  commit: HERO_RUN.source.commit.slice(0, 7),
  cliVersion: HERO_RUN.source.tools.datatug,
  facts: [
    { k: 'invoices', v: C.invoices },
    { k: 'aliases', v: C.aliases },
    { k: 'exact', v: C.aliasesExact },
    { k: 'manual', v: C.aliasesManual },
    { k: 'population', v: C.populationRecords },
    { k: 'rows', v: C.resultRows },
    { k: 'tokens', v: C.aiTokens },
  ],
  feature: 'dtql-joins' as FeatureId,
} as const;

/** The sources the query joins: Chinook invoices, the alias table, the population snapshot. */
export const SOURCES_JOINED = 3;

export type StepId = 'understand' | 'country' | 'sources' | 'mismatch' | 'mapping' | 'join' | 'metric';
export type FactKey =
  | 'table' | 'measure' | 'dimension' | 'field' | 'meaning' | 'values' | 'source' | 'dataset'
  | 'chinook' | 'isoKey' | 'isoName' | 'mapping' | 'resolved' | 'exact' | 'manual' | 'path'
  | 'mechanism' | 'rows' | 'formula' | 'tokens';

export interface TraceStep {
  id: StepId;
  /** true: this happened in the real run. false: target behaviour, not built yet. */
  happened: boolean;
  /** done = established; attention = something the sources disagree about. */
  state: 'done' | 'attention';
  provenance: readonly ProvenanceId[];
  /** Registry feature whose status applies to this step's machinery. */
  feature?: FeatureId;
  /**
   * Evidence rows. "@x" is a mechanism id and "~x" a source name, both resolved
   * from the dictionary (trace.mechanisms / trace.sources).
   */
  facts: readonly { k: FactKey; v: string; mono?: boolean }[];
  snippet?: string;
  /** Jump to another island that shows this step in depth. */
  link?: 'meaning' | 'result';
}

/** The join of the saved query, verbatim from chinook-sales-per-capita.query.dtql. */
const DTQL = `from:
  database: chinook
  name: Invoice
  alias: i
  joins:
    - from:
        database: geo
        name: country_aliases
        alias: a
        joins:
          - from: {database: geo, name: population_wb, alias: p}
            on: [{left: {field: country, source: a}, op: '==', right: {field: country, source: p}}]
      on: [{left: {field: BillingCountry, source: i}, op: '==', right: {field: alias, source: a}}]`;

export const TARGET_TRACE: readonly TraceStep[] = [
  {
    id: 'understand',
    happened: false,
    state: 'done',
    provenance: ['schema', 'ai'],
    feature: 'jev-decisions',
    facts: [
      { k: 'table', v: 'Invoice', mono: true },
      { k: 'rows', v: String(C.invoices), mono: true },
      { k: 'measure', v: 'Invoice.Total', mono: true },
      { k: 'dimension', v: 'Invoice.BillingCountry', mono: true },
      { k: 'mechanism', v: '@jev' },
    ],
  },
  {
    id: 'country',
    happened: false,
    state: 'done',
    provenance: ['declared'],
    feature: 'meaninggraph-integration',
    facts: [
      { k: 'field', v: 'Invoice.BillingCountry', mono: true },
      { k: 'meaning', v: 'Geo.Country', mono: true },
      { k: 'values', v: String(C.aliases), mono: true },
      { k: 'mechanism', v: '@meaninggraph' },
    ],
    link: 'meaning',
  },
  {
    id: 'sources',
    happened: false,
    state: 'done',
    provenance: ['declared'],
    feature: 'ovdb-directory',
    facts: [
      { k: 'source', v: '~worldBank' },
      { k: 'dataset', v: `SP.POP.TOTL · ${COUNTRY_ROWS[0].populationYear}`, mono: true },
      { k: 'rows', v: String(C.populationRecords), mono: true },
      { k: 'mechanism', v: '@directory' },
    ],
  },
  {
    id: 'mismatch',
    happened: true,
    state: 'attention',
    provenance: ['verified'],
    facts: [
      { k: 'chinook', v: `"${usa.country}"`, mono: true },
      { k: 'isoKey', v: usa.key, mono: true },
      { k: 'isoName', v: `"${usa.isoName}"`, mono: true },
      { k: 'mechanism', v: '@compare' },
    ],
    link: 'meaning',
  },
  {
    id: 'mapping',
    happened: true,
    state: 'done',
    provenance: ['verified', 'confirmed'],
    feature: 'project-data-ingitdb',
    facts: [
      { k: 'mapping', v: 'country_aliases', mono: true },
      { k: 'resolved', v: `${C.aliases} / ${C.aliases}`, mono: true },
      { k: 'exact', v: String(C.aliasesExact), mono: true },
      { k: 'manual', v: manual.map((r) => r.country).sort().join(', '), mono: true },
      { k: 'mechanism', v: '@reference' },
    ],
    link: 'meaning',
  },
  {
    id: 'join',
    happened: true,
    state: 'done',
    provenance: ['verified'],
    feature: 'dtql-joins',
    facts: [
      { k: 'path', v: 'Invoice.BillingCountry → country_aliases.alias → population_wb.country', mono: true },
      { k: 'source', v: '~chinookAndWorldBank' },
      { k: 'mechanism', v: '@dtql' },
    ],
    snippet: DTQL,
  },
  {
    id: 'metric',
    happened: true,
    state: 'done',
    provenance: ['verified'],
    facts: [
      { k: 'formula', v: 'sum(Total) / population * 1000000', mono: true },
      { k: 'rows', v: String(C.resultRows), mono: true },
      { k: 'tokens', v: String(C.aiTokens), mono: true },
      { k: 'mechanism', v: '@arithmetic' },
    ],
    link: 'result',
  },
];
