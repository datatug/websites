// @ts-check
/**
 * Everything the /pricing page says about money, in ONE place. The page (src/pages/pricing.astro) renders this file and
 * the arithmetic in src/lib/pricing.mjs; change a price, the Founding offer or a subscribe address here and nowhere else.
 *
 * The policy behind it is DataTug's pricing policy in the private strategy repository (datatug/backstage). The public
 * wording is approved by the founder before a merge to main publishes it (this site deploys on every push to main).
 *
 * No key, secret or account id belongs in this file. A plan is bought after signing in, through a payment form bound to the
 * buyer's account (the Subscribe page, a later task), so there is no payment link anywhere: the file holds one "subscribe
 * address" per plan and period, an address on this site or on datatug.app.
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
 *   aiQuestions: number | null,
 *   aiQuestionsFirstMonth?: number,
 *   works: string[],
 *   coming: string[],
 * }} Plan
 * @typedef {{ open: boolean, percentOff: number, places: number, planIds: string[] }} Founding
 * @typedef {{ freePeople: number, proOthers: number }} Limits
 * @typedef {{
 *   currency: string,
 *   yearlyMonthsBilled: number,
 *   guaranteeDays: number,
 *   returnDays: number,
 *   limits: Limits,
 *   vatIncluded: boolean,
 *   founding: Founding,
 *   plans: Plan[],
 *   aiNotes: string[],
 *   siteOrigin: string,
 *   subscribeHosts: string[],
 *   subscribeAddresses: Record<string, Partial<Record<Period, string>>>,
 *   enterpriseContact: string,
 *   supportContact: string,
 * }} Pricing
 */

/** The people limits the page states in more than one place: written once, here. Free: private projects shared with up to FREE_PEOPLE people (the owner included). Pro: up to PRO_OTHERS other people in each private project. */
const FREE_PEOPLE = 3;
const PRO_OTHERS = 4;

/**
 * AI questions a month, PROPOSED (the lead's numbers: half of the founder's ceiling of 50% of what a customer pays, taken
 * against the least any customer pays). Pro's is for the owner alone; Team, Business and Company share theirs between the
 * whole team, so no sentence promises one per contributor. Nothing is built: every one of them is only ever "coming".
 *
 * Free has two numbers (the founder's answer 43: up to EUR 0.20 for a Free person in their first month and EUR 0.10 a month
 * after it, "configurable"; at about EUR 0.0027 a question that is 75 and 35, the lead's reading, PROPOSED): `free` is a month
 * after the first and `freeFirstMonth` the person's first month. The earlier Free number, 50, is withdrawn everywhere. The page
 * says nothing about the numbers being changeable: the limits rule already says a free allowance may change, with notice.
 */
const AI_QUESTIONS = { free: 35, freeFirstMonth: 75, pro: 500, team: 3000, business: 6000, company: 12000 };
/** Free's allowance in one phrase, "75 AI questions in your first month, then 35 a month": the page and the plan lines derive it from the two numbers. */
const freeAllowance = () => `${thousands(AI_QUESTIONS.freeFirstMonth)} AI questions in your first month, then ${thousands(AI_QUESTIONS.free)} a month`;
/** 3000 becomes "3,000". @param {number} n */
const thousands = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** What works in every plan today, and what Free and the paid plans share: it is stated once and repeated per plan. */
const WORKS_EVERYWHERE = [
  'The CLI, the terminal app and the skills: free and open source',
  'The hosted web app at datatug.app',
  'AI with your own key, in the CLI and in the web app',
];

/** The AI line of every plan says the same two things in the same order: what works today (your own key) and what is coming (the allowance). No allowance is built anywhere: a paid plan gets no more AI than Free today. */
const OWN_KEY_TODAY = 'Your own key today.';

/** The allowance of a team plan, one for the whole team: it is shared, never one per contributor. @param {keyof typeof AI_QUESTIONS} id */
const teamAllowance = (id) => `${thousands(AI_QUESTIONS[id])} AI questions a month, shared by the team`;

