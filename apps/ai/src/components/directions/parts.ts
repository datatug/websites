/** Shared copy and figures for the three hero direction prototypes. Figures come from the real demo snapshot. */
import { byPerMillion, perMillion } from '@datatug/site-kit/demo';

const ranked = byPerMillion();
const nf1 = new Intl.NumberFormat('en', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const max = perMillion(ranked[0]);
const usaIdx = ranked.findIndex((r) => r.country === 'USA');
const bar = (r: (typeof ranked)[number]) => ({ name: r.country, value: nf1.format(perMillion(r)), w: (perMillion(r) / max) * 100 });

export const D = {
  short: 'An open-source workspace where you and AI investigate connected data. Answers across sources, with their evidence, work today.',
  hint: 'Live demo in development: opens the prototype below.',
  h1a: 'Your data has meaning.',
  h1b: 'Let AI understand it.',
  lede: 'DataTug is an open-source workspace where you and AI investigate connected data. Answers across sources, with the evidence attached, work today. Meaning and memory are what we are building next.',
  label: 'Ask about the Chinook music store',
  question: 'Which countries buy the most music relative to their population?',
  chips: ['Sales per capita', 'Jazz listeners', 'How things connect'],
  cta: 'Ask DataTug',
  note: 'The live demo is in development. Today this opens a preview of the investigation on this page.',
  answerTitle: 'Sales per million people',
  answerBadge: 'Real demo run',
  insight: `The USA buys the most in total, yet ranks ${usaIdx + 1}th per person.`,
  top: ranked.slice(0, 5).map(bar),
  usa: bar(ranked[usaIdx]),
  stats: [
    { n: '24', l: 'countries' },
    { n: '3', l: 'sources joined' },
    { n: '0', l: 'AI tokens' },
    { n: '~4 s', l: 'run time' },
  ],
  steps: [
    { t: 'Music sales grouped by country', s: 'real' },
    { t: 'BillingCountry means a country', s: 'planned' },
    { t: 'Population found at the World Bank', s: 'planned' },
    { t: '24 of 24 country names mapped', s: 'real' },
    { t: 'Sources joined, per-capita computed', s: 'real' },
  ],
};
