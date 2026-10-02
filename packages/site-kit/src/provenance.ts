/**
 * Provenance classes: where a piece of knowledge came from and how far it can be
 * trusted. Used for trace steps, MeaningGraph evidence and the legend, on both
 * sites. Each class has a colour token (--dt-prov-<id>) AND a distinct shape, so
 * meaning never rests on colour alone.
 *
 * Tiers: authoritative knowledge is reused deterministically; corroborated
 * knowledge is reused with a visible caveat; suggested knowledge is never
 * reused silently.
 */
export type ProvenanceId =
  | 'schema'
  | 'declared'
  | 'confirmed'
  | 'verified'
  | 'observed'
  | 'inferred'
  | 'ai'
  | 'hypothesis';

export type ProvenanceTier = 'authoritative' | 'corroborated' | 'suggested';

export const PROVENANCE: readonly { id: ProvenanceId; tier: ProvenanceTier }[] = [
  { id: 'schema', tier: 'authoritative' },
  { id: 'declared', tier: 'authoritative' },
  { id: 'confirmed', tier: 'authoritative' },
  { id: 'verified', tier: 'authoritative' },
  { id: 'observed', tier: 'corroborated' },
  { id: 'inferred', tier: 'corroborated' },
  { id: 'ai', tier: 'suggested' },
  { id: 'hypothesis', tier: 'suggested' },
];

export const TIERS: readonly ProvenanceTier[] = ['authoritative', 'corroborated', 'suggested'];

/** 16x16 glyph paths, one distinct silhouette per class. */
export const PROVENANCE_GLYPH: Record<ProvenanceId, { d: string; fill: boolean; dash?: boolean }> = {
  schema: { d: 'M3.5 3.5h9v9h-9z', fill: true },
  declared: { d: 'M8 2l6 6-6 6-6-6z', fill: true },
  confirmed: { d: 'M8 1.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 8 1.8zm-1.1 8.6L4.6 8.1l1-1 1.3 1.3 3.5-3.5 1 1z', fill: true },
  verified: { d: 'M8 1.6l5.3 3v6.8L8 14.4l-5.3-3V4.6z', fill: true },
  observed: { d: 'M8 2a6 6 0 1 0 0 12V2z', fill: true },
  inferred: { d: 'M2.4 13.6V2.4a11.2 11.2 0 0 1 11.2 11.2z', fill: true },
  ai: { d: 'M8 2.2l6 10.6H2z', fill: false },
  hypothesis: { d: 'M8 2.4a5.6 5.6 0 1 0 0 11.2A5.6 5.6 0 0 0 8 2.4z', fill: false, dash: true },
};
