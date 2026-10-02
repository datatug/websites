import type { ProvenanceId } from '@datatug/site-kit/provenance';

/**
 * PREPARED DEMO DATA for the MeaningGraph inspector: one country value followed
 * across sources. The alias table and the exact/manual split are real facts of
 * the demo run (24 alias rows: 21 match the ISO country name exactly, 3 were
 * matched by hand: USA, Czech Republic, Netherlands). The MeaningGraph node
 * itself is a concept (see features: meaninggraph-integration).
 */
export interface CountryMeaning {
  /** The value as Chinook stores it (Invoice.BillingCountry) and as the alias row spells it. */
  chinook: string;
  /** ISO 3166 codes, which MeaningGraph knows for Geo.Country. */
  iso2: string;
  iso3: string;
  /** The ISO country name the World Bank series uses (population_wb.country). */
  isoName: string;
  /** SP.POP.TOTL 2025. */
  population: number;
  /** The alias had to be matched by hand because the names differ. */
  manual: boolean;
}

export const MEANING_COUNTRIES: readonly CountryMeaning[] = [
  { chinook: 'Ireland', iso2: 'IE', iso3: 'IRL', isoName: 'Ireland', population: 5484367, manual: false },
  { chinook: 'Canada', iso2: 'CA', iso3: 'CAN', isoName: 'Canada', population: 41651653, manual: false },
  { chinook: 'USA', iso2: 'US', iso3: 'USA', isoName: 'United States', population: 341784857, manual: true },
  { chinook: 'Czech Republic', iso2: 'CZ', iso3: 'CZE', isoName: 'Czechia', population: 10886878, manual: true },
];

export const MEANING_PATH = {
  sourceField: 'Invoice.BillingCountry',
  meaning: 'Geo.Country',
  aliasTable: 'country_aliases.alias',
  populationTable: 'population_wb.country',
  populationSeries: 'SP.POP.TOTL',
} as const;

export type MeaningNodeId = 'source' | 'meaning' | 'alias' | 'iso' | 'worldbank';
export const MEANING_NODES: readonly MeaningNodeId[] = ['source', 'meaning', 'alias', 'iso', 'worldbank'];

/**
 * Evidence lines per node (text lives in the locale dictionaries under meaning.evidence).
 * The alias node's line depends on the country (exact vs matched by hand), see aliasEvidence().
 */
export const MEANING_EVIDENCE: Record<Exclude<MeaningNodeId, 'alias'>, readonly { key: string; prov: ProvenanceId }[]> = {
  source: [
    { key: 'storedAsText', prov: 'schema' },
    { key: 'distinct', prov: 'verified' },
  ],
  meaning: [
    { key: 'declaredMeaning', prov: 'confirmed' },
    { key: 'observedUse', prov: 'observed' },
  ],
  iso: [{ key: 'isoStandard', prov: 'declared' }],
  worldbank: [
    { key: 'seriesDeclared', prov: 'declared' },
    { key: 'joinedOnName', prov: 'verified' },
  ],
};

export const aliasEvidence = (c: CountryMeaning): { key: string; prov: ProvenanceId }[] =>
  c.manual
    ? [{ key: 'aliasManual', prov: 'confirmed' }]
    : [
        { key: 'aliasExact', prov: 'verified' },
      ];

export const provenanceOf = (n: MeaningNodeId, c: CountryMeaning): ProvenanceId[] => {
  const lines = n === 'alias' ? aliasEvidence(c) : MEANING_EVIDENCE[n];
  return [...new Set(lines.map((l) => l.prov))];
};
