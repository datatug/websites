import type { ProvenanceId } from '@datatug/site-kit/provenance';
import { COUNTRY_ROWS, type CountryRow } from '@datatug/site-kit/demo';

/**
 * Data for the "one value across three sources" inspector. The values (Chinook
 * name, alias row, ISO codes, population) are REAL: they come from the recorded
 * demo run in the site kit. The Geo.Country meaning node is a CONCEPT (see
 * features: meaninggraph-integration) and is labelled so on the page.
 */
export type CountryMeaning = CountryRow;

const PICK = ['IRL', 'CAN', 'USA', 'CZE'];
export const MEANING_COUNTRIES: readonly CountryMeaning[] = PICK.map((iso3) => COUNTRY_ROWS.find((r) => r.iso3 === iso3)!);

export const MEANING_PATH = { sourceField: 'Invoice.BillingCountry', meaning: 'Geo.Country' } as const;

export type MeaningNodeId = 'source' | 'meaning' | 'alias' | 'iso' | 'worldbank';
export const MEANING_NODES: readonly MeaningNodeId[] = ['source', 'meaning', 'alias', 'iso', 'worldbank'];
/** Nodes that are not real yet. */
export const CONCEPT_NODES: readonly MeaningNodeId[] = ['meaning'];

/**
 * Evidence lines per node (text lives in the locale dictionaries under meaning.evidence).
 * The alias node's line depends on the country (exact vs matched by hand), see aliasEvidence().
 */
export const MEANING_EVIDENCE: Record<Exclude<MeaningNodeId, 'alias'>, readonly { key: string; prov: ProvenanceId }[]> = {
  source: [
    { key: 'storedAsText', prov: 'schema' },
    { key: 'distinct', prov: 'verified' },
  ],
  meaning: [{ key: 'conceptMeaning', prov: 'hypothesis' }],
  iso: [{ key: 'isoStandard', prov: 'declared' }],
  worldbank: [
    { key: 'seriesDeclared', prov: 'declared' },
    { key: 'joinedOnKey', prov: 'verified' },
  ],
};

export const aliasEvidence = (c: CountryMeaning): { key: string; prov: ProvenanceId }[] =>
  c.match === 'manual' ? [{ key: 'aliasManual', prov: 'confirmed' }] : [{ key: 'aliasExact', prov: 'verified' }];

export const provenanceOf = (n: MeaningNodeId, c: CountryMeaning): ProvenanceId[] => {
  const lines = n === 'alias' ? aliasEvidence(c) : MEANING_EVIDENCE[n];
  return [...new Set(lines.map((l) => l.prov))];
};
