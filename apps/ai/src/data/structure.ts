import type { FeatureId, Status } from '@datatug/site-kit/features';
import type { EcosystemId } from '@datatug/site-kit/ecosystem';

/**
 * Language-neutral page skeleton: which items exist, in what order, and which
 * registry feature (hence which status) each one carries. Locale dictionaries
 * supply words for these ids and cannot reorder, drop or re-status anything.
 */
export const DIFFERS = [
  { id: 'meaning', feature: 'meaninggraph-integration' },
  { id: 'sources', feature: 'dtql-joins' },
  { id: 'memory', feature: 'meaning-learning-loop' },
  { id: 'session', feature: 'session-handoff' },
] as const satisfies readonly { id: string; feature: FeatureId }[];

/**
 * "Three ways to use DataTug with AI", in this order (founder, 2026-10-02). Each carries the registry features
 * whose status it shows. The agent card's UIBubbles are the MCP web app: interactive DataTug views inside the agent's chat.
 * `command` is the one thing to do first (or, while the way is only planned, until then); `planned` ways say so.
 */
export const WAYS = [
  { id: 'agent', command: '/plugin marketplace add sneat-co/ai-marketplace', features: ['skills-plugin', 'mcp-server', 'uibubbles-runtime'], art: 'p-way-agent' },
  { id: 'chat', command: 'datatug chat', features: ['cli-chat', 'browser-chat-byok', 'session-handoff'], art: 'p-way-chat' },
  { id: 'build', command: 'datatug chat', features: ['query-builder-ai', 'schema-discovery-ai'], art: 'p-way-build' },
] as const satisfies readonly { id: string; command: string; features: readonly FeatureId[]; art: string }[];

/** The skills page (`/skills/`, `/ru/skills/`): the first way's "how do I start" page. Routes go through `i18n.localeHref`. */
export const SKILLS_ROUTE = '/skills/';

/** Where the plugin lives. Verified 2026-10-03: sneat-co/ai-marketplace@02adac0 lists `datatug` (source datatug/datatug-ai-skills, now datatug/ai-plugin). */
export const PLUGIN = {
  marketplace: '/plugin marketplace add sneat-co/ai-marketplace',
  install: '/plugin install datatug@sneat-co',
  /** The plugin's own skill that shows how to install the CLI (namespaced: /<plugin>:<skill>). */
  installSkill: '/datatug:datatug-install',
  cliCheck: 'datatug --help',
  repo: 'https://github.com/datatug/ai-plugin',
  marketplaceRepo: 'https://github.com/sneat-co/ai-marketplace',
} as const;

/**
 * The skills in the DataTug plugin (datatug/ai-plugin@e4cf92e, plugin 0.0.2: skills/<name>/SKILL.md), in the plugin's own order.
 * A skill wraps a `datatug` CLI command, so it works only as far as the CLI does. Each status below was checked on 2026-10-03
 * against the installed `datatug` 0.51.0 (v0.52.0 is the latest release; same command code on datatug-cli main):
 *   - install, init, projects, scan, validate, serve: the commands exist and run as the skill says (scan: flags match `datatug scan --help`; not run against a database);
 *   - datasets, dataset-def, dataset-data: the CLI has no flag to name a project (`-p` is "unknown shorthand flag"), so they stop at "either project name or project directory is required";
 *   - queries: `datatug queries` exits with `panic: not implemented`; saved queries run today with `datatug query run`, which no skill wraps;
 *   - query-builder: drives an MCP endpoint of `datatug serve` that has no code in datatug-cli (spec only), so it carries the registry's `mcp-server` status.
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
  { id: 'builder', skill: 'datatug-query-builder', feature: 'mcp-server', note: true },
] as const satisfies readonly ({ id: string; skill: string; note?: true } & ({ status: Status; feature?: undefined } | { feature: FeatureId; status?: undefined }))[];

/**
 * The agents the plugin can be installed into, in the order the page shows them. Claude Code reads the registry's
 * `skills-plugin`. Codex and Cursor are planned: the plugin repository carries manifests for them, but neither has been
 * tested, and the Codex catalog of sneat-co/ai-marketplace@02adac0 (`.agents/plugins/marketplace.json`) lists only `wb`.
 */
export const AGENTS = [
  { id: 'claude', feature: 'skills-plugin' },
  { id: 'codex', status: 'planned' },
  { id: 'cursor', status: 'planned' },
] as const satisfies readonly ({ id: string } & ({ status: Status; feature?: undefined } | { feature: FeatureId; status?: undefined }))[];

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
  { id: 'ingitdb', eco: 'ingitdb', feature: 'project-data-ingitdb' },
  { id: 'ovdb', eco: 'ovdb', feature: 'ovdb-directory' },
] as const satisfies readonly { id: string; eco: EcosystemId; feature: FeatureId }[];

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
