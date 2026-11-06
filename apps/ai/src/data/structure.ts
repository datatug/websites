import type { FeatureId, Status } from '@datatug/site-kit/features';
import type { EcosystemId } from '@datatug/site-kit/ecosystem';

/**
 * Language-neutral page skeleton: which items exist, in what order, and which
 * registry feature (hence which status) each one carries. Locale dictionaries
 * supply words for these ids and cannot reorder, drop or re-status anything.
 */
export const DIFFERS = [
  { id: 'meaning', feature: 'meaninggraph-integration' },
  { id: 'sources', feature: 'tugql-joins' },
  { id: 'memory', feature: 'meaning-learning-loop' },
  { id: 'session', feature: 'session-handoff' },
] as const satisfies readonly { id: string; feature: FeatureId }[];

/**
 * The shared three ways into DataTug: browser, terminal, and an external AI agent. AI chat belongs inside the first two;
 * skills, MCP server and in-chat UIBubbles remain supporting capabilities of the agent path, each with its own status.
 * The planned query-builder and schema-discovery assistant stays below the three primary paths as supporting work.
 */
export const WAYS = [
  { id: 'browser', command: 'DataTug.app', features: ['web-app', 'browser-chat-byok', 'web-managed-ai', 'session-handoff'], art: 'p-way-chat' },
  { id: 'terminal', command: 'datatug chat', features: ['tui-app', 'cli-chat', 'cli-managed-ai'], art: 'p-way-chat' },
  { id: 'agent', command: '/plugin install datatug@datatug', features: ['skills-plugin', 'mcp-server', 'mcp-apps-explorer'], art: 'p-way-agent' },
] as const satisfies readonly { id: string; command: string; features: readonly FeatureId[]; art: string }[];

/** The skills page (`/skills/`, `/ru/skills/`): the first way's "how do I start" page. Routes go through `i18n.localeHref`. */
export const SKILLS_ROUTE = '/skills/';

/** The commands page (`/commands/`, `/ru/commands/`): CLI commands an agent can run today, whether or not a skill wraps them. */
export const COMMANDS_ROUTE = '/commands/';

/**
 * The commands the commands page promotes, in reading order. Each was run with datatug 0.78.0 on public sample data on
 * 2026-10-15 (the captured runs are in `@datatug/site-kit/cli-examples`). `ioPath` is its page on datatug.io (the canonical
 * home of the CLI pages; the locale prefix is added when linking). `skill` is the plugin skill that wraps it, or null:
 * checked against datatug/ai-plugin@9758aa6 (plugin 0.0.4), whose skills are in `SKILLS` below. `datatug scan` is wrapped
 * by `datatug-scan`; `datatug show` is not.
 */
export const COMMANDS = [
  { id: 'compare', command: 'datatug compare', ioPath: '/apps/cli/compare/', skill: null },
  { id: 'copy', command: 'datatug db copy · datatug db export', ioPath: '/apps/cli/backup-migrate/', skill: null },
  { id: 'queryRun', command: 'datatug query run', ioPath: '/apps/cli/', skill: null },
  { id: 'scanShow', command: 'datatug scan · datatug show', ioPath: '/apps/cli/', skill: 'datatug-scan' },
] as const satisfies readonly { id: string; command: string; ioPath: string; skill: string | null }[];

/**
 * Where the plugin lives: the canonical pair is datatug/ai-marketplace + datatug@datatug (the ai-plugin README; its Claude and Codex catalogs
 * both list `datatug` -> datatug/ai-plugin, checked 2026-11-06). `cliMarketplace`/`cliInstall` are the same two steps as shell commands
 * (`claude plugin marketplace add`, `claude plugin install`), which an agent can run after one approval.
 */
