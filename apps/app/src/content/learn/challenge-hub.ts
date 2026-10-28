/**
 * The Learn hub's typed content: four learning groups, their honest availability, and the
 * destinations a visitor can actually open today.
 *
 * Why data rather than markup: a group must not hand-write a capability claim. Availability,
 * difficulty and the estimated learning time sit next to each item, so the hub cannot say
 * "available" in one place and "planned" in another, and a planned group cannot quietly grow
 * a link to a route this site does not build. The capability vocabulary is the site-kit
 * registry's; an editorial item carries its own explicit status through <StatusPill status>.
 *
 * Two rules this file exists to keep:
 *   1. A duration is an ESTIMATE for reading and practice, never a measured page time.
 *   2. `href` is only ever a destination that exists: a lesson this site builds, the published
 *      immutable story alias or the Incident Replay landing in LINKS, or the exact pinned graded
 *      exercise. A planned group has no `href` of its own — there is no invented group route.
 */
import { LINKS } from '../../links.ts';
import type { Status } from '@datatug/site-kit/features';

/** Editorial availability, expressed in the registry's own status words. */
export type Availability = Extract<Status, 'available' | 'planned'>;

export interface HubLesson {
  slug: string;
  title: string;
  summary: string;
  difficulty: string;
  /** An estimate for reading and practice; never a measured page time. */
  estimatedTime: string;
  href: string;
}

export interface HubGroup {
  id: 'sql-data' | 'ai-data' | 'incident-stories' | 'team-challenges';
  title: string;
  summary: string;
  availability: Availability;
  /** The group's own page, only when this site builds one. Planned groups have none. */
  href?: string;
  lessons: readonly HubLesson[];
  /** What is missing from a group that has nothing published yet, said plainly. */
  plannedNote?: string;
  /** A released page that explains the group's next step, when one exists. */
  related?: { label: string; href: string };
}

/** The words the hub prints for each availability; text first, never colour alone. */
export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'Available now',
  planned: 'Planned — not released',
};

export const HUB_INTRO =
  'Four groups, one honest map: what you can open today, what is only planned, and how long each piece is estimated to take. Learning times are estimates for reading and practice, not measured page times.';

/**
 * The first published Incident Replay story. It is wholly synthetic: invented
 * orders, payments and people, declared as fiction in the transcript the app
 * shows. These are the facts a visitor can check against the delivered story;
 * the copy does not describe a customer incident, an internal postmortem or
 * any production data.
 *
 * The six chapter titles and questions are the story declaration's, revision 1.
 * The link is the immutable public alias, not a "latest" address.
 */
export const PHANTOM_ORDERS = {
  title: 'The Phantom Orders',
  summary:
    'A six-chapter synthetic incident investigation: duplicate successful charges, a labelled fictional transcript, declared case evidence, native SQL and structured evidence answers, ending in a prevention Check you write and test.',
  difficulty: 'Intermediate',
  estimatedTime: 'Estimated 60–90 minutes',
  href: LINKS.phantomOrders,
  retryEvidenceHref: LINKS.phantomOrdersRetryEvidence,
  pin: 'Story revision 1 · demo-project commit 37eb65c · declaration SHA-256 86f29de7…',
  chapters: [
    {
      id: 'duplicate-payments',
      title: 'Find duplicate successful payments',
      why: 'Count only successful charges per order and name the orders charged more than once.',
    },
    {
      id: 'payment-impact',
      title: 'Connect payments and orders',
      why: 'Turn the duplicates into the affected customer cohort and the excess amount support has to explain.',
    },
    {
      id: 'failure-window',
      title: 'Find when the bug began',
      why: 'Narrow when duplicate charges began without confusing the first observation with proof of cause.',
    },
    {
      id: 'retry-evidence',
      title: 'Investigate retries and logs',
      why: 'Tie each duplicate charge to its retried request and separate it from a harmless recovered failure.',
    },
    {
      id: 'root-cause',
      title: 'Prove the root cause',
      why: 'Decide whether the evidence proves a causal defect or only correlation, and state what would refute it.',
    },
    {
      id: 'prevention',
      title: 'Prevent recurrence',
      why: 'Write the affected-order query and a zero-row Check, then prove it fails on broken data, passes on repaired data and fails on the mutated fixture.',
    },
  ],
} as const;

