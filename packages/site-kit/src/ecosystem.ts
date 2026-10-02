/** The DataTug ecosystem: each project has one clear job. Copy lives in strings.ts. */
export type EcosystemId = 'datatug' | 'meaninggraph' | 'ovdb' | 'ingitdb' | 'uibubbles' | 'incidentius';

export const ECOSYSTEM: readonly { id: EcosystemId; name: string; href: string }[] = [
  { id: 'datatug', name: 'DataTug', href: 'https://datatug.io' },
  { id: 'meaninggraph', name: 'MeaningGraph', href: 'https://meaninggraph.io' },
  { id: 'ovdb', name: 'OVDB', href: 'https://openvaultdb.com' },
  { id: 'ingitdb', name: 'inGitDB', href: 'https://ingitdb.com' },
  { id: 'uibubbles', name: 'UIBubbles', href: 'https://uibubbles.org' },
  { id: 'incidentius', name: 'Incidentius', href: 'https://incidentius.com' },
];

export const GITHUB = {
  org: 'https://github.com/datatug',
  /** Repository whose star count the star treatment shows. */
  starRepo: 'datatug/datatug-cli',
} as const;

/** The three front doors of one platform. */
export const DOORS = {
  io: 'https://datatug.io',
  ai: 'https://datatug.ai',
  /** Default hosted app; sites override via PUBLIC_DATATUG_APP_URL. */
  app: 'https://datatug.app',
} as const;
