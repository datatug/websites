/**
 * DataTug's films, in the order the videos page (src/pages/en/videos.astro) shows them. One list feeds the cards and the
 * VideoObject structured data, so a film is added in one place. The page exists in English and Russian (`/en/videos/`, `/ru/videos/`):
 * the Russian page lists the films with Russian narration and on-screen words: the first four (YouTube, Unlisted, on the DataTugApp channel since 2026-11-05) and the Perimeter short film.
 * The Perimeter short film (2026-11-05, 42 s) has English and Russian cuts: each videos page lists its own. The two longer Perimeter films (2026-11-04: the vision film and the AI-agents film) are English only; their records are the kit's
 * (`@datatug/site-kit/films`), shared with the other two sites. So is the "every stack" film (2026-11-04, English only), which the home page's
 * data-sources section shows on every language.
 * "DataTug in 30" (2026-11-05, English, Unlisted) is the shorter version of the introduction: first on the English videos page, and a
 * "Short on time?" link above the hero's intro thumb on every language but Russian (founder 2026-11-05: "Do not change hero video on
 * DataTug.app yet. Add new video as a shorter version"). Russian shows no short link until a Russian cut exists: then add its record as
 * `IN_30_RU` and set `SHORT_FILM_RU` to it.
 */
import { AGENTS_FILM, AGENTS_POSTER_FILE, EVERY_STACK_FILM, EVERY_STACK_POSTER_FILE, PERIMETER_FILM, PERIMETER_POSTER_FILE, PERIMETER_SHORT_FILM, PERIMETER_SHORT_FILM_RU, PERIMETER_SHORT_POSTER_FILE, PERIMETER_SHORT_POSTER_FILE_RU } from '@datatug/site-kit/films';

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
  /** YYYY-MM-DD, for the structured data; a film added after its page's first batch gives its own date */
  uploaded?: string;
}

/** The "Phantom Orders" overview film's YouTube id (unlisted). */
export const OVERVIEW_ID = '0wjvbZiiZNQ';

/** The "every stack" film with its poster on this site: one record for the videos page and the home page's data-sources section. */
const EVERY_STACK_VIDEO: Video = { ...EVERY_STACK_FILM, poster: `/static/illustrations/${EVERY_STACK_POSTER_FILE}` };

/** "DataTug in 30 seconds" (YouTube, Unlisted, 2026-11-05): the shorter version of the introduction. */
export const IN_30_EN: Video = {
  id: 'P8c-uw29XyE',
  title: 'DataTug in 30 seconds',
  duration: '0:30',
  seconds: 30,
  description: 'Every database, one workspace: connect your sources, browse every table and what each column means, take the suggested join, open a record as a card, and give people and AI agents just the access they need with Perimeter.',
  poster: '/static/illustrations/datatug-in-30-poster-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  // the product frame from its top: the DataTug badge whole, then the joined rows and the card
  objectPosition: '50% 0%',
  uploaded: '2026-11-05',
};

/**
 * "Pay for active users, not seats" (2026-11-05): the pricing film, Free/Pro/Business and the monthly-active-user model. The pricing page
 * (components/pricing/PricingFilm.astro) shows the English cut, whose prices are in EUR like the page; the videos pages list both cuts.
 * Its source is datatug/backstage marketing/video-series/pricing. Approved by the founder and uploaded (YouTube, Unlisted) on 2026-11-05.
 */
export const PRICING_FILM_EN: Video = {
  id: 'dBDtiRy7xWU',
  title: 'Pay for active users, not seats',
  duration: '0:41',
  seconds: 41,
  description: 'Free to explore, Pro to share with clients, Business for the whole team: €199 a month with ten active users included and €25 for each extra one. Invite everyone; only people who edit or run a query that month count.',
  poster: '/static/illustrations/pricing-film-poster-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  more: { href: '/en/pricing/', text: 'See the plans' },
  uploaded: '2026-11-05',
};

