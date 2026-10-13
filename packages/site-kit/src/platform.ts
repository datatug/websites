import type { FeatureId } from './features';
import { APP_HOME_URL, DOORS, appHomeUrl } from './ecosystem.ts';

/**
 * What DataTug consists of, for the platform strip every DataTug site shows near the top
 * (components/PlatformStrip.astro). One list, so the parts, their order, their links and their statuses cannot drift
 * between datatug.io, datatug.ai and datatug.app. The words are in strings.ts (`platform`); the statuses are the registry's
 * (features.ts): a part lists the registry features whose status it shows, and the strip renders each through
 * <StatusPill/>. A line of copy never states a status, so a registry change cannot leave a stale sentence behind.
 *
 * The three ways into DataTug: the browser workspace, terminal UI and CLI, and an external AI agent. AI chat belongs
 * inside the browser and terminal products; skills are available, while the MCP server and embedded MCP views retain
 * their own statuses as supporting capabilities of the agent integration.
 */
export type PlatformPartId = 'app' | 'terminal' | 'agent';

export const PLATFORM_PARTS = [
  { id: 'app', features: ['web-app', 'browser-chat-byok', 'web-managed-ai'] },
  { id: 'terminal', features: ['tui-app', 'cli-chat', 'cli-managed-ai'] },
  { id: 'agent', features: ['skills-plugin', 'mcp-server', 'uibubbles-runtime'] },
] as const satisfies readonly { id: PlatformPartId; features: readonly FeatureId[] }[];

/** The sites that show the strip. */
export type PlatformSite = 'io' | 'ai' | 'app';

/**
 * Where a part's link goes on each site:
 *   external  an address on another site, used as is
 *   route     a page of this site; the site localises it (datatug.ai: /skills/ is /ru/skills/ in Russian)
 *   anchor    a place on the page the strip is on
 *   app       DataTug.app's start page; a site may override the app's origin (PUBLIC_DATATUG_APP_URL) and the page moves with it
 */
export type PlatformLink = { kind: 'app' } | { kind: 'external'; url: string } | { kind: 'route'; path: string } | { kind: 'anchor'; hash: string };

export const PLATFORM_LINKS: Record<PlatformSite, Record<PlatformPartId, PlatformLink>> = {
  io: {
    app: { kind: 'app' },
    // /apps/cli explains the terminal UI and carries the installer
    terminal: { kind: 'route', path: '/apps/cli/' },
    // the agent integration guide lives on DataTug.ai
    agent: { kind: 'external', url: `${DOORS.ai}/skills/` },
  },
  ai: {
    app: { kind: 'app' },
    // datatug.ai has no install page of its own: the skills page already sends people to datatug.io's
    terminal: { kind: 'external', url: `${DOORS.io}/apps/cli/` },
    agent: { kind: 'route', path: '/skills/' },
  },
  // datatug.app's landing: it owns `/`, `/en/*`, `/ru/*` and `/static/*`; any other path on the domain is the app, which answers
  // every address with a page, so a link to a page of this site that is not built there would never show as broken.
  // Hence full addresses for everything that is not the landing itself.
  app: {
    // the app's start page (`/home`), not the domain's root, which is the landing
    app: { kind: 'external', url: APP_HOME_URL },
    terminal: { kind: 'external', url: `${DOORS.io}/apps/cli/` },
    agent: { kind: 'external', url: `${DOORS.ai}/skills/` },
  },
};

/** The address of a part's link on a site. `localeHref` localises a route of the site (identity when the site has one language). */
export function platformHref(site: PlatformSite, id: PlatformPartId, opts: { appUrl?: string; localeHref?: (route: string) => string } = {}): string {
  const link = PLATFORM_LINKS[site][id];
  switch (link.kind) {
    case 'app':
      // the app's start page on the build's app origin (PUBLIC_DATATUG_APP_URL), not the origin itself: on datatug.app the root is the landing
      return appHomeUrl(opts.appUrl);
    case 'external':
      return link.url;
    case 'anchor':
      return link.hash;
    case 'route':
      return opts.localeHref ? opts.localeHref(link.path) : link.path;
  }
}

/**
 * Where the strip's intro sends a reader who wants the whole platform: datatug.io, shown as an explicit address on
 * DataTug.ai only. datatug.io is that address, so its strip has no such line (a self-link).
 */
export function platformWholeHref(site: PlatformSite): string | undefined {
  return site === 'ai' ? `${DOORS.io}/` : undefined;
}
