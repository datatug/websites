/**
 * The five problem-first solution landings of datatug.app (`/en/solutions/<slug>/`) and their overview (`/en/solutions/`), English only like
 * the other inner pages. Strategy: DataTug's orchestration brief of 2026-11-06, Workstream C (record in datatug/backstage). The page explains a
 * problem a prospect recognises first; the product names (Perimeter, MeaningGraph, Detective, Checks, Watch) are how the workflow becomes
 * possible, not five competing brands.
 *
 * Truthfulness: the pages describe the intended end state. Every step that depends on a capability carries that capability's status from the kit's
 * registry (`@datatug/site-kit/features`, read through `StatusPill`), so a planned step is never shown as available. One building block of
 * monitoring, Watch, is not in the registry yet: it carries a literal "planned" status here (Validators are part of Checks, as on the
 * Reusable Checks feature page). The Northwind order 11045 story is an
 * illustrative vision narrative, and the pages say so.
 *
 * Addresses are written as literal paths of this site (or full addresses) and not read from links.ts, because links.ts imports this file for the
 * list of pages. `tests/unit/solutions.test.mjs` checks each one is a page this site builds.
 */
import type { FeatureId, Status } from '@datatug/site-kit/features';

export type SolutionSlug = 'safe-data-access' | 'incident-investigation' | 'data-understanding' | 'data-exploration' | 'data-monitoring';

/** A capability a step depends on: a registry entry, or (for Watch, which the registry does not list yet) a name and a status. */
export type Capability = { feature: FeatureId } | { name: string; status: Status };

export interface Step {
  text: string;
  /** The capability this step needs. Omitted for a step that is about the person, not the product. */
  needs?: Capability;
}

/** A before/after step's icon (BeforeAfter.astro draws them). */
export type MomentIcon = 'ticket' | 'chat' | 'sql' | 'key' | 'sheet' | 'log' | 'check' | 'case' | 'link';
/**
 * What a before/after step is, as a moment: who does it, the tool it happens in, whether it hands the work to someone else, and whether a
 * shared secret (a password, a connection string) changes hands. The tallies above each side are counted from these, never typed (founder
 * 2026-11-06: "tallies, not time claims"; durations and speed-ups are for Hypothesis B to measure, so no step states one).
 */
export interface Moment { who: string; icon: MomentIcon; tool: string; handoff?: boolean; sharesSecret?: boolean }
export interface BeforeStep extends Moment { text: string }
export interface AfterStep extends Step, Moment {}

/** The tally strip of one side: distinct tools, hand-offs and shared secrets, as numbers and as the words shown. */
export function tallies(steps: readonly Moment[]) {
  const tools = new Set(steps.map((s) => s.tool));
  const handoffs = steps.filter((s) => s.handoff).length;
  const secrets = steps.filter((s) => s.sharesSecret).length;
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  return {
    tools: tools.size, handoffs, secrets,
    items: [
      { key: 'tools', n: tools.size, text: tools.size === 1 && tools.has('DataTug') ? '1 workspace' : plural(tools.size, 'tool', 'tools') },
      { key: 'handoffs', n: handoffs, text: plural(handoffs, 'hand-off', 'hand-offs') },
      { key: 'secrets', n: secrets, text: secrets === 0 ? 'no shared password' : plural(secrets, 'shared password', 'shared passwords') },
    ],
  };
}

export interface FlowNode {
  /** Short label above the node (who or what acts). */
  actor: string;
  /** The node's content, a line or two. */
  text: string;
  /** `ok` (allowed / found), `warn` (masked / needs approval), `bad` (blocked / discrepancy), or plain. */
  tone?: 'ok' | 'warn' | 'bad';
}

export interface Intersection {
  slug: SolutionSlug;
  /** One sentence: what the two solutions do together that neither does alone. */
  why: string;
}

