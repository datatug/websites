/**
 * Language-neutral data behind the CONCEPT and ILLUSTRATIVE visuals (each is
 * labelled so on the page). Words around these values live in the dictionaries.
 */
import { COUNTRY_ROWS } from '@datatug/site-kit/demo';

/** Learn card: the relationship the concept card "noticed". The count is the real number of alias rows. */
export const LEARN = { relation: 'Invoice.BillingCountry → Geo.Country', checked: COUNTRY_ROWS.length } as const;

/** Provenance example card. */
export const PROVENANCE_EXAMPLE = { relation: 'orders.customer_ref → customers.id' } as const;

/**
 * Decision example: candidate tables for the hero question, in the order a
 * decision model would rank them. Relative weights are ILLUSTRATIVE and are
 * drawn as bars without numbers.
 */
export const JEV_CANDIDATES: readonly { table: string; weight: number; chosen?: boolean }[] = [
  { table: 'Invoice', weight: 1, chosen: true },
  { table: 'InvoiceLine', weight: 0.82 },
  { table: 'Customer', weight: 0.64 },
  { table: 'Track', weight: 0.4 },
  { table: 'Album', weight: 0.22 },
];

/** Terminal and web hand-off illustration. */
export const SESSION = { name: 'chinook-countries', prompt: 'datatug' } as const;

/** The country the UIBubbles concept chat asks about. */
export const BUBBLE_COUNTRY = COUNTRY_ROWS.find((r) => r.iso3 === 'IRL')!;

/** The real alias rows shown in "Some knowledge is data": the three matched by hand, and one exact match. */
export const ALIAS_SAMPLE = [...COUNTRY_ROWS.filter((r) => r.match === 'manual').sort((a, b) => a.country.localeCompare(b.country)), COUNTRY_ROWS.find((r) => r.iso3 === 'IRL')!];

/** The alias record as the file stored in Git (demo-project-1/data/geo/country_aliases/$records/usa.json). */
export const ALIAS_FILE = {
  path: 'data/geo/country_aliases/$records/usa.json',
  json: `{
  "alias": "USA",
  "country": "us",
  "source": "chinook-database Invoice.BillingCountry; manual match: Chinook spells it 'USA'; countries.names.en is 'United States'"
}`,
} as const;