export const GROUPS: readonly HubGroup[] = [
  {
    id: 'sql-data',
    title: 'SQL & Data Skills',
    summary: 'Query correctness, relational concepts and practical analysis. Four published lessons use the complete Chinook database and SQLite-compatible examples.',
    availability: 'available',
    href: '/en/learn/sql/',
    lessons: [
      {
        slug: 'group-by-and-having',
        title: 'SQL GROUP BY and HAVING: Aggregation Made Simple',
        summary: 'Start with SELECT basics; choose the output grain, calculate summaries and filter groups.',
        difficulty: 'Beginner',
        estimatedTime: 'Estimated 20 minutes',
        href: '/en/learn/sql/group-by-and-having/',
      },
      {
        slug: 'where-vs-having',
        title: 'SQL WHERE vs HAVING: Same Results, Different Filtering Stages',
        summary: 'Build on aggregation to choose row versus group predicates and inspect their cost.',
        difficulty: 'Beginner',
        estimatedTime: 'Estimated 20 minutes',
        href: '/en/learn/sql/where-vs-having/',
      },
      {
        slug: 'joins-vs-subqueries',
        title: 'SQL JOINs vs Subqueries: When to Use Each (and Why)',
        summary: 'Combine tables and compare JOIN, EXISTS and IN without overcounting.',
        difficulty: 'Beginner to intermediate',
        estimatedTime: 'Estimated 25 minutes',
        href: '/en/learn/sql/joins-vs-subqueries/',
      },
      {
        slug: 'window-functions',
        title: 'SQL Window Functions Explained with Practical Examples',
        summary: 'Build on grouping and filtering to add totals, ranks and trends while preserving detail.',
        difficulty: 'Intermediate',
        estimatedTime: 'Estimated 30 minutes',
        href: '/en/learn/sql/window-functions/',
      },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    summary: 'Schema evidence, business meaning, query evaluation and safe agent access. Editorial direction only.',
    availability: 'planned',
    href: '/en/learn/ai/',
    lessons: [],
    plannedNote: 'No lesson is published in this group yet. The AI & Data page records the intended series; it does not teach a released lesson.',
  },
  {
    id: 'incident-stories',
    title: 'Incident Stories',
    summary: 'Synthetic investigations that start from a symptom and require evidence, not a plausible guess. The first story is playable now; private authoring and team learning are not released.',
    availability: 'available',
    lessons: [
      {
        slug: 'phantom-orders',
        title: 'The Phantom Orders: a six-chapter synthetic incident investigation',
        summary: PHANTOM_ORDERS.summary,
        difficulty: PHANTOM_ORDERS.difficulty,
        estimatedTime: PHANTOM_ORDERS.estimatedTime,
        href: PHANTOM_ORDERS.href,
      },
    ],
    related: { label: 'Read the Incident Replay landing', href: LINKS.incidentReplay },
  },
  {
    id: 'team-challenges',
    title: 'Team Challenges',
    summary: 'Planned private team learning over pinned data: shared exercises, rosters, progress and comparison.',
    availability: 'planned',
    lessons: [],
    plannedNote: 'Not released. There is no team signup, roster, invitation or share control on this page, and none is offered as a placeholder.',
  },
] as const;

/**
 * The one standalone graded exercise that is released today, kept exactly as published: the
 * address pins the demo-project commit, the challenge revision and its nine fixtures. A mutable
 * "latest" link would not be the same exercise, and it is not part of The Phantom Orders story.
 * No account is needed to open it.
 */
export const RELEASED_EXERCISE = {
  title: 'Delete duplicates, keep the lowest ID',
  summary: 'A graded challenge over nine pinned fixtures: remove duplicate customer rows, keep the lowest ID, and handle NULL keys safely. The DataTug app grades the SQL you actually run.',
  difficulty: 'Beginner to intermediate',
  estimatedTime: 'Estimated 10 minutes',
  href: LINKS.challengeDeleteDuplicates,
  pin: 'demo-project commit 2367ff8, challenge revision 1, nine fixtures, SQLite 3.54.1',
} as const;

/**
 * The landing and its single availability. The story is released; private
 * authoring and team learning are separate planned capabilities and must never
 * inherit this status.
 */
export const REPLAY_LANDING = {
  title: 'Incident Replay',
  summary:
    'The Phantom Orders: a six-chapter synthetic investigation you can play now, plus the private authoring and team learning that are still planned.',
  href: LINKS.incidentReplay,
  availability: 'available',
} as const satisfies { availability: Availability; title: string; summary: string; href: string };

/** An explicit, visitor-initiated contact action. No mailing list, no form, no automatic subscription. */
export const REPLAY_INTEREST = {
  email: 'support@sneat.co',
  href: 'mailto:support@sneat.co?subject=Incident%20Replay%20interest',
  label: 'Email support@sneat.co about Incident Replay',
} as const;
