/**
 * Films that more than one DataTug site shows. Today: the DataTug Perimeter vision film (YouTube, Unlisted, 2026-11-04, round 4), English only,
 * which every home page shows in its Perimeter section (components/PerimeterSection.astro) and datatug.app lists on its videos page
 * (apps/app/src/data/videos.ts takes it from here, so the id, length and words live in one place).
 *
 * The poster is the same file on each site, served from that site's own static folder: datatug.app `/static/illustrations/` and
 * datatug.io `/illustrations/` under `PERIMETER_POSTER_FILE`, datatug.ai `/img/p-perimeter-vision-poster-1280.webp` (its artwork files are `p-…`).
 */
export interface Film {
  /** the YouTube id */
  id: string;
  /** the film's own title, in its language */
  title: string;
  /** m:ss, as the badge on the thumb shows it */
  duration: string;
  /** the same length in seconds */
  seconds: number;
  description: string;
  posterWidth: number;
  posterHeight: number;
  objectPosition: string;
  /** YYYY-MM-DD */
  uploaded: string;
  /** the language of the narration and on-screen words */
  language: string;
}

/** The poster's file name on datatug.app and datatug.io. */
export const PERIMETER_POSTER_FILE = 'perimeter-vision-poster-1280.webp';

export const PERIMETER_FILM: Film = {
  id: 'CIRqYrgwP3s',
  title: 'DataTug Perimeter — just enough access',
  duration: '2:16',
  seconds: 136,
  description: 'A vision of DataTug Perimeter, in development. Just enough access. Elevation in two clicks. Always audited.',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  uploaded: '2026-11-04',
  language: 'en',
};
