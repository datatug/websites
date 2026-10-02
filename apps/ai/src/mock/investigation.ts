import type { ProvenanceId } from '@datatug/site-kit/provenance';
import type { FeatureId } from '@datatug/site-kit/features';

/**
 * PREPARED DEMO DATA: the inspectable trace for the hero question. It records
 * actions, decisions and evidence, never model reasoning. Language-neutral:
 * titles, summaries and fact labels live in the locale dictionaries under
 * `trace.steps.<id>` and `trace.facts`; values here are identifiers and numbers.
 */
export type StepId = 'understand' | 'country' | 'sources' | 'mismatch' | 'mapping' | 'join' | 'metric';
export type FactKey =
  | 'table' | 'measure' | 'dimension' | 'field' | 'meaning' | 'values' | 'source' | 'dataset'
  | 'chinook' | 'worldBank' | 'mapping' | 'resolved' | 'exact' | 'manual' | 'path'
  | 'mechanism' | 'rows' | 'formula' | 'tokens' | 'duration';

export interface TraceStep {
  id: StepId;
  /** done = established; attention = something the sources disagree about. */
  state: 'done' | 'attention';
  /** Did a model take part in this step? On the canonical path none does. */
  usedModel: boolean;
  provenance: readonly ProvenanceId[];
  /** Registry feature whose status applies to this step's machinery. */
  feature?: FeatureId;
  /** Evidence rows. A value starting with "@" is a mechanism id, resolved from the dictionary. */
  facts: readonly { k: FactKey; v: string; mono?: boolean }[];
  snippet?: string;
  /** Jump to another island that shows this step in depth. */
  link?: 'meaning' | 'result';
}

/** Real figures of the canonical demo run (datatug-demo-projects/scripts/run-hero-demo.sh). */
export const RUN = { invoices: 412, aliasRows: 24, aliasExact: 21, aliasManual: 3, populationRows: 216, seconds: 4, aiTokens: 0 } as const;

export const TRACE: readonly TraceStep[] = [
  {
    id: 'understand',
    state: 'done',
    usedModel: false,
    provenance: ['schema', 'verified'],
    facts: [
      { k: 'table', v: 'Invoice', mono: true },
      { k: 'rows', v: String(RUN.invoices), mono: true },
      { k: 'measure', v: 'Invoice.Total', mono: true },
      { k: 'dimension', v: 'Invoice.BillingCountry', mono: true },
      { k: 'mechanism', v: '@saved-plan' },
    ],
  },
  {
    id: 'country',
    state: 'done',
    usedModel: false,
    provenance: ['schema', 'confirmed'],
    feature: 'meaninggraph-integration',
    facts: [
      { k: 'field', v: 'Invoice.BillingCountry', mono: true },
      { k: 'meaning', v: 'Geo.Country', mono: true },
      { k: 'values', v: String(RUN.aliasRows), mono: true },
      { k: 'mechanism', v: '@meaninggraph' },
    ],
    link: 'meaning',
  },
  {
    id: 'sources',
    state: 'done',
    usedModel: false,
    provenance: ['declared'],
    feature: 'ovdb-directory',
    facts: [
      { k: 'source', v: 'World Bank' },
      { k: 'dataset', v: 'SP.POP.TOTL · 2025', mono: true },
      { k: 'rows', v: String(RUN.populationRows), mono: true },
      { k: 'mechanism', v: '@directory' },
    ],
  },
  {
    id: 'mismatch',
    state: 'attention',
    usedModel: false,
    provenance: ['verified'],
    facts: [
      { k: 'chinook', v: '"USA"', mono: true },
      { k: 'meaning', v: 'Geo.Country', mono: true },
      { k: 'worldBank', v: '"United States"', mono: true },
    ],
    link: 'meaning',
  },
  {
    id: 'mapping',
    state: 'done',
    usedModel: false,
    provenance: ['verified', 'confirmed'],
    feature: 'project-data-ingitdb',
    facts: [
      { k: 'mapping', v: 'country_aliases', mono: true },
      { k: 'resolved', v: `${RUN.aliasRows} / ${RUN.aliasRows}`, mono: true },
      { k: 'exact', v: String(RUN.aliasExact), mono: true },
      { k: 'manual', v: 'USA, Czech Republic, Netherlands', mono: true },
      { k: 'mechanism', v: '@reference' },
    ],
    link: 'meaning',
  },
  {
    id: 'join',
    state: 'done',
    usedModel: false,
    provenance: ['verified'],
    feature: 'dtql-joins',
    facts: [
      { k: 'path', v: 'Invoice.BillingCountry → country_aliases.alias → population_wb.country', mono: true },
      { k: 'source', v: 'Chinook + World Bank' },
      { k: 'mechanism', v: '@dtql' },
    ],
    snippet: `from Chinook.Invoice as i
join country_aliases as a on a.alias = i.BillingCountry
join population_wb as p on p.country = a.country
group by a.country
select a.country, sum(i.Total) as totalSales, max(p.population) as population`,
  },
  {
    id: 'metric',
    state: 'done',
    usedModel: false,
    provenance: ['verified'],
    facts: [
      { k: 'formula', v: 'totalSales / population × 1,000,000', mono: true },
      { k: 'rows', v: '24', mono: true },
      { k: 'tokens', v: String(RUN.aiTokens), mono: true },
      { k: 'duration', v: `≈ ${RUN.seconds} s`, mono: true },
      { k: 'mechanism', v: '@arithmetic' },
    ],
    link: 'result',
  },
];
