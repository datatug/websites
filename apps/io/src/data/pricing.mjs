// @ts-check
/**
 * Everything the /pricing page says about money, in ONE place. The page (src/pages/pricing.astro) renders this file and
 * the arithmetic in src/lib/pricing.mjs; change a price, the launch offer, the invitations flag or a subscribe address here and nowhere else.
 *
 * The policy behind it is DataTug's pricing policy in the private strategy repository (datatug/backstage). The public
 * draft wording was accepted by the founder on 2026-10-05 for independent review and landing (this site deploys on every push to main).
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
 * @typedef {{ open: boolean, firstFilledAt: string | null, coming: string, ask: string, give: string, giveAfterFirstFill: string, credit: string, noAdd: string, afterYears: string }} Invitations
 * @typedef {{ freePeople: number, freeContributors: number, proContributors: number }} Limits
 * @typedef {{
 *   currency: string,
 *   yearlyMonthsBilled: number,
 *   guaranteeDays: number,
 *   returnDays: number,
 *   limits: Limits,
 *   vatIncluded: boolean,
 *   founding: Founding,
 *   invitations: Invitations,
 *   plans: Plan[],
 *   aiNotes: string[],
 *   siteOrigin: string,
 *   subscribeHosts: string[],
 *   subscribeAddresses: Record<string, Partial<Record<Period, string>>>,
 *   enterpriseContact: string,
 *   supportContact: string,
 * }} Pricing
 */

/** Free private projects include the owner in their three users and permit one contributor. Pro permits five contributors per private project, including the owner; a separate Pro user cap has not been decided. */
const FREE_PEOPLE = 3;
const FREE_CONTRIBUTORS = 1;
const PRO_CONTRIBUTORS = 5;

/**
 * AI questions a month, PROPOSED (the lead's numbers: half of the founder's ceiling of 50% of what a customer pays, taken
 * against the least any customer pays). Pro's is for the owner alone; Team, Business and Company share theirs between the
 * whole team, so no sentence promises one per contributor. Nothing is built: every one of them is only ever "coming".
 *
 * Free has two numbers (the founder's answer 43: up to EUR 0.20 for a Free person in their first month and EUR 0.10 a month
 * after it, "configurable"; at about EUR 0.0027 a question that is 75 and 35, the lead's reading, PROPOSED): `free` is a month
 * after the first and `freeFirstMonth` the calendar month the person starts (the month of their first hosted question: someone
 * who starts late in a month has 75 for the days left and 35 from the first of the next month). The earlier Free number, 50, is
 * withdrawn everywhere. The page says nothing about the numbers being changeable: the limits rule already says a free allowance
 * may change, with notice. The numbers live on the server too and can be changed there without a deploy (answers 42 and 43), so
 * a change of either must be preceded by a merge of this page.
 */
