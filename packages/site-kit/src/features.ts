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
  status: Status;
  area: FeatureArea;
}

const f = (status: Status, area: FeatureArea): FeatureRecord => ({ status, area });

export const FEATURES = {
  // interfaces
  'cli-chat': f('available', 'interfaces'),
  'browser-chat-byok': f('available', 'interfaces'),
  'cli-managed-ai': f('available', 'interfaces'),
  'session-handoff': f('available', 'interfaces'),
  'embed-elements': f('available', 'interfaces'),
  'skills-plugin': f('available', 'interfaces'),
  'mcp-server': f('planned', 'interfaces'),
  // ai + investigation
  'dtql-joins': f('available', 'ai'),
  'browser-cross-source': f('in-development', 'ai'),
  'investigation-trace': f('in-development', 'ai'),
  'jev-decisions': f('planned', 'ai'),
  'data-observations': f('in-development', 'ai'),
  'web-managed-ai': f('in-development', 'ai'),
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
  'anonymous-web-demo': f('in-development', 'demo'),
  'clone-demo': f('planned', 'demo'),
} as const satisfies Record<string, FeatureRecord>;

export type FeatureId = keyof typeof FEATURES;

export const FEATURE_IDS = Object.keys(FEATURES) as FeatureId[];

export const statusOf = (id: FeatureId): Status => FEATURES[id].status;

/** Ids of every feature in a given status, in registry order. */
export const featuresWithStatus = (status: Status): FeatureId[] =>
  FEATURE_IDS.filter((id) => FEATURES[id].status === status);

/** Ids of every feature in an area, in registry order. */
export const featuresInArea = (area: FeatureArea): FeatureId[] =>
  FEATURE_IDS.filter((id) => FEATURES[id].area === area);