export interface Solution {
  slug: SolutionSlug;
  /** The solution's name: the card title, the graph's node, the breadcrumb. */
  name: string;
  /** The building blocks, in a few words (the graph's second line). */
  parts: string;
  /** The job, in the visitor's words: the home page's entry point and the overview's card. */
  job: string;
  /** One line of the pain, as the visitor lives it today: under the job on the home page's cards. */
  pitch: string;
  /** The solution's watercolor (image-prompts.md, "Solutions"): what it shows, as the image's alt text. Files: `solutionArt(slug)`. */
  alt: string;
  /** The "The problem" section's own watercolor (`problemArt`): the pain, in a cooler, messier mood than the hero. */
  problemAlt: string;
  /** The page's h1. Unique; also the document title (InnerLayout adds " — DataTug"). */
  title: string;
  /** Meta description: unique, about 150 characters. */
  description: string;
  lede: string;
  persona: { who: string; moment: string };
  pain: readonly string[];
  before: readonly BeforeStep[];
  after: readonly AfterStep[];
  flow: { title: string; caption: string; nodes: readonly FlowNode[] };
  /** Optional paragraph after the workflow (Safe Data Access: why one system, and its limits). */
  note?: { title: string; paragraphs: readonly string[] };
  intersections: readonly Intersection[];
  /** Existing pages of this site (or meaninggraph.io) that go deeper. Linked, not repeated. */
  reading: readonly { href: string; text: string }[];
}

/** A solution's watercolor in `public/static/illustrations/`: 480 and 960 wide for cards, 768 and 1264 (the generated size) for its page's hero, 3:2. */
/** Where each picture's subject sits, for square and narrow crops (`object-position`): no slivers on phones. */
const SOLUTION_FOCUS: Record<SolutionSlug, string> = { 'safe-data-access': '66% 45%', 'incident-investigation': '62% 60%', 'data-understanding': '55% 45%', 'data-exploration': '38% 42%', 'data-monitoring': '55% 55%' };
export const solutionArt = (slug: SolutionSlug) => {
  const base = `/static/illustrations/solution-${slug}`;
  return {
    card: { src: `${base}-480.webp`, srcset: `${base}-480.webp 480w, ${base}-960.webp 960w`, width: 960, height: 640, focus: SOLUTION_FOCUS[slug] },
    hero: { src: `${base}-1264.webp`, srcset: `${base}-768.webp 768w, ${base}-1264.webp 1264w`, width: 1264, height: 848 },
  };
};

/** The "The problem" picture of a solution page, 3:2: 480 and 960 wide for phones, 1264 (the generated size) for wide screens. */
export const problemArt = (slug: SolutionSlug) => {
  const base = `/static/illustrations/problem-${slug}`;
  return { src: `${base}-960.webp`, srcset: `${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1264.webp 1264w`, width: 1264, height: 848 };
};

/**
 * The limitation of today's access policies, said wherever access is the point (strategy §10; review of 87e86cb): the safe-data-access
 * solution page and the developer, AI agent builder and security persona pages.
 */
export const PERIMETER_LIMIT = {
  text: 'Today’s access policies are enforced by your local DataTug CLI: an agent that can read your machine’s DataTug configuration could get past them. Server-enforced access through one Perimeter is in development.',
  href: 'https://datatug.io/en/docs/concepts/access-policies/',
  link: 'How access policies work',
} as const;

export const SOLUTIONS_PATH = '/en/solutions/';
export const solutionHref = (slug: SolutionSlug) => `${SOLUTIONS_PATH}${slug}/`;

/** The one primary action on every solution page, the same as the home page hero's: the public demo project, no account needed. */
export const SOLUTION_CTA = { href: 'https://datatug.app/demo/start', label: 'Explore the demo project', note: 'The public demo project opens in the browser with sample Northwind and Chinook data. No sign-up.' } as const;

