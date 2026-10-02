/**
 * The three observations behind the "What can you say about this data?"
 * follow-up. Every number and every country they mention is COMPUTED from the
 * result rows (nothing is typed by hand); the dictionaries only supply the
 * sentence around the placeholders. The feature itself (data-observations) is
 * in development, so the answer is labelled a prototype on the page.
 */
import type { CountryRow } from '@datatug/site-kit/demo';

const perMillion = (r: Pick<CountryRow, 'sales' | 'population'>): number => (r.sales / r.population) * 1_000_000;

export type ObservationId = 'usa' | 'leaders' | 'small';

export interface Observation {
  id: ObservationId;
  /** ISO3 ids of the rows the observation rests on (the grid's row ids). */
  rows: string[];
  /** Numbers for the sentence. */
  vars: Record<string, number>;
  /** ISO3 ids of countries the sentence names, by placeholder (the page localizes the names). */
  names: Record<string, string>;
}

/** "Small" in the third observation: fewer than this many million people. */
export const SMALL_LIMIT_MILLION = 11;

export function observations(rows: readonly CountryRow[]): Observation[] {
  const ranked = [...rows].sort((a, b) => perMillion(b) - perMillion(a));
  const byTotal = [...rows].sort((a, b) => b.sales - a.sales);
  const biggest = byTotal[0];
  const [first, second] = ranked;
  const top10 = ranked.slice(0, 10);
  const small = top10.filter((r) => r.population < SMALL_LIMIT_MILLION * 1e6);
  const exceptions = top10.filter((r) => r.population >= SMALL_LIMIT_MILLION * 1e6);
  return [
    {
      id: 'usa',
      rows: [biggest.iso3],
      vars: { sales: biggest.sales, pm: perMillion(biggest), rank: ranked.indexOf(biggest) + 1, total: rows.length },
      names: { name: biggest.iso3 },
    },
    { id: 'leaders', rows: [first.iso3, second.iso3], vars: { a: perMillion(first), b: perMillion(second) }, names: { first: first.iso3, second: second.iso3 } },
    {
      id: 'small',
      rows: top10.map((r) => r.iso3),
      vars: { n: small.length, limit: SMALL_LIMIT_MILLION, pop: exceptions[0] ? exceptions[0].population / 1e6 : 0, exceptions: exceptions.length },
      names: exceptions[0] ? { exception: exceptions[0].iso3 } : {},
    },
  ];
}
