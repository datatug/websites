/**
 * DataTug's English-only films, in one place for the sites that show them. Today: the two DataTug Perimeter films (YouTube, Unlisted, 2026-11-04),
 * which more than one site shows, and the "every stack" film (datatug.app only, for now).
 * - The Perimeter vision film (round 5: the fixed ending), which every home page shows in its Perimeter section (components/PerimeterSection.astro).
 * - The AI-agents film, which datatug.ai shows in its hero and datatug.app and datatug.io show next to the vision film in the Perimeter section.
 * datatug.app lists both on its videos page (apps/app/src/data/videos.ts takes them from here, so the id, length and words live in one place).
 *
 * Each poster is the same file on each site, served from that site's own static folder: datatug.app `/static/illustrations/` and
 * datatug.io `/illustrations/` under the `…_POSTER_FILE` name, datatug.ai `/img/p-<that name>` (its artwork files are `p-…`).
 * A new cut of a film gets a new poster file name (`-r5`), so no browser keeps the old poster from its cache.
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
  /** YYYY-MM-DD (the structured data's uploadDate is that day, midnight UTC: `2026-11-04T00:00:00+00:00`) */
  uploaded: string;
  /** the language of the narration and on-screen words */
  language: string;
}

/** The vision film's poster file name on datatug.app and datatug.io (datatug.ai: `p-` + this name). */
export const PERIMETER_POSTER_FILE = 'perimeter-vision-poster-1280-r5.webp';

export const PERIMETER_FILM: Film = {
  id: 'N_fNJ_aqU5k',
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

/** The AI-agents film's poster file name on datatug.app and datatug.io (datatug.ai: `p-` + this name). */
export const AGENTS_POSTER_FILE = 'perimeter-ai-agents-poster-1280.webp';

export const AGENTS_FILM: Film = {
  id: 'zzQGBU-f_54',
  title: 'Your AI agent has your database password. Now what?',
  duration: '4:00',
  seconds: 240,
  description:
    "AI agents are getting production database access through developers' own logins; this film shows what goes wrong, and how DataTug's Meaning Graph and Perimeter make agents safe and smarter: they know what the data means and what is sensitive, and get exactly the access a person approves, audited.",
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  uploaded: '2026-11-04',
  language: 'en',
};

/** The "every stack" film's poster file name on datatug.app (`/static/illustrations/`). */
export const EVERY_STACK_POSTER_FILE = 'every-stack-poster-1280.webp';

/**
 * The "every stack" film (YouTube, Unlisted, 2026-11-04, English only): DataTug connecting to the databases you already use through DALgo adapters.
 * datatug.app shows it in its home page's data-sources section and lists it on its videos page.
 */
export const EVERY_STACK_FILM: Film = {
  id: 'v4j5kItqBLQ',
  title: 'Every stack, one harbour: DataTug works with the databases you already use',
  duration: '1:33',
  seconds: 93,
  description:
    'DataTug connects to the databases you already use (PostgreSQL, Firestore, MongoDB, BigQuery, inGitDB and more) through DALgo adapters, so every stack is explored from one place.',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  uploaded: '2026-11-04',
  language: 'en',
};