export const SOLUTIONS: readonly Solution[] = [
  {
    slug: 'safe-data-access',
    name: 'Safe Data Access',
    parts: 'Perimeter',
    job: 'Let people and AI agents reach production data without handing over the keys',
    pitch: 'A shared read-write login ends up in a SQL client, a chat or an agent’s config.',
    alt: 'Watercolor of a harbour master raising a gate bar to let one tugboat through, beside cargo crates under tied-down tarpaulins and an open ledger on the gatehouse desk.',
    problemAlt: 'Watercolor of identical brass keys hanging on a long row of hooks along a quay wall, and one more left in the pocket of a coat on a bench.',
    title: 'Production data access for people and AI agents',
    description: 'Read-only access and local access policies today; one Perimeter for people and AI agents in development, with masking, approved changes and audit planned.',
    lede: 'Support engineers, contractors and coding agents all need to look at real data. DataTug Perimeter is designed to give each of them exactly the access the task needs, under one set of rules, instead of a shared password and a promise.',
    persona: {
      who: 'Engineering leads and platform owners',
      moment: 'who are asked, again, for “just read access to production” by a support engineer, a contractor or an AI agent, and have to choose between a shared login and a ticket that waits a day.',
    },
    pain: [
      'A support engineer needs one row to answer a customer. The quickest way is the application’s own login, which can also write. An AI coding agent needs the same row, so the connection string goes into its config or its prompt. Two weeks later nobody can say who read the customers’ emails, and the write access granted “for the incident” is still there.',
      'Teams then build two systems: database roles and a VPN for people, and a separate gateway or a hand-made read-only replica for agents. The rules drift apart, masking is done twice or not at all, and neither side has one audit trail.',
    ],
    before: [
      { text: 'A shared read-write login is pasted into a SQL client, a chat or an agent’s config.', who: 'Support engineer and an AI agent', icon: 'key', tool: 'SQL client', sharesSecret: true },
      { text: 'Sensitive columns are visible to everyone who can connect, or the data is copied and scrubbed by hand.', who: 'Anyone who can connect', icon: 'sheet', tool: 'Spreadsheet' },
      { text: 'Write access is granted for the whole incident and rarely taken back.', who: 'Platform owner', icon: 'ticket', tool: 'Access ticket', handoff: true },
      { text: 'Afterwards nobody can list what was read, what changed and who agreed to it.', who: 'Security review, afterwards', icon: 'log', tool: 'Database logs', handoff: true },
    ],
    after: [
      { text: 'Reads are read-only by default, and access policies limit which sources, tables and fields may be read. Today those policies are local CLI policy files.', needs: { feature: 'access-policies' }, who: 'Policy owner', icon: 'key', tool: 'DataTug' },
      { text: 'People and agents are meant to reach data through one Perimeter: reads scoped to the tables the task needs, and an agent acting for a person never allowed more than that person.', needs: { feature: 'perimeter' }, who: 'People and agents', icon: 'link', tool: 'DataTug' },
      { text: 'Sensitive fields are to be masked on the server, before a value reaches a screen or a model.', needs: { feature: 'meaning-masking' }, who: 'The server, before a screen or model', icon: 'sql', tool: 'DataTug' },
      { text: 'A change becomes a request: a person approves one narrowly scoped, time-bound action, and only that action runs.', needs: { feature: 'approval-gates' }, who: 'One person approves', icon: 'check', tool: 'DataTug', handoff: true },
      { text: 'Every read, request and approval is to land in one audit trail you can read, for people and agents alike.', needs: { feature: 'audit-trail' }, who: 'Everyone, one trail', icon: 'log', tool: 'DataTug' },
    ],
    flow: {
      title: 'An agent investigates order 11045 inside the Perimeter',
      caption: 'Static illustration of the intended flow, not a capture of the product. Perimeter is in development; masking, approvals and the audit trail shown here are planned.',
      nodes: [
        { actor: 'Agent asks', text: 'Why is order 11045 not shipped yet?' },
        { actor: 'Perimeter checks scope', text: 'Orders, Payments: read allowed', tone: 'ok' },
        { actor: 'Result', text: 'ContactEmail •••@•••.ca masked', tone: 'warn' },
        { actor: 'Agent requests a change', text: 'Rebook carrier for order 11045 only', tone: 'warn' },
        { actor: 'Sarah approves', text: 'This one order, for 15 minutes', tone: 'ok' },
        { actor: 'Audit', text: 'Who asked, what ran, who approved' },
      ],
    },
    note: {
      title: 'One Perimeter, not two products',
      paragraphs: [
        'A person in the web app and an agent connected through the CLI or an MCP server are two identities acting on the same data. Perimeter is meant to apply the same policies, the same masking and the same approvals to both, and to write both into the same audit trail. A rule changed once is changed for everyone.',
        'Its limits are part of the design. A Perimeter protects only the access that goes through it: an agent that also holds the database password can go around it, so the design keeps the credentials with DataTug, not with the agent. Running DataTug on your own machine does not keep data away from a model hosted in the cloud; that is why masking is planned to happen before a value reaches the model. Today’s released part is read-only access by default and local CLI policy files; the rest of this page is in development or planned, as each step is marked.',
      ],
    },
    intersections: [
      { slug: 'incident-investigation', why: 'An investigation needs production data. The Perimeter is designed to let a support engineer or an agent read what the case needs, masked, without a standing admin login.' },
      { slug: 'data-understanding', why: 'Masking follows meaning: a column MeaningGraph knows to be an email address is meant to be masked wherever it appears, whatever it is called.' },
      { slug: 'data-exploration', why: 'Shared queries and dashboards stay safe to share when each one runs under the reader’s access, not the author’s.' },
    ],
    reading: [
      { href: '/en/pain-points/ungoverned-agent-database-access/', text: 'safe AI agent database access' },
      { href: '/en/features/mcp-server/', text: 'MCP for database' },
      { href: 'https://datatug.ai/perimeter/', text: 'Perimeter for AI agents: set it up with your agent' },
    ],
  },
  {
    slug: 'incident-investigation',
    name: 'Incident Investigation',
    parts: 'Detective · Context Bag',
    job: 'Find out what happened to a customer’s order, payment or account',
    pitch: 'The answer is spread over several databases, and no one view shows how the order, payment and shipment line up.',
    alt: 'Watercolor of a navigator at a chart table tracing a crate’s route between islands with brass pins and a red thread, to a dashed ring on the chart.',
    problemAlt: 'Watercolor of a support clerk in a harbour office between five open ledgers from different offices, loose pages on the floor and a bell ringing on the counter.',
    title: 'Investigate customer incidents across databases',
    description: 'Trace one customer’s problem across databases and logs today; one shared case for the evidence and findings is in development, so nobody starts again.',
    lede: 'A customer issue rarely lives in one table. DataTug is building investigations that keep the order, the payment, the carrier’s answer and the log line in one case, so the trail survives the shift change.',
    persona: {
      who: 'L2/L3 support and on-call engineers',
      moment: 'who get “where is my order?” at 4 pm and trace it through three databases, an API and a log before they can reply.',
    },
    pain: [
      'The order is in one database, the payment in another, the carrier booking behind an API and the error in a log nobody has opened. The investigation lives in six tabs and a chat thread, with IDs copied between them by hand.',
      'When the shift ends the next engineer starts again, and when the incident is closed its findings stay in a ticket that nobody will find the next time the same thing happens.',
    ],
    before: [
      { text: 'Copy the order ID from the support tool into one SQL client, then another.', who: 'L2 support', icon: 'sql', tool: 'SQL client' },
      { text: 'Rebuild the joins between orders, payments and shipments from memory.', who: 'On-call engineer', icon: 'sql', tool: 'SQL client', handoff: true },
      { text: 'Paste screenshots and query results into the ticket as evidence.', who: 'Engineer', icon: 'ticket', tool: 'Ticket' },
      { text: 'Close the ticket; the reasoning behind the fix is lost.', who: 'Next shift', icon: 'chat', tool: 'Chat', handoff: true },
    ],
    after: [
      { text: 'Start from the order and follow its related records, keeping the identifier and the joins in view.', needs: { feature: 'related-records' }, who: 'Support engineer', icon: 'link', tool: 'DataTug' },
      { text: 'Read the logs where they live, filtered to the same order and time window.', needs: { feature: 'log-viewer' }, who: 'On-call engineer', icon: 'log', tool: 'DataTug' },
      { text: 'Keep queries, evidence and notes in one case that anyone on the team can resume.', needs: { feature: 'detective-cases' }, who: 'Anyone on the team', icon: 'case', tool: 'DataTug' },
      { text: 'Carry the case’s context to the next tool or agent instead of re-explaining it.', needs: { feature: 'context-bag' }, who: 'The next tool or agent', icon: 'link', tool: 'DataTug' },
      { text: 'Close with an incident history that shows what the team knew at each step.', needs: { feature: 'project-incidents' }, who: 'The team', icon: 'check', tool: 'DataTug' },
    ],
    flow: {
      title: 'Following order 11045 to the cause',
      caption: 'Static illustration from the sample story of order 11045, not a capture of the product.',
      nodes: [
        { actor: 'Northwind · Orders', text: '11045 · BOTTM · not shipped' },
        { actor: 'Payments', text: 'Captured 18 May', tone: 'ok' },
        { actor: 'Carrier API', text: 'booking: null', tone: 'bad' },
        { actor: 'Logs', text: 'route-17-2 expired 19 May', tone: 'bad' },
        { actor: 'Finding', text: 'Paid, not booked: the route had expired', tone: 'warn' },
        { actor: 'Case', text: 'Evidence and finding saved for the team' },
      ],
    },
    intersections: [
      { slug: 'data-understanding', why: 'MeaningGraph is planned to recognise Orders.OrderID and the carrier’s order_id as the same order, so following related records can cross systems. Today you map that meaning by hand with column meanings.' },
      { slug: 'safe-data-access', why: 'The Perimeter is designed to let an investigation read production, masked and audited, without anyone holding a standing admin login.' },
      { slug: 'data-monitoring', why: 'An investigation’s root cause is meant to become a monitoring rule, so the same problem is spotted before the next customer has to ask.' },
    ],
    reading: [
      { href: '/en/features/investigate-production-issues/', text: 'investigate production issues' },
      { href: '/en/features/detective-cases/', text: 'Detective Cases' },
      { href: '/en/features/incident-replay/', text: 'Incident Replay' },
    ],
  },
  {
    slug: 'data-understanding',
    name: 'Data Understanding',
    parts: 'MeaningGraph',
    job: 'Know what a column means before you join on it',
    pitch: 'Two columns share a name but not a meaning, and the one person who knows is busy.',
    alt: 'Watercolor of a cartographer’s hands joining an old sepia map and a modern blue chart of one coast with a thread between the same lighthouse on each.',
    problemAlt: 'Watercolor of two dockers holding identical tags but pointing at different ships, while the old harbour pilot who knows dozes in a chair.',
    title: 'Understand what your data means',
    description: 'Give columns a business meaning once for the whole project; MeaningGraph, planned, will link the same thing across databases so nobody guesses from names.',
    lede: 'Column names do not say what data means. DataTug records meanings once for the whole project; MeaningGraph, planned, is to link them across sources so people and agents read the same definitions.',
    persona: {
      who: 'Analysts, new team members and AI agents',
      moment: 'who meet an unfamiliar schema, and the engineers who explain the same tables to each of them.',
    },
    pain: [
      'The order is OrderID in one database, order_ref in another and order_id in the carrier’s API. An amount is cents in one table and dollars in the next. A status of 3 means “packed” to the people who wrote the code and nothing to anyone else.',
      'That knowledge lives in a few heads. Every analyst writes a private glossary, and an AI model asked to join two tables guesses from the names.',
    ],
    before: [
      { text: 'Ask the one person who knows, and wait.', who: 'Analyst, waiting for a colleague', icon: 'chat', tool: 'Chat', handoff: true },
      { text: 'Read application code to learn what a status value means.', who: 'Developer', icon: 'log', tool: 'Code editor' },
      { text: 'Keep a private glossary that disagrees with a colleague’s.', who: 'Two colleagues', icon: 'sheet', tool: 'Spreadsheet' },
      { text: 'Let an agent guess a join, then check it by hand.', who: 'AI agent, then a person', icon: 'sql', tool: 'SQL client', handoff: true },
    ],
    after: [
      { text: 'Browse the schema of every source in the project in one place.', needs: { feature: 'schema-browsing' }, who: 'Anyone on the project', icon: 'sql', tool: 'DataTug' },
      { text: 'Give a column a meaning (Order ID, Email, Amount in cents) once, for the whole project.', needs: { feature: 'column-meanings' }, who: 'Whoever knows, once', icon: 'check', tool: 'DataTug' },
      { text: 'MeaningGraph links the same meaning across sources, so the order is recognised in every database that holds it.', needs: { feature: 'meaninggraph-integration' }, who: 'MeaningGraph', icon: 'link', tool: 'DataTug' },
      { text: 'Meanings are suggested from how the team queries, and confirmed by a person.', needs: { feature: 'meaning-learning-loop' }, who: 'A person confirms', icon: 'check', tool: 'DataTug' },
    ],
    flow: {
      title: 'One order, three names',
      caption: 'Static illustration of the intended flow, not a capture of the product. Column meanings are available; MeaningGraph linking and join-by-meaning are planned.',
      nodes: [
        { actor: 'Northwind', text: 'Orders.OrderID' },
        { actor: 'Payments', text: 'payments.order_ref' },
        { actor: 'Carrier API', text: 'requests.order_id' },
        { actor: 'MeaningGraph', text: 'all three ≡ Order.id', tone: 'ok' },
        { actor: 'Result', text: 'Join by meaning, no ON clause', tone: 'ok' },
      ],
    },
    intersections: [
      { slug: 'data-exploration', why: 'Planned: known meanings become suggested joins, so picking two tables brings a proposed connection.' },
      { slug: 'incident-investigation', why: 'Following related records during an incident is meant to cross databases because the meaning, not the column name, says what connects (MeaningGraph linking is planned).' },
      { slug: 'safe-data-access', why: 'A meaning such as “email address” is what masking is meant to follow, in every table that holds one.' },
    ],
    reading: [
      { href: '/en/features/meanings/', text: 'column meanings' },
      { href: '/en/knowledge-graph/', text: 'data knowledge graph' },
      { href: '/en/pain-points/ai-without-business-context/', text: 'AI without business context' },
    ],
  },
  {
    slug: 'data-exploration',
    name: 'Data Exploration & Sharing',
    parts: 'Queries · Dashboards',
    job: 'Ask a question across several databases and share the answer',
    pitch: 'Each database needs its own client, and a useful query ends up pasted in a chat.',
    alt: 'Watercolor of a crew member at a spyglass on a quay while copies of the same chart are passed hand to hand along it on cards.',
    problemAlt: 'Watercolor of five different telescopes and instruments on a jetty, each pointed at a different island, with notes in bottles drifting away.',
    title: 'Explore data across sources and share the answer',
    description: 'Query several databases from one project, join them with TugQL, and turn a good question into a saved query, card or dashboard the team can rerun.',
    lede: 'One project holds your sources, your queries and your dashboards. A question asked once becomes something the team can rerun, not a screenshot in a chat.',
    persona: {
      who: 'Developers, analysts and support leads',
      moment: 'who ask questions that span more than one database and want the answer to be reusable tomorrow.',
    },
    pain: [
      'Each database has its own client. Combining two of them means exporting CSVs and matching rows in a spreadsheet. A useful query ends up pasted in a chat with the customer ID edited by hand, and nobody can tell which version produced last week’s number.',
      'Dashboards built that way cannot be traced back to the query behind them, so the team stops trusting them.',
    ],
    before: [
      { text: 'Open a different client for each database.', who: 'Analyst', icon: 'sql', tool: 'A client per database' },
      { text: 'Export two CSVs and reconcile them by hand.', who: 'Analyst', icon: 'sheet', tool: 'Spreadsheet' },
      { text: 'Paste the query into a chat; edit the values for the next customer.', who: 'A colleague', icon: 'chat', tool: 'Chat', handoff: true },
      { text: 'Rebuild the dashboard when someone asks where a number came from.', who: 'Whoever asks', icon: 'sheet', tool: 'BI tool', handoff: true },
    ],
    after: [
      { text: 'Keep every source in one project and save queries with named parameters.', needs: { feature: 'query-workspace' }, who: 'Analyst', icon: 'sql', tool: 'DataTug' },
      { text: 'Join across sources with TugQL from the CLI.', needs: { feature: 'tugql-joins' }, who: 'Developer, in the CLI', icon: 'sql', tool: 'DataTug' },
      { text: 'Join across sources in the browser too.', needs: { feature: 'browser-cross-source' }, who: 'Analyst, in the browser', icon: 'link', tool: 'DataTug' },
      { text: 'Open the record behind a value with a card, and pin saved queries to a dashboard.', needs: { feature: 'dashboards' }, who: 'Reader', icon: 'sheet', tool: 'DataTug' },
      { text: 'Dashboards on a shared project rerun their saved queries.', needs: { feature: 'dashboards' }, who: 'The team', icon: 'check', tool: 'DataTug' },
    ],
    flow: {
      title: 'From one question to a shared dashboard',
      caption: 'Static illustration from the sample story of order 11045, not a capture of the product.',
      nodes: [
        { actor: 'Saved query', text: 'Orders for a customer · CustomerID = BOTTM' },
        { actor: 'Join', text: 'Northwind Orders ⟷ Payments', tone: 'ok' },
        { actor: 'Result', text: '11045 · paid · not shipped', tone: 'warn' },
        { actor: 'Dashboard', text: 'Orders at risk · days left' },
        { actor: 'Team', text: 'Opens the widget, sees the query, reruns it' },
      ],
    },
    intersections: [
      { slug: 'data-understanding', why: 'MeaningGraph is planned to suggest the join between two sources, so exploring a new pair of databases does not start from a blank ON clause.' },
      { slug: 'data-monitoring', why: 'A query you run every morning to look for trouble can become a Check you rerun; running it on a schedule with Watch is planned.' },
      { slug: 'safe-data-access', why: 'A shared query is meant to run under the reader’s own access, so sharing it does not share the author’s rights.' },
    ],
    reading: [
      { href: '/en/features/', text: 'data exploration tool' },
      { href: '/en/features/cross-source-joins/', text: 'join data across databases' },
      { href: '/en/compare/', text: 'Compare DataTug with database clients' },
    ],
  },
  {
    slug: 'data-monitoring',
    name: 'Data Quality & Monitoring',
    parts: 'Checks · Validators · Watch',
    job: 'Spot data problems before a customer has to tell you',
    pitch: 'You find out the data is wrong when a customer tells you.',
    alt: 'Watercolor of a lighthouse keeper’s logbook on the window sill, with bell buoys marking known rocks in the bay beyond.',
    problemAlt: 'Watercolor at dusk: the lighthouse lamp is out, a small boat scrapes an unmarked rock where a buoy should be, and a person on the pier points at it.',
    title: 'Catch data problems before customers do',
    description: 'Turn the queries behind past incidents into Checks (in development); scheduled runs with Watch are planned, so a known failure is caught when it recurs.',
    lede: 'Most data problems have happened before. DataTug is building the way to keep the query that found one, run it again, and flag it before the next customer has to ask.',
    persona: {
      who: 'Data and platform engineers',
      moment: 'who own the correctness of orders, payments and shipments, and keep learning about broken data from the support queue.',
    },
    pain: [
      'Infrastructure monitoring says the services are up. It does not say that an order was paid and never booked with the carrier. That shows up as a customer complaint, then an investigation, then a fix.',
      'A month later the same mismatch is back. The query that found it the first time is in a closed ticket or a script on someone’s laptop, run when somebody remembers.',
    ],
    before: [
      { text: 'Find out from a customer that data is wrong.', who: 'A customer', icon: 'ticket', tool: 'Support ticket', handoff: true },
      { text: 'Keep a folder of SQL scripts and run them when someone remembers.', who: 'Whoever remembers', icon: 'sql', tool: 'SQL scripts' },
      { text: 'Rediscover the same mismatch after every recurrence.', who: 'On-call', icon: 'sql', tool: 'SQL client' },
      { text: 'Write the rule down in a wiki nobody reads.', who: 'The team', icon: 'log', tool: 'Wiki' },
    ],
    after: [
      { text: 'Turn a query into a Check with an expected outcome: rows, a set, a total.', needs: { feature: 'reusable-checks' }, who: 'Engineer', icon: 'check', tool: 'DataTug' },
      { text: 'Describe what a valid record is once, with Validators, and test records against it.', needs: { feature: 'reusable-checks' }, who: 'Engineer', icon: 'check', tool: 'DataTug' },
      { text: 'Watch runs Checks on a schedule or when data changes.', needs: { name: 'Watch', status: 'planned' }, who: 'Watch, planned', icon: 'log', tool: 'DataTug' },
      { text: 'A failed Check raises an observation with its evidence, and is meant to open an investigation.', needs: { feature: 'data-observations' }, who: 'Investigation', icon: 'case', tool: 'DataTug' },
    ],
    flow: {
      title: 'The cause behind order 11045, spotted the next time',
      caption: 'Static illustration of the intended flow, not a capture of the product. Checks and Validators are in development; Watch is planned.',
      nodes: [
        { actor: 'Check', text: 'paid-but-not-booked: captured payment, no carrier booking after 24 h' },
        { actor: 'Watch', text: 'Runs it every hour', tone: 'ok' },
        { actor: 'Failed', text: 'Order 11082 matches', tone: 'bad' },
        { actor: 'Observation', text: 'Evidence: the query and the rows' },
        { actor: 'Team', text: 'Fixes it before the customer asks', tone: 'ok' },
      ],
    },
    intersections: [
      { slug: 'incident-investigation', why: 'An investigation’s finding becomes a monitoring rule, and a failed Check is meant to open a case with its evidence already attached.' },
      { slug: 'data-exploration', why: 'Any saved query is a candidate Check: what you explored once can be rerun as a Check today, and watched on a schedule once Watch, planned, ships.' },
      { slug: 'data-understanding', why: 'Planned: Checks written against meanings, not column names, keep working when a column is renamed.' },
    ],
    reading: [
      { href: '/en/features/reusable-checks/', text: 'reusable Checks' },
      { href: '/en/features/preserve-data-knowledge/', text: 'preserve data knowledge' },
      { href: '/en/pain-points/unknown-schema-change-impact/', text: 'schema change impact' },
    ],
  },
];

