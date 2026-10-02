import type { FeatureId } from '@datatug/site-kit/features';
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

export const CHANNELS = [
  { id: 'web', features: ['browser-chat-byok', 'web-managed-ai'] },
  { id: 'tui', features: ['cli-chat'] },
  { id: 'cli', features: ['cli-managed-ai'] },
  { id: 'embeds', features: ['embed-elements'] },
  { id: 'agents', features: ['skills-plugin'] },
  { id: 'mcp', features: ['mcp-server'] },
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

export const JOURNEY = [
  { id: 'ask', feature: 'anonymous-web-demo' },
  { id: 'inspect', feature: null },
  { id: 'keep', feature: 'clone-demo' },
] as const satisfies readonly { id: string; feature: FeatureId | null }[];
