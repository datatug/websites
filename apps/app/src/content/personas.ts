/**
 * The persona pages of datatug.app (`/en/for/<slug>/`) and their index (`/en/for/`), English only like the solution pages. Founder 2026-11-06:
 * "qa-testers is must have. Let's build 8 - all except DBAs." Under `/en/for/` because the landing owns `/en/*` (a bare `/for/` would be the app's).
 *
 * Each page starts from the role's day, in its own words, and leads to the two or three solutions (content/solutions.ts) that answer it. The
 * product is named where it helps, never as the headline. Truthfulness: every "with DataTug" step that depends on a capability carries that
 * capability's status from the kit's registry (the same `needs` as the solution pages), so a planned step is never shown as available; copy that
 * names masking, approvals, audit, MeaningGraph or Watch also says planned / in development / meant / designed / building / today in the same
 * string (tests/unit/personas.test.mjs).
 *
 * This file does not import links.ts (links.ts imports it for the list of pages); addresses are written as literal paths of this site.
 */
import type { AfterStep, BeforeStep, SolutionSlug } from './solutions';

export type PersonaSlug = 'developers' | 'ai-agent-builders' | 'helpdesk' | 'sre-on-call' | 'security-and-compliance' | 'data-analysts' | 'qa-testers' | 'engineering-managers';

export interface Persona {
  slug: PersonaSlug;
  /** The role's short name: the index card, the breadcrumb, the home page's role link, a solution page's "Who uses this". */
  name: string;
  /** Who the page is for, in a few words (the eyebrow). */
  who: string;
  /** The page's h1 (at most 50 characters: InnerLayout adds " — DataTug"). */
  title: string;
  /** Meta description, 140-160 characters. */
  description: string;
  /** The pain, in the role's own words: the hero's quote. */
  quote: string;
  lede: string;
  /** "Your day": three or four pains. */
  day: readonly { title: string; text: string }[];
  /** One typical task, before and after. */
  task: { title: string; before: readonly BeforeStep[]; after: readonly AfterStep[] };
  /**
   * The one source of truth for which solutions matter to which role (founder 2026-11-06: "connect solutions and professions"): `primary` are
   * the solutions this role starts from (cards on its page), `secondary` are also useful (chips). A solution's roles are derived from this
   * (`personasFor`), never written by hand.
   */
  solutions: { primary: readonly SolutionSlug[]; secondary: readonly SolutionSlug[] };
  /** One sentence per primary solution, specific to this role: the solution's card on the role's page. */
  why: Partial<Record<SolutionSlug, string>>;
  /** The page's watercolor (image-prompts.md, "Personas"): what it shows. */
  alt: string;
  /** Show the shared limitation of today's access policies (PERIMETER_LIMIT, solutions.ts) after the lede. */
  limit?: boolean;
  /** The page's primary action, when it is not the demo project (AI agent builders: the Perimeter page on datatug.ai). */
  cta?: { href: string; label: string; note: string };
  /** A quiet line beside the primary action (helpdesk: "Show this page to your engineering lead."). */
  aside?: string;
  /** Pages of this site that go deeper (pain-point articles). */
  reading?: readonly { href: string; text: string }[];
  /** One more useful link (engineering managers: pricing). */
  extra?: { href: string; text: string };
}

export const PERSONAS_PATH = '/en/for/';
export const personaHref = (slug: PersonaSlug) => `${PERSONAS_PATH}${slug}/`;
/** A persona's watercolor in `public/static/illustrations/`: 480 and 960 wide for cards, 768 and 1264 (the generated size) for the hero, 3:2. */
/** Where each picture's subject sits, for square and narrow crops (`object-position`). */
const PERSONA_FOCUS: Record<PersonaSlug, string> = { developers: '40% 55%', 'ai-agent-builders': '62% 45%', helpdesk: '45% 45%', 'sre-on-call': '65% 45%', 'security-and-compliance': '35% 60%', 'data-analysts': '55% 55%', 'qa-testers': '40% 50%', 'engineering-managers': '25% 45%' };
export const personaArt = (slug: PersonaSlug) => {
  const base = `/static/illustrations/persona-${slug}`;
  return {
    card: { src: `${base}-480.webp`, srcset: `${base}-480.webp 480w, ${base}-960.webp 960w`, width: 960, height: 640, focus: PERSONA_FOCUS[slug] },
    hero: { src: `${base}-1264.webp`, srcset: `${base}-768.webp 768w, ${base}-1264.webp 1264w`, width: 1264, height: 848 },
  };
};

