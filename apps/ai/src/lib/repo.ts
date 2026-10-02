import { getRepoFacts, GITHUB, type RepoFacts } from '@datatug/site-kit';

let cached: Promise<RepoFacts> | undefined;

/** One build-time lookup shared by every page (graceful nulls when offline). */
export const repoFacts = (): Promise<RepoFacts> => (cached ??= getRepoFacts(GITHUB.starRepo));
