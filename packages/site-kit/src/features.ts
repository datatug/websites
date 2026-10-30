/**
 * The single typed source of truth for what DataTug can do today.
 *
 * Every capability claim on a site built with this kit is rendered through
 * <StatusPill feature="..."/>, which reads this registry, so a page cannot
 * hand-write a status. datatug.ai uses it today; datatug.io will read the same
 * registry when it adopts the kit. To change a claim, change it here, once.
 *
 * Each status was checked against origin/main of the product repositories
 * (review of 2026-10-02). Change one only with the same kind of evidence.
 *
 * One thing depends on the build: whether the live demo at DataTug.app exists
 * (PUBLIC_DEMO_LIVE, see ask.ts). A feature that the demo itself delivers has a
 * `whenDemoLive` status. Every reader of the registry takes `demoLive` and gets
 * ONE answer for the whole page, so the page cannot say "Available" in one place
 * and "In development" in another about the same thing. The base `status` is what
 * is true without the demo (the honest fallback); `whenDemoLive` is what becomes
 * true once whoever launches has verified the claims listed in apps/ai/README.md
 * (and in the deploy workflow's confirmation).
 *
 * Statuses (honesty contract):
 *   available       shipped; you can use it today
 *   preview         works end to end in places, not yet general
 *   in-development  being built now; do not plan on it
 *   planned         designed, scheduled, not started
 *   exploring       an idea we are testing; may change or be dropped
 */
export type Status = 'available' | 'preview' | 'in-development' | 'planned' | 'exploring';

export const STATUSES: readonly Status[] = ['available', 'preview', 'in-development', 'planned', 'exploring'];

export type FeatureArea = 'interfaces' | 'ai' | 'meaning' | 'data' | 'extend' | 'incidents' | 'safety' | 'demo';

export interface FeatureRecord {
  /** Without the live demo (the fallback build). */
  status: Status;
  area: FeatureArea;
  /** Once the live demo is up and its claims are confirmed (PUBLIC_DEMO_LIVE). Absent: the demo changes nothing. */
  whenDemoLive?: Status;
}

const f = (status: Status, area: FeatureArea, whenDemoLive?: Status): FeatureRecord => (whenDemoLive ? { status, area, whenDemoLive } : { status, area });

export const FEATURES = {
  // interfaces
  // The two apps themselves (the platform strip: components/PlatformStrip.astro). Checked 2026-10-03:
  //   web-app  datatug/datatug-apps@04e21ad (origin/main) ships DataTug.app: deployed at datatug.app (wrangler.jsonc custom domain,
  //            HTTP 200), with project explore, query and chat routes (libs/datatug/main routing: explore, project/.../query, .../chat).
  //            Not exercised signed in from here; the AI features in it are separate ids (browser-chat-byok, web-managed-ai).
  //   tui-app  datatug/datatug-cli@3751870 (origin/main): a bare `datatug` starts the terminal UI (apps/datatugapp/commands/command.go
  //            falls through to `ui`; cmd_ui.go runUI). `datatug --tui` is accepted but ignored; the strip names `datatug` only.
  'web-app': f('available', 'interfaces'),
  'tui-app': f('available', 'interfaces'),
  'cli-chat': f('available', 'interfaces'),
  'browser-chat-byok': f('available', 'interfaces'),
  'cli-managed-ai': f('available', 'interfaces'),
  'session-handoff': f('available', 'interfaces'),
  'embed-elements': f('available', 'interfaces'),
  'skills-plugin': f('available', 'interfaces'),
  // Local stdio MCP bridge to authenticated `datatug serve`; saved SQL execution and schema discovery.
  // Release gate: publish only after the CLI release binary passes the real-process setup in apps/io/src/content/docs/en/docs/integrations/mcp.mdx.
  // The saved-query MCP Apps developer preview has its own status; query-builder/UIBubbles composition remains planned.
  'mcp-server': f('available', 'interfaces'),
  // Released-binary acceptance passed in the contributor reference host; desktop-client rendering is unverified.
  'mcp-apps-explorer': f('preview', 'interfaces'),
  // AI help where you build: no code at origin/main of datatug-apps (the query builder has no AI; its join list is
  // foreign-key based and unfinished) or datatug-cli. Specs only (review of 2026-10-02): datatug-cli
  // spec/features/serve-brokered-query-builder (Approved), datatug/ai-plugin spec/features/query-builder.
  'query-builder-ai': f('planned', 'interfaces'),
  'schema-discovery-ai': f('planned', 'interfaces'),
  // ai + investigation
  'tugql-joins': f('available', 'ai'),
  'browser-cross-source': f('in-development', 'ai', 'available'),
  'investigation-trace': f('in-development', 'ai', 'available'),
  'detective-cases': f('in-development', 'incidents'),
  'reusable-checks': f('in-development', 'safety'),
  'context-bag': f('in-development', 'data'),
  'jev-decisions': f('planned', 'ai'),
  'data-observations': f('in-development', 'ai'),
  // App PR #531, datatug-apps@ebb2ec3d: signed-in real gateway query + follow-up accepted locally (2026-10-23).
  // Website publication waits for the app's deployed acceptance; this is not a deployment receipt.
  'web-managed-ai': f('available', 'ai'),
  // meaning
  'meaninggraph-integration': f('planned', 'meaning'),
  'meaning-learning-loop': f('exploring', 'meaning'),
  // data
  'ovdb-directory': f('planned', 'data'),
  'project-data-ingitdb': f('planned', 'data'),
  // extend
  'uibubbles-runtime': f('planned', 'extend'),
  // incidents
  'incidentius-integration': f('planned', 'incidents'),
  // safety
  'local-execution': f('available', 'safety'),
  'access-policies': f('available', 'safety'),
  'readonly-connections': f('planned', 'safety'),
  'approval-gates': f('planned', 'safety'),
  'meaning-masking': f('planned', 'safety'),
  'model-data-controls': f('planned', 'safety'),
  'audit-trail': f('planned', 'safety'),
  // demo
  'anonymous-web-demo': f('in-development', 'demo', 'available'),
  'clone-demo': f('planned', 'demo'),
} as const satisfies Record<string, FeatureRecord>;

export type FeatureId = keyof typeof FEATURES;

export const FEATURE_IDS = Object.keys(FEATURES) as FeatureId[];

/** Features whose status depends on the live demo. */
export const DEMO_FEATURE_IDS = FEATURE_IDS.filter((id) => 'whenDemoLive' in FEATURES[id]);

/** The status of a feature in a build with (`demoLive`) or without the live demo. */
export const statusOf = (id: FeatureId, demoLive: boolean): Status => {
  const rec: FeatureRecord = FEATURES[id];
  return demoLive && rec.whenDemoLive ? rec.whenDemoLive : rec.status;
};

/** Ids of every feature in a given status, in registry order. */
export const featuresWithStatus = (status: Status, demoLive: boolean): FeatureId[] =>
  FEATURE_IDS.filter((id) => statusOf(id, demoLive) === status);

/** Ids of every feature in an area, in registry order. */
export const featuresInArea = (area: FeatureArea): FeatureId[] =>
  FEATURE_IDS.filter((id) => FEATURES[id].area === area);