export function solutionBySlug(slug: string): Solution | undefined {
  return SOLUTIONS.find((solution) => solution.slug === slug);
}

/** The overview page. */
export const OVERVIEW = {
  title: 'Solutions: five data problems, one platform',
  description: 'Five problems DataTug solves, and how they connect: safe data access, incident investigation, data understanding, exploration and monitoring.',
  lede: 'DataTug is one platform, but nobody buys a platform. Start from the problem you have today; each one leads to the next when you need it.',
} as const;

/**
 * The Solution Graph's labelled edges: how one solution feeds another. Shown as a drawing (its `short` labels) and, below it, as this list
 * in words (`label`); the drawing is hidden on a phone, where its words would be too small to read. Not every intersection is implemented today; the pages say which parts are available.
 */
export const GRAPH_EDGES: readonly { from: SolutionSlug; to: SolutionSlug; label: string; short: string }[] = [
  { from: 'data-understanding', to: 'data-exploration', label: 'suggested joins', short: 'suggested joins' },
  { from: 'data-understanding', to: 'incident-investigation', label: 'follow related records', short: 'related records' },
  { from: 'data-exploration', to: 'data-monitoring', label: 'a query becomes a Check', short: 'query → Check' },
  { from: 'incident-investigation', to: 'data-monitoring', label: 'a finding becomes a monitoring rule', short: 'finding → rule' },
  { from: 'safe-data-access', to: 'incident-investigation', label: 'safe human and agent access during investigations', short: 'safe access' },
  { from: 'safe-data-access', to: 'data-exploration', label: 'queries shared under the reader’s own access', short: 'reader’s access' },
];

