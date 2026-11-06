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
  starRepo: 'datatug/datatug',
} as const;

/** An item of a site's own header navigation (SiteHeader `nav`); `cta` draws it as the list's call to action. */
export type NavItem = { id: string; label: string; href: string; cta?: boolean };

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
 * One constant each, so a change of either address is made here and nowhere else. A site whose build overrides the app's
 * origin (PUBLIC_DATATUG_APP_URL) takes the same two addresses on that origin through `appSignInUrl` / `appHomeUrl`; the
 * landing, which is on datatug.app itself, and datatug.io's checkout pages, whose destination is fixed on production, use the constants. Addresses the app serves for a hand-off (`/demo`, `/subscribe`,
 * `/project/...`) are built from the origin alone and never use these.
 */
export const APP_SIGN_IN_PATH = '/login';
export const APP_HOME_PATH = '/home';
export const APP_SIGN_IN_URL = `${DOORS.app}${APP_SIGN_IN_PATH}`;
export const APP_HOME_URL = `${DOORS.app}${APP_HOME_PATH}`;

/**
 * The pricing page: `/en/pricing/` on datatug.app (English only), since it moved there from datatug.io (`datatug.io/pricing/` is a temporary redirect to it, query
 * string kept). One constant, so that the sites that link to the page (datatug.io's header and footer, datatug.ai's header and pricing summary, the kit's pricing
 * summary) open it directly and a later change of the address is made here and nowhere else. The landing itself links to the path (`PRICING_PATH`): its own page.
 */
export const PRICING_PATH = '/en/pricing/';
export const PRICING_URL = `${DOORS.app}${PRICING_PATH}`;

/** The app's sign-in page on a given origin (default datatug.app); a trailing slash on the origin is ignored. */
export function appSignInUrl(origin: string = DOORS.app): string {
  return `${origin.replace(/\/+$/, '')}${APP_SIGN_IN_PATH}`;
}

/** The app's start page on a given origin (default datatug.app); a trailing slash on the origin is ignored. */
export function appHomeUrl(origin: string = DOORS.app): string {
  return `${origin.replace(/\/+$/, '')}${APP_HOME_PATH}`;
}
