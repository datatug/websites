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
 *   2. `href` is only ever a destination that exists: a lesson this site builds, the Incident
 *      Replay landing, or the exact pinned graded exercise in LINKS. A planned group has no
 *      `href` of its own — there is no invented group route.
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
  /** Further released pages, after `related`. */
  further?: readonly { label: string; href: string }[];
}

/** The words the hub prints for each availability; text first, never colour alone. */
export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'Available now',
  planned: 'Planned — not released',
};

export const HUB_INTRO =
  'Four groups, one honest map: what you can open today, what is only planned, and how long each piece is estimated to take. Learning times are estimates for reading and practice, not measured page times.';

export const GROUPS: readonly HubGroup[] = [
  {
    id: 'sql-data',
    title: 'SQL & Data Skills',
    summary: 'Query correctness, relational concepts and practical analysis. Four published lessons use the complete Chinook database and SQLite-compatible examples.',
    availability: 'available',
    href: '/en/learn/sql/',
    related: { label: 'Query Firestore with SQL', href: '/en/learn/query-firestore-with-sql/' },
    further: [
      { label: 'Join PostgreSQL and MySQL', href: LINKS.joinPostgresqlAndMysql },
      { label: 'Compare data in two databases', href: LINKS.compareDataInTwoDatabases },
      { label: 'PostgreSQL online playground with sample databases', href: LINKS.postgresqlOnlinePlayground },
      { label: 'PostgreSQL Employees sample database', href: LINKS.postgresqlEmployeesSampleDatabase },
      { label: 'Northwind sample database', href: LINKS.northwindSampleDatabase },
      { label: 'Snowflake ID: what it is and how to decode it', href: LINKS.snowflakeId },
      { label: 'Snowflake ID decoder', href: `${LINKS.snowflakeId}#decoder` },
      { label: 'How to generate Snowflake IDs', href: LINKS.generateSnowflakeId },
      { label: 'Query BigQuery from the command line', href: LINKS.queryBigQueryFromTheCommandLine },
      { label: 'MongoDB query tool CLI', href: LINKS.mongodbQueryTool },
      { label: 'Redis query tool', href: LINKS.redisQueryTool },
    ],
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
    summary: 'Two published explainers: an MCP server, and read-only database access for an AI agent. Schema evidence, query evaluation and the rest of the series are not published yet.',
    availability: 'available',
    href: '/en/learn/ai/',
    lessons: [
      {
        slug: 'what-is-an-mcp-server',
        title: 'What is an MCP server',
        summary: 'Model Context Protocol, in one page, and where DataTug\'s database MCP server fits.',
        difficulty: 'Beginner',
        estimatedTime: 'Estimated 12 minutes',
        href: '/en/learn/ai/what-is-an-mcp-server/',
      },
      {
        slug: 'read-only-database-access-for-ai-agents',
        title: 'Read-only database access for AI agents',
        summary: 'A dedicated database role that can read and cannot change rows, with PostgreSQL and MySQL SQL, and where DataTug\'s MCP server uses that login.',
        difficulty: 'Beginner',
        estimatedTime: 'Estimated 15 minutes',
        href: LINKS.readOnlyAgentAccess,
      },
    ],
    plannedNote: 'Further lessons on text-to-SQL, semantic models and evaluation are not published yet.',
    related: { label: 'MCP for database', href: LINKS.mcpServer },
  },
  {
    id: 'incident-stories',
    title: 'Incident Stories',
    summary: 'Planned investigations that start from a symptom and require evidence, not a plausible guess. No incident story is playable yet.',
    availability: 'planned',
    lessons: [],
    plannedNote: 'The Incident Replay landing explains the intended guided replay and the data boundary. It is a description of planned work, not a playable story, and no Phantom Orders walkthrough is released.',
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
 * The one graded exercise that is released today. The address pins the demo-project commit,
 * the challenge revision and its nine fixtures: a mutable "latest" link would not be the same
 * exercise. No account is needed to open it.
 */
export const RELEASED_EXERCISE = {
  title: 'Delete duplicates, keep the lowest ID',
  summary: 'A graded challenge over nine pinned fixtures: remove duplicate customer rows, keep the lowest ID, and handle NULL keys safely. The DataTug app grades the SQL you actually run.',
  difficulty: 'Beginner to intermediate',
  estimatedTime: 'Estimated 10 minutes',
  href: LINKS.challengeDeleteDuplicates,
  pin: 'demo-project commit 2367ff8, challenge revision 1, nine fixtures, SQLite 3.54.1',
} as const;

/** The landing that explains Replay; a released page, though the capability it describes is planned. */
export const REPLAY_LANDING = {
  title: 'Incident Replay',
  summary: 'What a guided replay would add to a static postmortem, what stays planned, and which exercise is released today.',
  href: LINKS.incidentReplay,
} as const;

/** An explicit, visitor-initiated contact action. No mailing list, no form, no automatic subscription. */
export const REPLAY_INTEREST = {
  email: 'support@sneat.co',
  href: 'mailto:support@sneat.co?subject=Incident%20Replay%20interest',
  label: 'Email support@sneat.co about Incident Replay',
} as const;
