/**
 * Films that more than one DataTug site shows. Today: the DataTug Perimeter vision film (YouTube, Unlisted, 2026-11-03), English only,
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
  id: 'OEqX2CdP6CQ',
  title: 'DataTug Perimeter — who can reach your data',
  duration: '2:03',
  seconds: 123,
  description: 'A vision of DataTug Perimeter, in development: see who can reach which data and why, grant temporary access with approval, and audit who did what, when.',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  uploaded: '2026-11-03',
  language: 'en',
};