/** The end-to-end narrative of the overview: illustrative, not a live demo. Each step's picture is its solution's, except the first (`STORY_ART`). */
export const NARRATIVE: readonly { solution: SolutionSlug; title: string; text: string }[] = [
  { solution: 'incident-investigation', title: 'A customer asks where order 11045 is', text: 'An ordinary ticket: Bottom-Dollar Markets asks when order 11045 will arrive, as it is due tomorrow and has no tracking number yet. Sarah takes it and opens a case.' },
  { solution: 'safe-data-access', title: 'The Perimeter governs access', text: 'Sarah and the agent helping her read Orders and Payments in production. Contact details come back masked; nothing can be changed without approval. (Masking and approvals are planned.)' },
  { solution: 'data-understanding', title: 'MeaningGraph finds the links', text: 'The order is OrderID in Northwind, order_ref in Payments and order_id at the carrier. MeaningGraph knows they are the same order, so the related records line up. (Cross-source linking by MeaningGraph is planned; today a person maps the meaning.)' },
  { solution: 'data-exploration', title: 'Queries and logs find the discrepancy', text: 'A saved query shows the payment was captured; the carrier API has no booking; the log says route-17-2 expired the day before.' },
  { solution: 'incident-investigation', title: 'The findings are preserved', text: 'Queries, evidence and the conclusion stay in the case. The approved rebooking runs for that one order, and the audit trail, planned, says who agreed.' },
  { solution: 'data-monitoring', title: 'A Check spots it next time', text: 'The query that explained it becomes a Check, “paid but not booked after 24 hours”. Three weeks later it flags order 11082 before the customer needs to ask.' },
];

