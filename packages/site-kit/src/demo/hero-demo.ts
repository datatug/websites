/**
 * The real DataTug.ai hero demo run, as data.
 *
 * `hero-demo-run.json` is the verbatim output of
 * `scripts/run-hero-demo.sh --json` in datatug/datatug-demo-projects (commit,
 * tool versions and date are recorded inside it), joined with the alias and ISO
 * records the query read. Nothing here is typed by hand: to refresh, re-run the
 * script and replace the JSON (`timing` is measured separately: see its `what`).
 *
 * What the run is: the DataTug CLI executes ONE saved TugQL query that joins
 * Chinook invoices to a country-alias table to a World Bank population snapshot.
 * No model is called.
 */
import run from './hero-demo-run.json' with { type: 'json' };

export interface CountryRow {
  /** As Chinook stores it: Invoice.BillingCountry (also the alias row's `alias`). */
  country: string;
  /** The alias row's `country`: the ISO 3166-1 alpha-2 key, lower case. */
  key: string;
  iso2: string;
  iso3: string;
  /** countries.names.en in the vendored geo data. */
  isoName: string;
  /** Whether the alias equals the ISO name (exact) or was matched by hand (manual). */
  match: 'exact' | 'manual';
  /** Total invoice value, USD (rounded to cents; the engine returns floats). */
  sales: number;
  /** World Bank SP.POP.TOTL for `populationYear`. */
  population: number;
  populationYear: number;
}

const cents = (n: number): number => Math.round(n * 100) / 100;

export const HERO_RUN = {
  source: run.source,
  log: run.log as readonly string[],
  counts: run.counts,
  timing: run.timing,
} as const;

/** The query's measured wall-clock time (the median of the recorded runs), in seconds. */
export const RUN_SECONDS: number = run.timing.medianSeconds;

export const COUNTRY_ROWS: readonly CountryRow[] = run.rows.map((r) => ({
  country: r.country,
  key: r.key,
  iso2: r.iso2,
  iso3: r.iso3,
  isoName: r.isoName,
  match: r.match as 'exact' | 'manual',
  sales: cents(r.totalSales),
  population: r.population,
  populationYear: r.populationYear,
}));

export const POPULATION_YEAR = COUNTRY_ROWS[0].populationYear;

/** Sales per million people: the derived metric of the headline question. */
export const perMillion = (r: Pick<CountryRow, 'sales' | 'population'>): number => (r.sales / r.population) * 1_000_000;

export const byPerMillion = (): CountryRow[] => [...COUNTRY_ROWS].sort((a, b) => perMillion(b) - perMillion(a));

/** 1-based rank of a country (by Chinook name) in sales per million people. */
export const rankOf = (country: string): number => byPerMillion().findIndex((r) => r.country === country) + 1;

/**
 * PREPARED ILLUSTRATIONS for the two scenarios that have no recorded run yet.
 * They are labelled as such wherever they are shown.
 */
export const JAZZ_ROWS: readonly { artist: string; customers: number }[] = [
  { artist: 'Miles Davis', customers: 9 },
  { artist: 'Antônio Carlos Jobim', customers: 8 },
  { artist: 'Gene Krupa', customers: 6 },
  { artist: 'Herbie Hancock', customers: 5 },
  { artist: 'Duke Ellington', customers: 4 },
];

/** Customer to Artist: the tables along the foreign-key path, in order (Chinook schema). */
export const PATH_TABLES = ['Customer', 'Invoice', 'InvoiceLine', 'Track', 'Album', 'Artist'] as const;
