/**
 * The three grounded observations behind the "What can you say about this data?"
 * follow-up. Each is tied to the result rows it is computed from; the numbers in
 * the text are derived from the snapshot, never typed by hand. Prepared: the
 * product feature (data-observations) is in development.
 */
import type { CountryRow } from './results';

const perMillion = (r: Pick<CountryRow, 'sales' | 'population'>): number => (r.sales / r.population) * 1_000_000;

export type ObservationId = 'usa' | 'leaders' | 'europe';

export interface Observation {
  id: ObservationId;
  /** ISO3 ids of the rows the observation rests on (the grid's row ids). */
  rows: string[];
  vars: Record<string, number>;
}

const EUROPE_UNDER_11M = new Set(['IRL', 'CZE', 'FIN', 'PRT', 'NOR', 'DNK', 'HUN', 'AUT', 'SWE']);

export function observations(rows: readonly CountryRow[]): Observation[] {
  const ranked = [...rows].sort((a, b) => perMillion(b) - perMillion(a));
  const usa = rows.find((r) => r.country === 'USA')!;
  const [first, second] = ranked;
  const top10 = ranked.slice(0, 10);
  return [
    { id: 'usa', rows: [usa.iso3], vars: { sales: usa.sales, pm: perMillion(usa) } },
    { id: 'leaders', rows: [first.iso3, second.iso3], vars: { a: perMillion(first), b: perMillion(second) } },
    { id: 'europe', rows: top10.map((r) => r.iso3), vars: { n: top10.filter((r) => EUROPE_UNDER_11M.has(r.iso3)).length } },
  ];
}
