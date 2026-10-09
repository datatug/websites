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

/**
 * Where the sites send a person into the app. DataTug.app's start page is `/home` (the app's own address, not the landing
 * that owns `/`), and its sign-in page is `/login`: "Sign in" goes to the second, "Get started" and "Open app" to the first.
 * One constant each, so a change of either address is made here and nowhere else. Sites that let a build override the app's
 * address (PUBLIC_DATATUG_APP_URL, for the Ask hand-off) do not apply it to these two.
 */
export const APP_SIGN_IN_URL = `${DOORS.app}/login`;
export const APP_HOME_URL = `${DOORS.app}/home`;
