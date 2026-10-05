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
 * @typedef {{ freePeople: number, proOthers: number }} Limits
 * @typedef {{
 *   currency: string,
 *   yearlyMonthsBilled: number,
 *   guaranteeDays: number,
 *   returnDays: number,
 *   limits: Limits,
 *   founding: Founding,
 *   plans: Plan[],
 *   payHosts: string[],
 *   payLinks: Record<string, Partial<Record<Period, string>>>,
 *   enterpriseContact: string,
 *   supportContact: string,
 * }} Pricing
 */

/** The people limits the page states in more than one place: written once, here. Free: private projects shared with up to FREE_PEOPLE people (the owner included). Pro: up to PRO_OTHERS other people in each project. */
const FREE_PEOPLE = 3;
const PRO_OTHERS = 4;

/** What works in every plan today, and what Free and the paid plans share: it is stated once and repeated per plan. */
const WORKS_EVERYWHERE = [
  'The CLI, the terminal app and the skills: free and open source',
  'The hosted web app at datatug.app',
  'AI with your own key, in the CLI and in the web app',
];

/** The AI line of every plan says the same two things in the same order: what works today (your own key) and what is coming (the allowance). No allowance is built anywhere: a paid plan gets no more AI than Free today. */
const OWN_KEY_TODAY = 'Your own key today.';

/** The AI line of Team, Business and Company. The size of a team allowance, and how it is shared between contributors, is not set: no sentence promises one per contributor. */
const TEAM_ALLOWANCE_COMING = 'Coming: an AI allowance for the team. Its size, and how it is shared between contributors, is not set yet.';

/** What the team plans are waiting for: nothing about people in a team exists in the web app yet. */
const COMING_TEAM = [
  'Contributors and viewers as separate kinds of person',
  'Each contributor with their own projects',
  'An AI allowance for the team',
  'Shared administration of people and billing',
];

/** @type {Pricing} */
export const PRICING = {
  currency: '€',

  // Yearly billing costs this many monthly payments: "N months free" (12 less this). The yearly price of a plan and the
  // "2 months free" on the page are derived from it.
  yearlyMonthsBilled: 10,

  // The money-back guarantee asks within this many days of paying; while sharing is not available in a customer's plan the
  // guarantee stays open until this many days after it is. A customer who stops and comes back within `returnDays` days
  // has their percentage back.
  guaranteeDays: 30,
  returnDays: 90,

  // The people limits the page states (see FREE_PEOPLE and PRO_OTHERS above).
  limits: { freePeople: FREE_PEOPLE, proOthers: PRO_OTHERS },

  // The Founding Customer offer. `open: false` is the single setting that removes the offer from the page: the Founding
  // block, every Founding price, and the promotion code from the payment links.
  //
  // FLIP DAY: the offer closes when the 50th place is taken (the promotion code is capped at `places` redemptions at the
  // payment provider). Count places in the programme's own record, not in the provider's counter: a refund inside the
  // guarantee returns a place, which the provider's counter does not. From the 50th place until `open: false` is merged
  // and deployed, the page still shows the Founding price and a pay button whose code may be spent. So merge
  // `open: false` the day the 50th place is taken, and put that step on the launch click-list (research-stripe in the
  // strategy repository) so it is not forgotten.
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
      people: `Public projects: anyone. Private projects: up to ${FREE_PEOPLE} people.`,
      ai: `${OWN_KEY_TODAY} Coming: a small monthly allowance.`,
      works: WORKS_EVERYWHERE,
      coming: [`Private projects shared with up to ${FREE_PEOPLE} people`, 'The small monthly AI allowance'],
    },
    {
      id: 'pro',
      name: 'Pro',
      monthly: 19,
      forWho: 'An individual professional, or a consultant who works with clients.',
      people: `You, plus up to ${PRO_OTHERS} other people in each project. They can be different people in each project. No limit on shared projects at the start.`,
      ai: `${OWN_KEY_TODAY} Coming: the full AI allowance for you; the people you invite use the free allowance or their own key.`,
      works: WORKS_EVERYWHERE,
      coming: [
        `Sharing a project with up to ${PRO_OTHERS} other people (Free: up to ${FREE_PEOPLE - 1} others)`,
        'The full AI allowance (Free: a small one)',
      ],
    },
    {
      id: 'team',
      name: 'Team',
      monthly: 99,
      forWho: 'A small team.',
      people: 'Up to 7 contributors.',
      ai: `${OWN_KEY_TODAY} ${TEAM_ALLOWANCE_COMING}`,
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'business',
      name: 'Business',
      monthly: 199,
      forWho: 'A department or a growing organisation.',
      people: 'Up to 20 contributors.',
      ai: `${OWN_KEY_TODAY} ${TEAM_ALLOWANCE_COMING}`,
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'company',
      name: 'Company',
      monthly: 399,
      forWho: 'An established organisation.',
      people: 'Up to 50 contributors.',
      ai: `${OWN_KEY_TODAY} ${TEAM_ALLOWANCE_COMING}`,
      works: WORKS_EVERYWHERE,
      coming: COMING_TEAM,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: null,
      forWho: 'Governance, security, deployment and support.',
      people: 'Custom.',
      ai: `${OWN_KEY_TODAY} Coming: custom, with controls.`,
      works: WORKS_EVERYWHERE,
      // Ends here until `enterpriseContact` is set: the page then adds "Tell us what your organisation needs ...".
      coming: ['None of the Enterprise features is built yet.'],
    },
  ],

  // The only hosts a payment link may point to (the payment provider's own). An address on any other host is no link, so a
  // mistyped or wrong address never becomes a live Subscribe button. A custom checkout domain is named here when one is set up.
  payHosts: ['buy.stripe.com'],

  // The payment link of each paid plan and period: a public https address that the founder creates at the payment
  // provider. While one is empty the page shows "Available at launch" and the button does nothing.
  //
  // PASTING A LINK HERE IS THE ONE ACT THAT STARTS TAKING MONEY. Before the first link is pasted, all of these are true:
  //   1. the terms page is published (it promises "forever", a guarantee and automatic renewal; today it is a placeholder);
  //   2. the founder has confirmed that published prices include VAT, and the Irish VAT registration is added at the payment
  //      provider (a wrong choice costs a migration to new prices);
  //   3. `supportContact` below is set, so a customer can ask for a refund or a plan change, and so is `enterpriseContact`;
  //   4. the founder's hard requirement is live and tested with a sandbox link: a SneatBot message for every subscription,
  //      cancellation, refund and failed payment, and for any other meaningful money event (a change of plan or period, a
  //      dispute, a yearly renewal), each naming the customer's number for DataTug and their Founding place (n of 50) (the
  //      present webhook ignores Payment Link sessions, so without this the first paying customers arrive unannounced);
  //   5. the founder has approved the exact wording of this page, and the "Works today" / "Coming" lists are still true.
  // Then delete the tripwire test "no payment link is set in the repository" in test/pricing.test.mjs.
  payLinks: {
    pro: { monthly: '', yearly: '' },
    team: { monthly: '', yearly: '' },
    business: { monthly: '', yearly: '' },
    company: { monthly: '', yearly: '' },
  },

  // Where Enterprise enquiries go: an https address or a mailto: address. Empty until the founder names one.
  enterpriseContact: '',

  // Where a customer writes to ask for a refund or a plan change: an https address or a mailto: address. Empty until the founder names one.
  supportContact: '',
};