/** What the team plans are waiting for: nothing about people in a team exists in the web app yet. @param {keyof typeof AI_QUESTIONS} id */
const comingTeam = (id) => [
  'Contributors and viewers as separate kinds of person',
  'Each contributor with their own projects',
  teamAllowance(id),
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

  // VAT. WORKING DECISION (the founder's inclination and the lead's recommendation; he has not said "decided"): published
  // prices include VAT, and the page says so in one sentence, "Prices include VAT." While this is false the page says
  // nothing about VAT. Turn it on, and nothing else, the day he says "decided" (that is before launch day: the tripwire test
  // does not pin it); a wrong choice later costs a migration to new prices.
  vatIncluded: false,

  // The Founding Customer offer: "First 50 accounts get 50% off" (the founder's words, no closing date). `open: false` is
  // the single setting that removes the offer from the page: the Founding block and every Founding price. The tests follow
  // this setting, so the one-line change below needs no test change.
  //
  // FLIP DAY: the offer closes when the 50th place is taken. Count places in the programme's own record, not in the payment
  // provider's counter: a refund inside the guarantee returns a place, which the provider's counter does not. From the
  // 50th place until `open: false` is merged and deployed, the page still shows the Founding price. So merge `open: false`
  // the day the 50th place is taken, and put that step on the launch click-list so it is not forgotten. The page shows no
  // "N of 50 places left" number: that needs the server (a later task), and until then it simply shows no number.
  founding: {
    open: true,
    percentOff: 50,
    places: 50,
    planIds: ['pro', 'team', 'business', 'company'],
  },

  plans: [
    {
      id: 'free',
      name: 'Free',
      monthly: 0,
      forWho: 'Trying DataTug, open data, very small teams.',
      people: `Public projects: anyone. Private projects: up to ${FREE_PEOPLE} people.`,
      aiQuestions: AI_QUESTIONS.free,
      aiQuestionsFirstMonth: AI_QUESTIONS.freeFirstMonth,
      ai: `${OWN_KEY_TODAY} Coming: ${freeAllowance()}.`,
      works: WORKS_EVERYWHERE,
      coming: [`Private projects shared with up to ${FREE_PEOPLE} people`, freeAllowance()],
    },
    {
      id: 'pro',
      name: 'Pro',
      monthly: 19,
      forWho: 'An individual professional, or a consultant who works with clients.',
      people: `You, plus up to ${PRO_OTHERS} other people in each private project. They can be different people in each project. No limit on shared projects at the start.`,
      aiQuestions: AI_QUESTIONS.pro,
      ai: `${OWN_KEY_TODAY} Coming: ${thousands(AI_QUESTIONS.pro)} AI questions a month for you; the people you invite use the free allowance or their own key.`,
      works: WORKS_EVERYWHERE,
      coming: [
        `Sharing a private project with up to ${PRO_OTHERS} other people (Free: up to ${FREE_PEOPLE - 1} others)`,
        `${thousands(AI_QUESTIONS.pro)} AI questions a month for you (Free: ${thousands(AI_QUESTIONS.freeFirstMonth)} in the first month, then ${thousands(AI_QUESTIONS.free)})`,
      ],
    },
    {
      id: 'team',
      name: 'Team',
      monthly: 99,
      forWho: 'A small team.',
      people: 'Up to 7 contributors.',
      aiQuestions: AI_QUESTIONS.team,
      ai: `${OWN_KEY_TODAY} Coming: ${teamAllowance('team')}.`,
      works: WORKS_EVERYWHERE,
      coming: comingTeam('team'),
    },
    {
      id: 'business',
      name: 'Business',
      monthly: 199,
      forWho: 'A department or a growing organisation.',
      people: 'Up to 20 contributors.',
      aiQuestions: AI_QUESTIONS.business,
      ai: `${OWN_KEY_TODAY} Coming: ${teamAllowance('business')}.`,
      works: WORKS_EVERYWHERE,
      coming: comingTeam('business'),
    },
    {
      id: 'company',
      name: 'Company',
      monthly: 399,
      forWho: 'An established organisation.',
      people: 'Up to 50 contributors.',
      aiQuestions: AI_QUESTIONS.company,
      ai: `${OWN_KEY_TODAY} Coming: ${teamAllowance('company')}.`,
      works: WORKS_EVERYWHERE,
      coming: comingTeam('company'),
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: null,
      forWho: 'Governance, security, deployment and support.',
      people: 'Custom.',
      aiQuestions: null,
      ai: `${OWN_KEY_TODAY} Coming: custom, with controls.`,
      works: WORKS_EVERYWHERE,
      // Ends here until `enterpriseContact` is set: the page then adds "Tell us what your organisation needs ...".
      coming: ['None of the Enterprise features is built yet.'],
    },
  ],

  // What the AI section says besides the numbers. The founder's answer 40 (DECIDED): hosted AI offers DeepSeek, OpenAI and
  // Anthropic from launch, and a person may use their own endpoint and/or API key. The sentences are the lead's wording of those
  // rules, PROPOSED; the weight (Anthropic counts 4) and "Free includes the fast models" are PROPOSED rules. The first three are
  // worded "At launch" because none of it is built: the page must not read as if it works today. The three providers are named,
  // no model is. A test pins exactly these three names.
  aiNotes: [
    'At launch you choose your AI: DeepSeek, OpenAI or Anthropic.',
    "At launch a question to Anthropic's model counts as 4.",
    'At launch Free includes the fast models.',
    'Use your own API key, or at launch your own endpoint: it is never counted and never limited.',
    'Included AI is under a fair-use cost limit.',
  ],

  // The address of this site, which a subscribe address on this site is resolved against.
  siteOrigin: 'https://datatug.io',

  // The only hosts an absolute subscribe address may be on: this site's own and datatug.app. An address on any other host
  // is no address, so a mistyped or wrong one never becomes a live Subscribe button. (A path on this site, starting with
  // one "/", is always allowed.)
  subscribeHosts: ['datatug.io', 'datatug.app'],

  // The subscribe address of each paid plan and period: where the Subscribe button leads. A plan is bought after signing in,
  // through a payment form bound to the buyer's account (the Subscribe page, PRICE-03, is not built here), so these are
  // addresses of that page, not payment links. While one is empty the page shows "Available at launch" and the button does nothing.
  //
  // SETTING AN ADDRESS HERE MAKES A BUTTON LIVE, AND A LIVE BUTTON LEADS TO TAKING MONEY. Before the first address is set,
  // all of these are true:
  //   1. the Subscribe page exists and has been walked end to end in the payment provider's test mode;
  //   2. the terms page is published (it promises "forever", a guarantee and automatic renewal; today it is a placeholder);
  //   3. the founder has confirmed that published prices include VAT, so `vatIncluded` above is true, and the Irish VAT
  //      registration is added at the payment provider (a wrong choice costs a migration to new prices);
  //   4. `supportContact` below is set, so a customer can ask for a refund or a plan change, and so is `enterpriseContact`;
  //   5. the founder's hard requirement is live and tested in test mode: a SneatBot message for every subscription,
  //      cancellation, refund and failed payment and its recovery, and for any other meaningful money event (a change of
  //      plan or period, a dispute, a yearly renewal), each naming the customer's number for DataTug and their Founding place (n of 50),
  //      so the first paying customers do not arrive unannounced;
  //   6. the founder has approved the exact wording of this page, and the "Works today" / "Coming" lists are still true.
  // Then delete the tripwire test "no subscribe address is set in the repository" in test/pricing.test.mjs.
  subscribeAddresses: {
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
