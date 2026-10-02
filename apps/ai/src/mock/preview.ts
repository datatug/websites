/**
 * PREPARED DEMO DATA for the hero's answer previews. The countries preview comes
 * from the real demo snapshot (results.ts); the other two scenarios do not have a
 * recorded run yet, so their previews are prepared illustrations and are labelled
 * as such. Replace with the scenario catalogue served by DataTug.app.
 */
import type { ScenarioId } from './scenarios';

export interface PreviewJazz {
  artist: string;
  customers: number;
}

export const JAZZ_ROWS: readonly PreviewJazz[] = [
  { artist: 'Miles Davis', customers: 9 },
  { artist: 'Antônio Carlos Jobim', customers: 8 },
  { artist: 'Gene Krupa', customers: 6 },
  { artist: 'Herbie Hancock', customers: 5 },
  { artist: 'Duke Ellington', customers: 4 },
];

/** Customer to Artist: tables along the path, in order. */
export const PATH_TABLES = ['Customer', 'Invoice', 'InvoiceLine', 'Track', 'Album', 'Artist'] as const;
/** What each link means (dictionary key `hero.preview.path.links[i]`). */

export const PREVIEW_KIND: Record<ScenarioId, 'bars' | 'artists' | 'path'> = {
  'countries-music-per-capita': 'bars',
  'jazz-artists': 'artists',
  'customer-artist-path': 'path',
};