export const PERSONAS_INDEX = {
  title: 'DataTug for your role',
  description: 'Eight roles and the data work in their day: developers, AI agent builders, helpdesk, on-call, security, analysts, QA and engineering managers.',
  lede: 'The same production data reaches many people for different reasons. Find your role, see the problems DataTug is built for, and where to start.',
} as const;

export const PERSONAS: readonly Persona[] = [
  {
    slug: 'developers',
    name: 'Developers',
    who: 'App and backend developers',
    title: 'For developers: production bugs across databases',
    description: 'For app and backend developers: follow one record across databases when a production bug needs real data, without handing an AI agent the DB password.',
    quote: 'The bug only happens in production, the data is in three databases, and the quickest way to look is a password I should not be pasting anywhere.',
    lede: 'You own the code, so you get the production bug. DataTug keeps your databases, queries and related records in one project, in the browser or the CLI, so a question about real data does not start with six tabs and a shared login.',
    day: [
      { title: 'One bug, several databases', text: 'The order is in Postgres, the payment in MySQL and the event in a log. Each needs its own client and its own copy of the ID.' },
      { title: 'Joins rebuilt from memory', text: 'Which column on the other side points back to this row? You work it out again every time, and so does the next developer.' },
      { title: 'An agent that wants the keys', text: 'Your coding agent could find it if it could read the data, and the shortest path is the connection string in its config.' },
      { title: 'Queries that vanish', text: 'The query that explained the bug lives in a scratch tab, and the next time it happens you write it again.' },
    ],
    task: {
      title: 'Find why one order shows the wrong total',
      before: [
        { text: 'Open a SQL client per database and copy the order ID between them.', who: 'You', icon: 'sql', tool: 'SQL client' },
        { text: 'Guess the joins between orders, lines and payments.', who: 'You', icon: 'sheet', tool: 'SQL client' },
        { text: 'Paste the connection string into the agent’s config to let it help.', who: 'Your coding agent', icon: 'key', tool: 'Agent config', sharesSecret: true },
        { text: 'Lose the query once the bug is fixed.', who: 'The next developer', icon: 'chat', tool: 'Scratch tab', handoff: true },
      ],
      after: [
        { text: 'Query several databases from one workspace and join across them.', needs: { feature: 'browser-cross-source' }, who: 'You', icon: 'sql', tool: 'DataTug' },
        { text: 'Start from the order and follow its related records.', needs: { feature: 'related-records' }, who: 'You', icon: 'link', tool: 'DataTug' },
        { text: 'Let the agent read through local access policies today, and through one Perimeter for people and agents, in development.', needs: { feature: 'perimeter' }, who: 'Your coding agent', icon: 'key', tool: 'DataTug' },
        { text: 'Save the query in the project so the next person can rerun it.', needs: { feature: 'query-workspace' }, who: 'The next developer', icon: 'check', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['safe-data-access', 'incident-investigation', 'data-exploration'], secondary: ['data-understanding', 'data-monitoring'] },
    why: {
      'safe-data-access': 'Let your coding agent read the data a bug needs under the same rules as you, not with your password (one Perimeter is in development).',
      'incident-investigation': 'Follow one broken order across databases and logs, and keep the trail for the next developer.',
      'data-exploration': 'Query several databases from one workspace, and save the query that explained the bug.',
    },
    alt: 'Watercolor of a developer at a harbour workshop bench tracing a pipe on a small engine opened up on a cloth, a tugboat on the slipway outside.',
    limit: true,
  },
  {
    slug: 'ai-agent-builders',
    name: 'AI agent builders',
    who: 'People wiring Claude, Cursor or Codex to company data',
    title: 'For AI agent builders: data access with limits',
    description: 'For AI agent builders: scope an agent’s reads from Claude, Cursor or Codex with access policies today; DataTug Perimeter, in development, adds one set of rules.',
    quote: 'The agent is useful only if it can read our data. I cannot give it a login that can read everything and change anything.',
    lede: 'An AI agent needs real data to be useful, and a database login gives it far more than the task. DataTug Perimeter is designed to put people and agents behind the same rules: scoped reads, sensitive fields masked, changes approved. It is in development; local access policies work today.',
    day: [
      { title: 'All or nothing', text: 'The database offers a login that reads everything, or no access at all. The task needed three tables.' },
      { title: 'Secrets in prompts', text: 'Connection strings end up in configs, prompts and chat logs that nobody reviews.' },
      { title: 'Writes you did not intend', text: 'An agent that can read can often write, and “just fix that row” is one tool call away.' },
      { title: 'No record of what it read', text: 'Afterwards you cannot say which rows the agent saw or which customer emails reached the model.' },
    ],
    task: {
      title: 'Let a coding agent investigate one support ticket',
      before: [
        { text: 'Paste a read-write connection string into the agent’s config.', who: 'The agent', icon: 'key', tool: 'Agent config', sharesSecret: true },
        { text: 'Hope it reads only what the ticket needs.', who: 'The agent', icon: 'sql', tool: 'Database' },
        { text: 'Let it run its own UPDATE when it finds the cause.', who: 'The agent', icon: 'sql', tool: 'Database' },
        { text: 'Reconstruct what happened from the chat log.', who: 'You, afterwards', icon: 'chat', tool: 'Chat log' },
      ],
      after: [
        { text: 'Limit which sources, tables and fields the agent may read, with local access policies today.', needs: { feature: 'access-policies' }, who: 'Policy owner', icon: 'key', tool: 'DataTug' },
        { text: 'Put the agent behind one Perimeter, never allowed more than the person it acts for (in development).', needs: { feature: 'perimeter' }, who: 'The agent', icon: 'link', tool: 'DataTug' },
        { text: 'Have sensitive fields masked on the server before a value reaches the model (planned).', needs: { feature: 'meaning-masking' }, who: 'The server', icon: 'sql', tool: 'DataTug' },
        { text: 'Turn a change into a request a person approves, one narrow action at a time (planned).', needs: { feature: 'approval-gates' }, who: 'One person approves', icon: 'check', tool: 'DataTug', handoff: true },
      ],
    },
    solutions: { primary: ['safe-data-access', 'data-understanding'], secondary: ['incident-investigation'] },
    why: {
      'safe-data-access': 'Give the agent scoped reads with access policies today; one Perimeter for people and agents is in development.',
      'data-understanding': 'Tell the agent what columns mean, so it can read the same definitions you do (MeaningGraph suggestions are planned).',
    },
    alt: 'Watercolor of a harbour keeper handing an apprentice a key ring with exactly one key, a closed key cabinet behind them and a tugboat moored nearby.',
    limit: true,
    reading: [{ href: '/en/pain-points/ungoverned-agent-database-access/', text: 'AI agents with ungoverned database access' }],
    cta: { href: 'https://datatug.ai/perimeter/#perimeter-start', label: 'See DataTug Perimeter', note: 'The Perimeter page on datatug.ai has the copy-and-paste install prompt for your agent.' },
  },
  {
    slug: 'helpdesk',
    name: 'Helpdesk',
    who: 'L1/L2 support, helpdesk and customer success',
    title: 'For helpdesk: answer order questions from data',
    description: 'For helpdesk and support: answer “where’s my order?” from saved lookups an engineer sets up once; read access scoped to the ticket is in development.',
    quote: 'A customer asks where their order is. I can see the ticket, but not the data, so I ask an engineer and we both wait.',
    lede: 'Most tickets are simple questions about one customer’s records. DataTug is building a way for support to read exactly those records, safely, and to hand an engineer the whole case when it is not simple. An engineer sets up the lookups once; you use them from the browser.',
    day: [
      { title: 'Waiting for an engineer', text: 'A simple question waits in an engineer’s queue because only engineers can query production.' },
      { title: 'Screenshots as evidence', text: 'The engineer’s answer comes back as a screenshot pasted into the ticket, without the query behind it.' },
      { title: 'The same question every week', text: '“Paid but not shipped” comes up again and again, and each time someone starts from scratch.' },
    ],
    task: {
      title: 'Answer “where is my order?”',
      before: [
        { text: 'Copy the order number into a message to an engineer.', who: 'You, to an engineer', icon: 'chat', tool: 'Chat', handoff: true },
        { text: 'Wait for them to find time to query production.', who: 'Engineer', icon: 'sql', tool: 'SQL client' },
        { text: 'Paste their screenshot into the reply.', who: 'Engineer, back to you', icon: 'ticket', tool: 'Ticket', handoff: true },
        { text: 'Do it all again for the next order.', who: 'You, the next order', icon: 'ticket', tool: 'Ticket' },
      ],
      after: [
        { text: 'Type the order number into a lookup an engineer saved for you, and read the answer.', needs: { feature: 'query-workspace' }, who: 'You', icon: 'sql', tool: 'DataTug' },
        { text: 'See the order’s payment and shipment next to it.', needs: { feature: 'related-records' }, who: 'You', icon: 'link', tool: 'DataTug' },
        { text: 'See only what the ticket needs, through access that is in development.', needs: { feature: 'perimeter' }, who: 'You', icon: 'key', tool: 'DataTug' },
        { text: 'Contact details stay hidden from you (planned).', needs: { feature: 'meaning-masking' }, who: 'You', icon: 'key', tool: 'DataTug' },
        { text: 'Hand an engineer the case with the evidence already in it, when it needs one (cases are in development).', needs: { feature: 'detective-cases' }, who: 'You, to an engineer', icon: 'case', tool: 'DataTug', handoff: true },
      ],
    },
    solutions: { primary: ['safe-data-access', 'incident-investigation'], secondary: ['data-monitoring', 'data-understanding'] },
    why: {
      'safe-data-access': 'Read the one customer’s records a ticket needs, not the whole database (record-scoped access is in development; access policies work today).',
      'incident-investigation': 'Answer “where’s my order?” from a saved lookup; shared cases and scoped access for support are in development.',
    },
    alt: 'Watercolor of a harbour help desk where a support person listens to a customer at the counter beside an open parcel log, tea and a desk bell.',
    aside: 'Show this page to your engineering lead.',
  },
  {
    slug: 'sre-on-call',
    name: 'SRE and on-call',
    who: 'SRE, on-call and L3 engineers',
    title: 'For SRE and on-call: incidents across systems',
    description: 'For SRE and on-call engineers: follow an incident across databases and logs today; one shared case for the evidence and Checks for the cause are in development.',
    quote: 'The incident touches four systems. By the time I have the evidence in one place the shift is over, and the next person starts again.',
    lede: 'An incident rarely stays in one system. DataTug is building investigations that keep the queries, the log lines and the finding together, so the trail survives the handover, and a Check that spots the same cause next time.',
    day: [
      { title: 'Evidence in six tabs', text: 'Queries, dashboards and log searches each live in their own tool, joined by IDs copied by hand.' },
      { title: 'Handovers that lose the thread', text: 'The next on-call reads a chat thread to find out what you already ruled out.' },
      { title: 'The same cause twice', text: 'The postmortem says “add monitoring”, and the same data problem comes back a month later.' },
    ],
    task: {
      title: 'Trace a payment that was taken but never booked',
      before: [
        { text: 'Query the orders database, then the payments database.', who: 'On-call', icon: 'sql', tool: 'SQL client' },
        { text: 'Search the logs for the same order and time window.', who: 'On-call', icon: 'log', tool: 'Log search' },
        { text: 'Summarise the findings in chat for the handover.', who: 'Next on-call', icon: 'chat', tool: 'Chat', handoff: true },
        { text: 'Write a ticket to add monitoring later.', who: 'Someone, later', icon: 'ticket', tool: 'Ticket', handoff: true },
      ],
      after: [
        { text: 'Start from the order and follow its related records across sources.', needs: { feature: 'related-records' }, who: 'On-call', icon: 'link', tool: 'DataTug' },
        { text: 'Read the logs filtered to the same order and time window.', needs: { feature: 'log-viewer' }, who: 'On-call', icon: 'log', tool: 'DataTug' },
        { text: 'Keep queries, evidence and notes in one case the next engineer can resume (in development).', needs: { feature: 'detective-cases' }, who: 'Next on-call', icon: 'case', tool: 'DataTug' },
        { text: 'Turn the query that found the cause into a Check you rerun (in development).', needs: { feature: 'reusable-checks' }, who: 'The team', icon: 'check', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['incident-investigation', 'data-monitoring', 'safe-data-access'], secondary: ['data-understanding'] },
    why: {
      'incident-investigation': 'Keep queries, log lines and the finding in one case the next shift can resume (Detective Cases are in development).',
      'data-monitoring': 'Turn the cause you found into a Check, so the same problem is spotted next time (Checks are in development).',
      'safe-data-access': 'Get temporary, approved access to production during an incident instead of a shared admin login (approvals are planned; access policies work today).',
    },
    alt: 'Watercolor of a calm night watch on a tugboat’s bridge, a crew member at the wheel with a mug, a logbook under a small lamp and a lighthouse beam outside.',
  },
  {
    slug: 'security-and-compliance',
    name: 'Security and compliance',
    who: 'Security, compliance and auditors',
    title: 'For security: who can read which data',
    description: 'For security, compliance and audit: who can reach which data, people and AI agents alike. Access policies today; masking and an audit trail are planned.',
    quote: 'I need to know who can reach which data, and prove it. Today the answer is a shared login and a spreadsheet.',
    lede: 'Engineers, support staff, contractors and now AI agents all read production. DataTug Perimeter is designed to apply one set of rules to all of them. Local access policies work today; Perimeter is in development; masking, approvals and the audit trail are planned.',
    day: [
      { title: 'Shared logins', text: 'Several people and tools use one database account, so access reviews end at the account.' },
      { title: 'Two systems of rules', text: 'Roles and a VPN for people, a separate gateway or replica for agents, and the rules drift apart.' },
      { title: 'Sensitive fields everywhere', text: 'Anyone who can connect sees the emails and phone numbers, or the data is scrubbed by hand.' },
      { title: 'Proof after the fact', text: 'When a review asks who read what, the evidence is a set of database logs nobody joined.' },
    ],
    task: {
      title: 'Limit who can read customer contact details, and be able to show it',
      before: [
        { text: 'Several people and tools share one database login; list the accounts and guess who used each.', who: 'You', icon: 'sheet', tool: 'Spreadsheet', sharesSecret: true },
        { text: 'Ask teams which tools and agents connect, and how.', who: 'Each team', icon: 'chat', tool: 'Chat', handoff: true },
        { text: 'Export database logs and try to join them.', who: 'You', icon: 'log', tool: 'Database logs' },
        { text: 'Write up an answer you are not sure of.', who: 'You', icon: 'sheet', tool: 'Report document' },
      ],
      after: [
        { text: 'Limit sources, tables and fields with access policies today.', needs: { feature: 'access-policies' }, who: 'Policy owner', icon: 'key', tool: 'DataTug' },
        { text: 'Put people and agents behind one Perimeter with the same rules (in development).', needs: { feature: 'perimeter' }, who: 'People and agents', icon: 'link', tool: 'DataTug' },
        { text: 'Mask sensitive fields on the server for everyone who reads them (planned).', needs: { feature: 'meaning-masking' }, who: 'The server', icon: 'sql', tool: 'DataTug' },
        { text: 'List who can read a table, people and agents (planned).', needs: { feature: 'audit-trail' }, who: 'You', icon: 'sheet', tool: 'DataTug' },
        { text: 'Read one audit trail of reads, requests and approvals (planned).', needs: { feature: 'audit-trail' }, who: 'You', icon: 'log', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['safe-data-access'], secondary: ['incident-investigation', 'data-monitoring'] },
    why: {
      'safe-data-access': 'One set of rules for people and agents: access policies today; masking and an audit trail are planned.',
    },
    alt: 'Watercolor of a harbour master’s desk with two open ledgers, a gate log with tick marks and a plain brass stamp, a gate bar and a tugboat beyond the window.',
    limit: true,
  },
  {
    slug: 'data-analysts',
    name: 'Data analysts',
    who: 'Data analysts and BI',
    title: 'For analysts: join and understand your data',
    description: 'For data analysts and BI: join data across databases without exporting CSVs, know what a column means before you join on it, and share the answer as a query.',
    quote: 'The answer needs two databases, so it starts with two exports and a spreadsheet. And I am never sure the IDs mean the same thing.',
    lede: 'A good question often crosses sources. DataTug keeps them in one project, lets you join across them, and records what columns mean, so the next analysis does not start from a blank ON clause.',
    day: [
      { title: 'Exports and spreadsheets', text: 'Combining two databases means CSVs and VLOOKUPs, and the numbers drift from the source.' },
      { title: 'Columns that look alike', text: 'customer_id here and CustID there: the same thing, or not? The person who knows is busy.' },
      { title: 'Answers without their query', text: 'A chart goes to the meeting; the query that made it stays on your laptop.' },
    ],
    task: {
      title: 'Compare sales with support load per customer',
      before: [
        { text: 'Export customers and orders from one database, tickets from another.', who: 'You', icon: 'sheet', tool: 'Database export' },
        { text: 'Match the IDs in a spreadsheet.', who: 'You', icon: 'sheet', tool: 'Spreadsheet' },
        { text: 'Ask around what each ID column means.', who: 'Colleagues', icon: 'chat', tool: 'Chat', handoff: true },
        { text: 'Send a screenshot of the chart.', who: 'The meeting', icon: 'chat', tool: 'Screenshot', handoff: true },
      ],
      after: [
        { text: 'Query both databases from one workspace and join them.', needs: { feature: 'browser-cross-source' }, who: 'You', icon: 'sql', tool: 'DataTug' },
        { text: 'Record what a column means, so the next person knows which ID is which.', needs: { feature: 'column-meanings' }, who: 'Whoever knows, once', icon: 'check', tool: 'DataTug' },
        { text: 'Have MeaningGraph suggest the join between two sources (planned).', needs: { feature: 'meaninggraph-integration' }, who: 'MeaningGraph', icon: 'link', tool: 'DataTug' },
        { text: 'Share the result as a dashboard or a saved query, not a screenshot.', needs: { feature: 'dashboards' }, who: 'Your readers', icon: 'sheet', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['data-understanding', 'data-exploration'], secondary: ['data-monitoring', 'safe-data-access'] },
    why: {
      'data-understanding': 'Record what a column means before anyone joins on it.',
      'data-exploration': 'Join across databases without exports, and share the answer as a query, not a screenshot.',
    },
    alt: 'Watercolor of an analyst at a cartographer’s table drawing one route across two charts of the same coast, with blank index cards and a tugboat model on the sill.',
    reading: [{ href: '/en/pain-points/reconciling-exports-by-hand/', text: 'Reconciling exports by hand' }],
  },
  {
    slug: 'qa-testers',
    name: 'QA and testers',
    who: 'QA and test engineers',
    title: 'For QA: verify the data a test leaves behind',
    description: 'For QA and test engineers: find test data in the state you need, verify what a run left behind with saved queries, read staging or prod under access policies.',
    quote: 'The UI says the test passed. I still need to see what it wrote to the database, and whether last month’s data bug is back.',
    lede: 'A test that passes on screen can still leave the wrong rows behind. DataTug keeps the queries that check data state in one project, so you can rerun them after every run, and is building Checks that spot a known data bug before it reaches users.',
    day: [
      { title: 'Data state after a run', text: 'Did the test create one order or two, and did the payment row get its status? The answer is in a database, not the UI.' },
      { title: 'Recurring data bugs', text: 'The same broken record shows up again a few releases later, found by a customer instead of a test.' },
      { title: 'Access to staging and production', text: 'Checking real data means asking for a login or borrowing a developer’s, with more access than the check needs.' },
      { title: 'Finding the right test data', text: 'The test needs an order that is paid but not shipped. Finding one means a query you write from scratch each time.' },
    ],
    task: {
      title: 'Verify the data a checkout test left behind',
      before: [
        { text: 'Run the test, then open a SQL client against staging.', who: 'You', icon: 'sql', tool: 'SQL client' },
        { text: 'Write the same checks by hand: one order, one payment, the right status.', who: 'You', icon: 'sql', tool: 'SQL client' },
        { text: 'Paste the results into the test report.', who: 'You', icon: 'ticket', tool: 'Test report' },
        { text: 'Hope someone remembers the check next release.', who: 'Next release', icon: 'chat', tool: 'Notes', handoff: true },
      ],
      after: [
        { text: 'Keep the verification queries in the project and rerun them after each run.', needs: { feature: 'query-workspace' }, who: 'Every run', icon: 'sql', tool: 'DataTug' },
        { text: 'Turn a known data bug into a Check that says pass or fail (in development).', needs: { feature: 'reusable-checks' }, who: 'Every run', icon: 'check', tool: 'DataTug' },
        { text: 'Follow a test order to its payment and shipment as related records.', needs: { feature: 'related-records' }, who: 'You', icon: 'link', tool: 'DataTug' },
        { text: 'Read staging or production with scoped access policies today, and through one Perimeter, in development.', needs: { feature: 'access-policies' }, who: 'You', icon: 'key', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['data-exploration', 'safe-data-access'], secondary: ['incident-investigation', 'data-monitoring'] },
    why: {
      'data-exploration': 'Keep the queries that verify data state after a test run, and rerun them every run.',
      'safe-data-access': 'Check staging and production data with access scoped to the test, not a borrowed developer login (access policies today).',
    },
    alt: 'Watercolor of an inspector on a slipway tapping a tugboat’s hull with a small hammer, holding a checklist with ticks, chalk circles on the checked spots.',
  },
  {
    slug: 'engineering-managers',
    name: 'Engineering managers',
    who: 'Engineering managers and CTOs',
    title: 'For engineering managers: data work, shared',
    description: 'For engineering managers and CTOs: take support queries off seniors with saved queries anyone reruns; scoped access for people and agents is in development.',
    quote: 'My most senior engineers spend hours a week running queries for support, and half the team has production access “just in case”.',
    lede: 'Data questions arrive from support, product and on-call, and they land on the few people with access. DataTug is building a way to spread that work safely: saved queries others can rerun, investigations that keep their evidence, and access scoped to the task.',
    day: [
      { title: 'Seniors in the support queue', text: 'The people who know the data answer the same kind of question again and again.' },
      { title: 'Access that only grows', text: 'Production access is granted for an incident and rarely taken back, for people and now for agents.' },
      { title: 'Knowledge in heads', text: 'What a column means and how systems connect lives with a few people, and leaves when they do.' },
    ],
    task: {
      title: 'Take routine data questions off senior engineers',
      before: [
        { text: 'Support asks a senior engineer to run a query.', who: 'Support, to a senior engineer', icon: 'chat', tool: 'Chat', handoff: true },
        { text: 'The engineer grants themselves production access again.', who: 'Senior engineer', icon: 'key', tool: 'Production access' },
        { text: 'The answer goes back as a screenshot.', who: 'Back to support', icon: 'ticket', tool: 'Screenshot', handoff: true },
        { text: 'Next week, the same question.', who: 'Next week', icon: 'chat', tool: 'Chat' },
      ],
      after: [
        { text: 'Turn the routine queries into saved queries support can rerun, once support has read access (access policies today).', needs: { feature: 'query-workspace' }, who: 'Support', icon: 'sql', tool: 'DataTug' },
        { text: 'Keep investigations in shared cases anyone can pick up.', needs: { feature: 'detective-cases' }, who: 'Anyone on the team', icon: 'case', tool: 'DataTug' },
        { text: 'Scope access with policies today, and through one Perimeter for people and agents, in development.', needs: { feature: 'perimeter' }, who: 'People and agents', icon: 'key', tool: 'DataTug' },
        { text: 'Record column meanings so knowledge stays with the team.', needs: { feature: 'column-meanings' }, who: 'The team', icon: 'check', tool: 'DataTug' },
      ],
    },
    solutions: { primary: ['safe-data-access', 'incident-investigation'], secondary: ['data-monitoring'] },
    why: {
      'safe-data-access': 'Scope access to the task instead of standing production logins, for people and agents (access policies today; one Perimeter is in development).',
      'incident-investigation': 'Move routine data questions off senior engineers into cases anyone can pick up.',
    },
    alt: 'Watercolor of a captain in a navy coat on the end of a stone quay at morning, looking over a small fleet of tugboats working across the harbour.',
    extra: { href: '/en/pricing/', text: 'See plans and pricing' },
  },
];

export function personaBySlug(slug: string): Persona | undefined {
  return PERSONAS.find((p) => p.slug === slug);
}
/** The roles a solution matters to, derived from PERSONAS: primary first (the roles that start from it), then secondary (also useful). */
export const personasFor = (solution: SolutionSlug): { persona: Persona; primary: boolean }[] => [
  ...PERSONAS.filter((p) => p.solutions.primary.includes(solution)).map((persona) => ({ persona, primary: true })),
  ...PERSONAS.filter((p) => p.solutions.secondary.includes(solution)).map((persona) => ({ persona, primary: false })),
];
/** A role's page, at one solution's card or chip (the matrix and the solution pages link here). */
export const personaSolutionHref = (slug: PersonaSlug, solution: SolutionSlug) => `${personaHref(slug)}#${solution}`;

/** The home page's role row, under the sorting gate. */
export const HOME_ROLES = { title: 'Or start from your role', all: 'All roles' } as const;
