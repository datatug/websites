/**
 * DataTug's films, in the order the videos page (src/pages/en/videos.astro) shows them. One list feeds the cards and the
 * VideoObject structured data, so a film is added in one place. English only: the page is an English inner page.
 */
export interface Video {
  id: string;
  title: string;
  /** m:ss, as the badge on the thumb shows it */
  duration: string;
  /** the same length in seconds, for the structured data's ISO 8601 duration */
  seconds: number;
  description: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  objectPosition: string;
  /** an extra link under the description */
  more?: { href: string; text: string; external?: boolean };
}

/** The "Phantom Orders" overview film's YouTube id (unlisted). */
export const OVERVIEW_ID = 'mBKmMAXO3z8';

export const DATATUG_VIDEOS: Video[] = [
  {
    id: 'tjOzdzB_PGA',
    title: 'Introduction',
    duration: '1:01',
    seconds: 61,
    description: "Why your data's map lives in people's heads — and how DataTug keeps it in one project, in Git, with AI that can use it.",
    poster: '/static/illustrations/intro-video-poster-1280.webp',
    posterWidth: 1280,
    posterHeight: 721,
    objectPosition: '60% 62%',
  },
  {
    id: OVERVIEW_ID,
    title: 'The Phantom Orders — a data investigation',
    duration: '1:16',
    seconds: 76,
    description: 'Three customers were charged twice. Follow one investigation from a query to a join, a timeline, traces and the release diff, then turn it into a Check. A fictional training case you can solve yourself in the public demo.',
    poster: '/static/illustrations/overview-phantom-orders-poster-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '50% 50%',
    more: { href: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/walkthrough/phantom-orders', text: 'Solve the case in the public demo' },
  },
  {
    id: '_mla67RoPWY',
    title: 'Where are we underselling?',
    duration: '1:30',
    seconds: 90,
    description: 'One question, three sources, one saved query: Chinook sales joined to World Bank population to find the markets with the most room.',
    poster: '/static/illustrations/explainer-sales-per-capita-poster-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '50% 40%',
  },
];

/** The film from the MeaningGraph.I/O project, shown under its own sub-heading. */
export const MEANINGGRAPH_VIDEO: Video = {
  id: 'FQKSkWI0qDM',
  title: 'What a number means',
  duration: '1:43',
  seconds: 103,
  description: "The open registry of shared meanings that DataTug's meaning layer is built around.",
  poster: '/static/illustrations/meaninggraph-film-poster-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  more: { href: 'https://meaninggraph.io/', text: 'Explore MeaningGraph.I/O', external: true },
};

export const ALL_VIDEOS: Video[] = [...DATATUG_VIDEOS, MEANINGGRAPH_VIDEO];