export const DATATUG_VIDEOS: Video[] = [
  IN_30_EN,
  PRICING_FILM_EN,
  {
    id: '8-KHMVIe1S0',
    title: 'Introduction (1 minute)',
    duration: '1:01',
    seconds: 61,
    description: "Why your data's map lives in people's heads — and how DataTug keeps it in one project, in Git, with AI that can use it.",
    poster: '/static/illustrations/intro-video-poster-1280.webp',
    posterWidth: 1280,
    posterHeight: 721,
    objectPosition: '60% 62%',
    uploaded: '2026-11-05',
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
    uploaded: '2026-11-05',
    more: { href: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/walkthrough/phantom-orders', text: 'Solve the case in the public demo' },
  },
  {
    id: 'ENjhplq2SQ0',
    title: 'Where are we underselling?',
    duration: '1:30',
    seconds: 90,
    description: 'One question, three sources, one saved query: Chinook sales joined to World Bank population to find the markets with the most room.',
    poster: '/static/illustrations/explainer-sales-per-capita-poster-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '50% 40%',
    uploaded: '2026-11-05',
  },
  // The Perimeter short film (42 s, 2026-11-05): the short way in, just before the vision film it shortens; the home page's Perimeter section shows it first.
  { ...PERIMETER_SHORT_FILM, poster: `/static/illustrations/${PERIMETER_SHORT_POSTER_FILE}` },
  // The Perimeter vision film (round 5, the fixed ending): shared with datatug.ai and datatug.io (their home pages show it too), so it lives in the kit.
  { ...PERIMETER_FILM, poster: `/static/illustrations/${PERIMETER_POSTER_FILE}` },
  // The AI-agents film: shared with datatug.ai (its hero) and datatug.io, so it lives in the kit too.
  { ...AGENTS_FILM, poster: `/static/illustrations/${AGENTS_POSTER_FILE}` },
  // The "every stack" film: the databases DataTug works with, through DALgo adapters; the home page's data-sources section shows it.
  EVERY_STACK_VIDEO,
];

/** The film from the MeaningGraph.I/O project, shown under its own sub-heading. */
export const MEANINGGRAPH_VIDEO: Video = {
  id: 'FQKSkWI0qDM',
  title: 'What a number means',
  duration: '1:43',
  seconds: 103,
  description: "The open registry of shared meanings, by the team behind DataTug.",
  poster: '/static/illustrations/meaninggraph-film-poster-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  more: { href: 'https://meaninggraph.io/', text: 'Explore MeaningGraph.I/O', external: true },
};

export const ALL_VIDEOS: Video[] = [...DATATUG_VIDEOS, MEANINGGRAPH_VIDEO];

/** The languages that have their own films, and so their own videos page: English, and Russian (narration and on-screen words; the first four films). */
export const VIDEO_LOCALES = ['en', 'ru'] as const;
export type VideoLocale = (typeof VIDEO_LOCALES)[number];

/** The Russian "Phantom Orders" overview film's YouTube id (unlisted). */
export const OVERVIEW_ID_RU = 'Jf64V9RbZGw';

/** The Russian cut of the pricing film (prices written "199 €", as on the Russian site); YouTube, Unlisted, 2026-11-05. */
export const PRICING_FILM_RU: Video = {
  id: 'qDCWGd8x07Q',
  title: 'Платите за активных, а не за места',
  duration: '0:45',
  seconds: 45,
  description: 'Free — чтобы разобраться самому, Pro — чтобы делиться проектами с клиентами, Business — для всей команды: 199 € в месяц, десять активных пользователей включены, 25 € за каждого следующего. Приглашайте всех: считаются только те, кто за месяц редактировал или запускал запрос.',
  poster: '/static/illustrations/pricing-film-poster-ru-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  uploaded: '2026-11-05',
};

export const DATATUG_VIDEOS_RU: Video[] = [
  {
    id: 'rMjZr91x6SI',
    title: 'Знакомство с DataTug',
    duration: '1:09',
    seconds: 69,
    description: 'Почему карта ваших данных живёт в головах людей — и как DataTug держит её в одном проекте, в Git, с ИИ, который ею пользуется.',
    poster: '/static/illustrations/intro-video-poster-ru-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '60% 62%',
    uploaded: '2026-11-05',
  },
  {
    id: OVERVIEW_ID_RU,
    title: 'Фантомные заказы — расследование по данным',
    duration: '1:24',
    seconds: 84,
    description: 'Трое клиентов говорят, что с них дважды списали деньги. Пройдите одно расследование: от запроса к соединению, графику, трассировкам и сравнению релизов, а затем превратите его в проверку. Вымышленный учебный кейс, который можно решить самому в публичном демо.',
    poster: '/static/illustrations/overview-phantom-orders-poster-ru-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '50% 50%',
    uploaded: '2026-11-05',
    more: { href: 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/walkthrough/phantom-orders', text: 'Решить кейс в публичном демо' },
  },
  {
    id: 'WQSbbGYb2yw',
    title: 'Где мы продаём меньше, чем могли бы?',
    duration: '1:46',
    seconds: 106,
    description: 'Один вопрос, три источника, один сохранённый запрос: продажи Chinook, соединённые с населением по данным Всемирного банка, чтобы найти рынки, где есть куда расти.',
    poster: '/static/illustrations/explainer-sales-per-capita-poster-ru-1280.webp',
    posterWidth: 1280,
    posterHeight: 720,
    objectPosition: '50% 40%',
    uploaded: '2026-11-05',
  },
  PRICING_FILM_RU,
  // The Perimeter short film in Russian (2026-11-05): the one Perimeter film with Russian narration; the home page's Perimeter section shows it first on /ru/.
  { ...PERIMETER_SHORT_FILM_RU, poster: `/static/illustrations/${PERIMETER_SHORT_POSTER_FILE_RU}` },
];

export const MEANINGGRAPH_VIDEO_RU: Video = {
  id: 'qMVx6FR20GA',
  title: 'Что означает число',
  duration: '1:43',
  seconds: 103,
  description: 'Открытый реестр общих смыслов от команды DataTug.',
  poster: '/static/illustrations/meaninggraph-film-poster-ru-1280.webp',
  posterWidth: 1280,
  posterHeight: 720,
  objectPosition: '50% 50%',
  more: { href: 'https://meaninggraph.io/', text: 'Открыть MeaningGraph.I/O', external: true },
};

/** The films of a language: English for every language without its own (the home pages of the other twelve keep the English films). */
export function filmsFor(locale: string): { datatug: Video[]; meaningGraph: Video } {
  return locale === 'ru' ? { datatug: DATATUG_VIDEOS_RU, meaningGraph: MEANINGGRAPH_VIDEO_RU } : { datatug: DATATUG_VIDEOS, meaningGraph: MEANINGGRAPH_VIDEO };
}
const INTRO_ID = { en: '8-KHMVIe1S0', ru: 'rMjZr91x6SI' } as const;
const EXPLAINER_ID = { en: 'ENjhplq2SQ0', ru: 'WQSbbGYb2yw' } as const;
/** A film of a language by its YouTube id (the lists are ordered for the videos page, so the home page picks its films by id). */
function filmOf(locale: string, ids: { en: string; ru: string }): Video {
  const id = locale === 'ru' ? ids.ru : ids.en;
  const film = filmsFor(locale).datatug.find((v) => v.id === id);
  if (!film) throw new Error(`film ${id} is not in the films of ${locale}`);
  return film;
}
/** The hero's film: the 1-minute introduction of a language (every language without its own films gets the English one). */
export const introFilm = (locale: string): Video => filmOf(locale, INTRO_ID);
/** The shorter version offered above the hero's thumb: "DataTug in 30" in English; none in Russian until its cut exists. */
const SHORT_FILM_EN: Video | undefined = IN_30_EN;
const SHORT_FILM_RU: Video | undefined = undefined;
export const shortFilm = (locale: string): Video | undefined => (locale === 'ru' ? SHORT_FILM_RU : SHORT_FILM_EN);
/** The sales explainer (the explore section's) and the MeaningGraph film of a language. */
export const explainerFilm = (locale: string): Video => filmOf(locale, EXPLAINER_ID);
/** The "every stack" film (English only, so the same on every language), shown in the home page's data-sources section. */
export const sourcesFilm = (): Video => EVERY_STACK_VIDEO;
export const meaningGraphFilm = (locale: string): Video => filmsFor(locale).meaningGraph;
