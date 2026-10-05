// @ts-check
/**
 * Everything the /pricing page says about money, in ONE place. The page (src/pages/pricing.astro) renders this file and
 * the arithmetic in src/lib/pricing.mjs; change a price, the Founding offer or a payment link here and nowhere else.
 *
 * The policy behind it is DataTug's pricing policy in the private strategy repository (datatug/backstage). The public
 * wording is approved by the founder before a merge to main publishes it (this site deploys on every push to main).
 *
 * No key, secret or account id belongs in this file: a payment link is a public address that the founder creates at the
 * payment provider (a Stripe Payment Link), and the Founding promotion code is a public word typed at checkout.
 */

/**
 * @typedef {'monthly' | 'yearly'} Period
 * @typedef {{
 *   id: string,
 *   name: string,
 *   monthly: number | null,
 *   forWho: string,
 *   people: string,
 *   ai: string,
 *   works: string[],
 *   coming: string[],
 * }} Plan
 * @typedef {{ open: boolean, percentOff: number, places: number, promoCode: string, planIds: string[] }} Founding
 * @typedef {{ currency: string, yearlyMonthsBilled: number, founding: Founding, plans: Plan[], payLinks: Record<string, Partial<Record<Period, string>>>, enterpriseContact: string }} Pricing
 */

/** What works in every plan today, and what Free and the paid plans share: it is stated once and repeated per plan. */
const WORKS_EVERYWHERE = [
  'The CLI, the terminal app and the skills: free and open source',
  'AI with your own key, in the CLI and in the web app',
];

/** What the team plans are waiting for: nothing about people in a team exists in the web app yet. */
const COMING_TEAM = [
  'Contributors and viewers as separate kinds of person',
  'Each contributor with their own projects and full AI allowance',
  'Shared administration of people and billing',
];

/** @type {Pricing} */
export const PRICING = {
  currency: '€',

  // Yearly billing costs this many monthly payments: "2 months free". The yearly price of a plan is derived from it.
  yearlyMonthsBilled: 10,

  // The Founding Customer offer. `open: false` is the single setting that removes the offer from the page: the Founding
  // block, every Founding price, and the promotion code from the payment links.
  founding: {
    open: true,
    percentOff: 50,
    places: 50,
    // The promotion code the pay buttons pre-fill (letters and digits only, so it can travel in the address).
    promoCode: 'FOUNDING50',
    planIds: ['pro', 'team', 'business', 'company'],
  },

  plans: [
    {
      id: 'free',
      name: 'Free',
      monthly: 0,
      forWho: 'Trying DataTug, open data, very small teams.',
      people: 'Public projects: anyone. Private projects: up to 3 people.',
      ai: 'A small monthly allowance, or your own key.',
      works: [...WORKS_EVERYWHERE, 'The hosted web app at datatug.app'],
      coming: ['Private cloud projects shared with up to 3 people', 'The small monthly AI allowance in the web app'],
    },
    {
      id: 'pro',
      name: 'Pro',
      monthly: 19,
      forWho: 'An individual professional, or a consultant who works with clients.',
      people: 'You, plus up to 4 other people in each project. Different people in each project. No limit on shared projects at the start.',
      ai: 'You get the full AI allowance. The people you invite use the free allowance or their own key.',
      works: WORKS_EVERYWHERE,
      coming: [
        'Sharing a project with up to 4 other people',
        'Cloud projects with saved queries',
        'The full AI allowance in the web app',
      ],
    },
    {
      id: 'team',
      name: 'Team',
      monthly: 99,
      forWho: 'A small team.',
      people: 'Up to 7 contributors.',
      ai: 'The full AI allowance for each contributor.',
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'business',
      name: 'Business',
      monthly: 199,
      forWho: 'A department or a growing organisation.',
      people: 'Up to 20 contributors.',
      ai: 'The full AI allowance for each contributor.',
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'company',
      name: 'Company',
      monthly: 399,
      forWho: 'An established organisation.',
      people: 'Up to 50 contributors.',
      ai: 'The full AI allowance for each contributor.',
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: null,
      forWho: 'Governance, security, deployment and support.',
      people: 'Custom.',
      ai: 'Custom, with controls.',
      works: WORKS_EVERYWHERE,
      coming: ['None of the Enterprise features is built yet. Tell us what your organisation needs and we will say what we can do.'],
    },
  ],

  // The payment link of each paid plan and period: a public https address that the founder creates at the payment
  // provider. While one is empty the page shows "Available at launch" and the button does nothing.
  payLinks: {
    pro: { monthly: '', yearly: '' },
    team: { monthly: '', yearly: '' },
    business: { monthly: '', yearly: '' },
    company: { monthly: '', yearly: '' },
  },

  // Where Enterprise enquiries go: an https address or a mailto: address. Empty until the founder names one.
  enterpriseContact: '',
};
