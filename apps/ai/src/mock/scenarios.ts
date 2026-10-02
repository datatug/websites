/** The curated hero scenarios (ids are the contract with DataTug.app's /demo route). */
export const SCENARIO_IDS = ['countries-music-per-capita', 'jazz-artists', 'customer-artist-path'] as const;
export type ScenarioId = (typeof SCENARIO_IDS)[number];

export const DEFAULT_SCENARIO: ScenarioId = 'countries-music-per-capita';

/** Sent when the visitor edits the question: the app then runs the free-form path, not a golden path. */
export const CUSTOM_SCENARIO = 'custom';

/** What each golden path exercises. Lets the same table drive regression tests later. */
export const SCENARIO_CONCEPTS: Record<ScenarioId, readonly string[]> = {
  'countries-music-per-capita': ['cross-source', 'meaning', 'mapping', 'derived-metric'],
  'jazz-artists': ['relationship', 'join-paths', 'jev-decisions', 'navigation'],
  'customer-artist-path': ['schema', 'meaning', 'path-explanation'],
};
