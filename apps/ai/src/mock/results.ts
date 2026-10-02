/**
 * SNAPSHOT OF THE REAL DEMO RESULT: Chinook sales joined to World Bank population
 * (SP.POP.TOTL, 2025), as produced by datatug-demo-projects/scripts/run-hero-demo.sh
 * (24 countries, zero AI tokens, about 4 seconds). Values are copied verbatim from
 * that run; they are a snapshot, not live. Chinook stores billing countries as
 * names, not ISO codes.
 *
 * Replace with: <datatug-grid> / <datatug-chart> bound to the saved demo query.
 */
export interface CountryRow {
  /** As Chinook stores it: Invoice.BillingCountry. */
  country: string;
  iso3: string;
  /** Total invoice value, USD. */
  sales: number;
  /** World Bank SP.POP.TOTL, 2025. */
  population: number;
}

export const POPULATION_YEAR = 2025;

export const COUNTRY_ROWS: readonly CountryRow[] = [
  { country: 'Ireland', iso3: 'IRL', sales: 45.62, population: 5484367 },
  { country: 'Czech Republic', iso3: 'CZE', sales: 90.24, population: 10886878 },
  { country: 'Finland', iso3: 'FIN', sales: 41.62, population: 5646436 },
  { country: 'Canada', iso3: 'CAN', sales: 303.96, population: 41651653 },
  { country: 'Portugal', iso3: 'PRT', sales: 77.24, population: 10804871 },
  { country: 'Norway', iso3: 'NOR', sales: 39.62, population: 5610870 },
  { country: 'Denmark', iso3: 'DNK', sales: 37.62, population: 6009169 },
  { country: 'Hungary', iso3: 'HUN', sales: 45.62, population: 9514251 },
  { country: 'Austria', iso3: 'AUT', sales: 42.62, population: 9208163 },
  { country: 'Sweden', iso3: 'SWE', sales: 38.62, population: 10596620 },
  { country: 'Belgium', iso3: 'BEL', sales: 37.62, population: 11941781 },
  { country: 'France', iso3: 'FRA', sales: 195.1, population: 68720337 },
  { country: 'Chile', iso3: 'CHL', sales: 46.62, population: 19859921 },
  { country: 'Netherlands', iso3: 'NLD', sales: 40.62, population: 18087633 },
  { country: 'Germany', iso3: 'DEU', sales: 156.48, population: 83491249 },
  { country: 'United Kingdom', iso3: 'GBR', sales: 112.86, population: 69487000 },
  { country: 'USA', iso3: 'USA', sales: 523.06, population: 341784857 },
  { country: 'Australia', iso3: 'AUS', sales: 37.62, population: 27614411 },
  { country: 'Poland', iso3: 'POL', sales: 37.62, population: 36435861 },
  { country: 'Brazil', iso3: 'BRA', sales: 190.1, population: 212812405 },
  { country: 'Argentina', iso3: 'ARG', sales: 37.62, population: 45851378 },
  { country: 'Spain', iso3: 'ESP', sales: 37.62, population: 49355143 },
  { country: 'Italy', iso3: 'ITA', sales: 37.62, population: 58915656 },
  { country: 'India', iso3: 'IND', sales: 75.26, population: 1463865525 },
];

/** Sales per million people: the derived metric of the headline question. */
export const perMillion = (r: Pick<CountryRow, 'sales' | 'population'>): number => (r.sales / r.population) * 1_000_000;

export const byPerMillion = (): CountryRow[] => [...COUNTRY_ROWS].sort((a, b) => perMillion(b) - perMillion(a));