export const PLUGIN = {
  marketplace: '/plugin marketplace add datatug/ai-marketplace',
  install: '/plugin install datatug@datatug',
  cliMarketplace: 'claude plugin marketplace add datatug/ai-marketplace',
  cliInstall: 'claude plugin install datatug@datatug',
  /** The plugin's own skill that shows how to install the CLI (namespaced: /<plugin>:<skill>). */
  installSkill: '/datatug:datatug-install',
  cliCheck: 'datatug --help',
  repo: 'https://github.com/datatug/ai-plugin',
  marketplaceRepo: 'https://github.com/datatug/ai-marketplace',
} as const;

/**
 * The skills in the DataTug plugin (datatug/ai-plugin@e4cf92e, plugin 0.0.2: skills/<name>/SKILL.md), in the plugin's own order.
 * A skill wraps a `datatug` CLI command, so it works only as far as the CLI does. Each status below was checked on 2026-10-03
 * against the installed `datatug` 0.51.0 (v0.52.0 is the latest release; same command code on datatug-cli main):
 *   - install, init, projects, scan, validate, serve: the commands exist and run as the skill says (scan: flags match `datatug scan --help`; not run against a database);
 *   - datasets, dataset-def, dataset-data: the CLI has no flag to name a project (`-p` is "unknown shorthand flag"), so they stop at "either project name or project directory is required";
 *   - queries: `datatug queries` exited with `panic: not implemented` on 0.51.0. Rechecked 2026-10-15 on 0.78.0: it lists a project's saved queries (`--format json` too), but the skill's references/run.md still names a run subcommand that does not exist; saved queries run with `datatug query run`, which no skill wraps. The status stays in-development;
 *   - query-builder: needs the planned tab/apply_change/inspect/run UI contract. The local read-only MCP bridge does not implement it; it carries `query-builder-ai`, independently of `mcp-server`.
 * `status` is stated here (one-off pill); `feature` reads the shared registry. Change one only with the same kind of evidence.
 * The words for each id are in the dictionaries (`skills.list`); a `note` there says why a skill is not yet usable.
 */
export const SKILLS = [
  { id: 'install', skill: 'datatug-install', status: 'available' },
  { id: 'init', skill: 'datatug-init', status: 'available' },
  { id: 'projects', skill: 'datatug-projects', status: 'available' },
  { id: 'scan', skill: 'datatug-scan', status: 'available' },
  { id: 'validate', skill: 'datatug-validate', status: 'available' },
  { id: 'serve', skill: 'datatug-serve', status: 'available' },
  { id: 'datasets', skill: 'datatug-datasets', status: 'in-development', note: true },
  { id: 'queries', skill: 'datatug-queries', status: 'in-development', note: true },
  { id: 'builder', skill: 'datatug-query-builder', feature: 'query-builder-ai', note: true },
] as const satisfies readonly ({ id: string; skill: string; note?: true } & ({ status: Status; feature?: undefined } | { feature: FeatureId; status?: undefined }))[];

/**
 * The agents the plugin can be installed into, in the order the page shows them. Claude Code reads the registry's
 * `skills-plugin`. Codex and Cursor are planned: the plugin repository carries manifests for them, but neither has been
 * tested; the Codex catalog of datatug/ai-marketplace (`.agents/plugins/marketplace.json`) lists `datatug` (checked 2026-11-06).
 */
export const AGENTS = [
  { id: 'claude', feature: 'skills-plugin' },
  { id: 'harness', feature: 'skills-plugin-deepseek-harness', href: 'https://datatug.io/en/docs/integrations/deepseek-harness' },
  { id: 'codex', status: 'planned' },
  { id: 'cursor', status: 'planned' },
] as const satisfies readonly ({ id: string; href?: string } & ({ status: Status; feature?: undefined } | { feature: FeatureId; status?: undefined }))[];

/** The doors that remain after the three ways (the section "One intelligence, many interfaces"). */
export const CHANNELS = [
  { id: 'cli', features: ['cli-managed-ai'] },
  { id: 'embeds', features: ['embed-elements'] },
] as const satisfies readonly { id: string; features: readonly FeatureId[] }[];