/** The home page's sorting gate (founder 2026-11-06: "the sorting gate we should funnel users through"): directly after the hero, five large cards. */
export const HOME_ENTRY = {
  id: 'what-do-you-need',
  title: 'What do you need to do?',
  lead: 'Pick the problem in front of you. We’ll show you how DataTug solves it.',
  start: 'Start here',
  all: 'See how the five connect',
  /** The hero's secondary action that jumps down to the gate. */
  jump: 'Find your starting point',
} as const;

/** The narrative's first picture (the ordinary support request); the other steps reuse their solution's picture. Same files and sizes as `solutionArt`. */
export const STORY_ART = {
  card: { src: '/static/illustrations/solution-story-question-480.webp', srcset: '/static/illustrations/solution-story-question-480.webp 480w, /static/illustrations/solution-story-question-960.webp 960w', width: 960, height: 640 },
  hero: { src: '/static/illustrations/solution-story-question-1264.webp', srcset: '/static/illustrations/solution-story-question-768.webp 768w, /static/illustrations/solution-story-question-1264.webp 1264w', width: 1264, height: 848 },
  alt: 'Watercolor of a harbour-office helpdesk by a window: an open parcel log, wrapped parcels, a cup of tea and a desk bell, with a tugboat moored outside.',
} as const;

/** The overview's wide hero watercolor (about 21:9, cropped from the generated 16:9), its left third kept calm for the headline. */
export const OVERVIEW_ART = {
  src: '/static/illustrations/solutions-harbour-1376.webp',
  srcset: '/static/illustrations/solutions-harbour-768.webp 768w, /static/illustrations/solutions-harbour-1376.webp 1376w',
  width: 1376,
  height: 590,
  alt: 'Watercolor of one coastline with five places, a harbour gatehouse, a chart room, a cartographer’s loft, a quay with a notice board and a lighthouse, joined by a tugboat’s wake.',
} as const;