const AI_QUESTIONS = { free: 35, freeFirstMonth: 75, pro: 500, team: 3000, business: 6000, company: 12000 };
/** Free's allowance in one phrase, "75 AI questions in the calendar month you start, then 35 a month": the page and the plan lines derive it from the two numbers. */
const freeAllowance = () => `${thousands(AI_QUESTIONS.freeFirstMonth)} AI questions in the calendar month you start, then ${thousands(AI_QUESTIONS.free)} a month`;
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
  'Contributors and other users as separate kinds of person',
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

  // The people limits the page states (see FREE_PEOPLE and PRO_CONTRIBUTORS above).
  limits: { freePeople: FREE_PEOPLE, freeContributors: FREE_CONTRIBUTORS, proContributors: PRO_CONTRIBUTORS },

  // VAT. WORKING DECISION (the founder's inclination and the lead's recommendation; he has not said "decided"): published
  // prices include VAT, and the page says so in one sentence, "Prices include VAT." While this is false the page says
  // nothing about VAT. Turn it on, and nothing else, the day he says "decided" (that is before launch day: the tripwire test
  // does not pin it); a wrong choice later costs a migration to new prices.
  vatIncluded: false,

  // Founding Customer pricing: 30% off for the life of a qualifying paid subscription. The founder's later answer (lead decision
  // 25) reopens new checkout claims whenever fewer than 30 distinct DataTug buyers have active paid plans, including invited and
  // non-grant buyers. One buyer with two plans counts once; an existing grant survives a later rise in that count. The data key
  // keeps its old name, `founding`. `open` is an editorial display flag for this draft, not the authoritative live count or
  // checkout decision. The page states that eligibility is checked at checkout and shows no live remaining-places claim.
  // Before public launch, the server-backed active-buyer rule and its checkout quote must be wired and reviewed; a one-time
  // static closure when the count first reaches 30 would be wrong because the offer can reopen.
  founding: {
    open: true,
    percentOff: 30,
    places: 30,
    planIds: ['pro', 'team', 'business', 'company'],
  },

  // Invitations, behind ONE flag. OFF in this pull request: the server side (the ledger, the discount at checkout) is not merged
  // yet, so the page says only that invitations are coming, with no date. Turn `open` on the day the programme is live, and
  // nothing else. The system (the founder's answers 44 to 53): every paying customer holds 1 invitation at 50% off for 1 year,
  // 2 at 40% off for 2 years and 3 at 30% off for 3 years; the 50% and 40% ones are open from the first day and the 30% ones open
  // permanently when the active paid-buyer count first reaches 30. The giver is credited two, one or half of the invited customer's monthly payment
  // when the friend stays; discounts never add up, the largest one applies (answer 53). Nothing here says an invitation's
  // discount is for ever: only the launch offer is for life. No code is shown on the page.
  invitations: {
    open: false,
    // Preview value only until the server's sticky firstFilledAt is wired; closing/reopening the offer does not reset it.
    firstFilledAt: null,
    coming: 'Invitations are coming: customers will be able to invite people to DataTug and give them a discount for a few years.',
    ask: 'Know a DataTug customer? Ask them for an invitation: 50% off for a year, 40% off for two years or 30% off for three.',
    give: 'Every paying customer has invitations to give: one at 50% for a year and two at 40% for two years from the first day. Three at 30% for three years open once DataTug reaches 30 active paying customers.',
    giveAfterFirstFill: 'Every paying customer has invitations to give: one at 50% for a year, two at 40% for two years and three at 30% for three years.',
    credit: 'When your friend stays, you get their first two months as credit. For a 40% invitation it is one month, for a 30% one half a month.',
    noAdd: 'Discounts do not add up: you always get the largest one you hold.',
    afterYears: 'When the years of an invitation end, you pay the list price of the day, unless you hold a launch-offer place.',
  },

  plans: [
    {
      id: 'free',
      name: 'Free',
      monthly: 0,
      forWho: 'Trying DataTug, open data, very small teams.',
      people: `Public projects: anyone. Private projects: ${FREE_CONTRIBUTORS} contributor, up to ${FREE_PEOPLE} users.`,
      aiQuestions: AI_QUESTIONS.free,
      aiQuestionsFirstMonth: AI_QUESTIONS.freeFirstMonth,
      ai: `${OWN_KEY_TODAY} Coming: ${freeAllowance()}.`,
      works: WORKS_EVERYWHERE,
      coming: [`Private projects shared with up to ${FREE_PEOPLE} users, including ${FREE_CONTRIBUTORS} contributor`, freeAllowance()],
    },
    {
      id: 'pro',
      name: 'Pro',
      monthly: 19,
      forWho: 'An individual professional, or a consultant who works with clients.',
      people: `Up to ${PRO_CONTRIBUTORS} contributors per private project, including you. Contributors can differ by project. No limit on shared projects at the start.`,
      aiQuestions: AI_QUESTIONS.pro,
      ai: `${OWN_KEY_TODAY} Coming: ${thousands(AI_QUESTIONS.pro)} AI questions a month for you; the people you invite use the free allowance or their own key.`,
      works: WORKS_EVERYWHERE,
      coming: [
        `Sharing a private project with up to ${PRO_CONTRIBUTORS} contributors, including you (Free: up to ${FREE_PEOPLE} users including ${FREE_CONTRIBUTORS} contributor)`,
        `${thousands(AI_QUESTIONS.pro)} AI questions a month for you (Free: ${thousands(AI_QUESTIONS.freeFirstMonth)} in the month you start, then ${thousands(AI_QUESTIONS.free)})`,
      ],
    },
    {
      id: 'team',
      name: 'Team',
      monthly: 99,
      forWho: 'A small team.',
      people: 'Unlimited users · Up to 7 contributors.',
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
      people: 'Unlimited users · Up to 20 contributors.',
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
      people: 'Unlimited users · Up to 50 contributors.',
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
  // rules, PROPOSED; the weight (Anthropic counts 4) and "Free includes the fast models" are PROPOSED rules; the fair-use sentence
  // is OPEN, the founder's. They sit under the sentence that says the allowance is not built yet, so none reads as working today.
  // The three providers are named, no model is. A test pins exactly these three names.
  aiNotes: [
    'Choose your AI: DeepSeek, OpenAI or Anthropic.',
    "A question to Anthropic's model counts as 4.",
    'Free includes the fast models.',
    'Use your own API key or your own endpoint: it is never counted and never limited.',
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
  //   2. the terms page is published (it promises "for life", a guarantee and automatic renewal; today it is a placeholder);
  //   3. the founder has confirmed that published prices include VAT, so `vatIncluded` above is true, and the Irish VAT
  //      registration is added at the payment provider (a wrong choice costs a migration to new prices);
  //   4. `supportContact` below is set, so a customer can ask for a refund or a plan change, and so is `enterpriseContact`;
  //   5. the founder's hard requirement is live and tested in test mode: a SneatBot message for every subscription,
  //      cancellation, refund and failed payment and its recovery, and for any other meaningful money event (a change of
  //      plan or period, a dispute, a yearly renewal), each naming the customer's number for DataTug and whether they
  //      hold a launch grant. Count distinct active paying buyers in the programme's own record, including invited and
  //      non-launch buyers, and count a buyer with multiple subscriptions only once. An old "n of 30" launch-grant
  //      ordinal cannot be treated as a live capacity count after the offer reopens.
  //      so the first paying customers do not arrive unannounced;
  //   6. the founder's accepted draft wording and the "Works today" / "Coming" lists are still true.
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