export const MODELS = [
  { id: 'byok', features: ['browser-chat-byok'] },
  { id: 'managed', features: ['cli-managed-ai', 'web-managed-ai'] },
] as const satisfies readonly { id: string; features: readonly FeatureId[] }[];

export const HOMES = [
  { id: 'ingitdb', eco: 'ingitdb' },
  { id: 'ovdb', eco: 'ovdb' },
] as const satisfies readonly { id: string; eco: EcosystemId }[];

/** Safety claims, strict status per claim, in reading order. */
export const SAFETY: readonly FeatureId[] = [
  'local-execution',
  'access-policies',
  'readonly-connections',
  'approval-gates',
  'meaning-masking',
  'model-data-controls',
  'audit-trail',
];

/** After the first step (asking, whose copy depends on PUBLIC_DEMO_LIVE and carries anonymous-web-demo). */
export const JOURNEY = [
  { id: 'inspect', feature: 'investigation-trace' },
  { id: 'keep', feature: 'clone-demo' },
] as const satisfies readonly { id: string; feature: FeatureId }[];

/**
 * The three AI problems under the hero (sections/Problems.astro), in order: what answers each (registry features, so the
 * statuses are the registry's), where its link goes (a route of this site, or an anchor of the home page) and its painting
 * (`art`, a file stem in public/img; image-prompts.md).
 */
export const PROBLEMS = [
  { id: 'access', features: ['perimeter'], href: '/perimeter/', art: 'p-pillar-control' },
  { id: 'meaning', features: ['meaninggraph-integration', 'skills-plugin'], href: '#meaning', art: 'p-problem-meaning' },
  { id: 'investigate', features: ['detective-cases', 'skills-plugin'], href: '#investigate', art: 'p-problem-investigate' },
] as const satisfies readonly { id: string; features: readonly FeatureId[]; href: string; art: string }[];

/**
 * The Perimeter page's three pillars, each with the registry feature whose status it carries (backstage capability status, 2026-11-03)
 * and its painting (`art`, a file stem in public/img; image-prompts.md).
 * The scenario's read step shows a TugQL `--from` read (row conditions come from the policy): raw SQL is refused when policies are loaded (row 31).
 */
export const PERIMETER_PILLARS = [
  { id: 'access', feature: 'access-policies', art: 'p-pillar-control' },
  { id: 'mask', feature: 'meaning-masking', art: 'p-pillar-mask' },
  { id: 'approve', feature: 'agent-approved-writes', art: 'p-pillar-approve' },
] as const satisfies readonly { id: string; feature: FeatureId; art: string }[];

/**
 * The Perimeter page's illustrative scenario (a customer cannot log in), in order. Each step names the registry feature it
 * depends on where there is one, and `shows` is the language-neutral artefact drawn under it (invented sample values:
 * this is an illustration, labelled as such on the page, not a recorded run).
 */
export const PERIMETER_STORY = [
  { id: 'ask', feature: null, shows: null },
  { id: 'read', feature: 'access-policies', shows: 'datatug query run --db datatug://shop/crm --from accounts --as support-agent --role support' },
  { id: 'mask', feature: 'meaning-masking', shows: 'email: j•••@•••.com · phone: +1 ••• ••• ••42 · failed_logins: 5 · locked: true' },
  { id: 'request', feature: 'agent-approved-writes', shows: 'UPDATE accounts SET locked = false WHERE id = 4182 · 15 min' },
  { id: 'approve', feature: 'agent-approved-writes', shows: null },
  { id: 'run', feature: 'agent-approved-writes', shows: 'UPDATE 1 · DELETE accounts → DENIED' },
  { id: 'audit', feature: 'audit-trail', shows: 'audit: ag-support → request #17 → approved → UPDATE accounts #4182 → 1 row' },
] as const satisfies readonly { id: string; feature: FeatureId | null; shows: string | null }[];
