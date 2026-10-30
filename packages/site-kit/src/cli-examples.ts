/**
 * Real, captured examples for the CLI command pages on datatug.io (`/apps/cli/compare/`, `/apps/cli/backup-migrate/`,
 * the "Powerful commands" section) and the commands page on datatug.ai (`/commands/`).
 *
 * The command lines are in `cli-snippets.ts`. `scripts/record-cli-examples.mjs` runs those exact strings in order, in an
 * empty folder, on public sample data only (Northwind, `datatug/datatug-demo-project`; SQLite and inGitDB, no hosted or
 * production database), and writes everything they printed, with each exit status, to `cli-examples.recorded.json`.
 * What a page shows is that record, verbatim, with two documented exceptions:
 *   - the working folder's path is written `/work` (done by the recorder);
 *   - for the export step the timestamped log lines (`2026/10/15 08:37:21 Definition of collection ... is valid`, ten of
 *     them) are left out, see `shownOutput`; the page says so.
 * The tests (`apps/io/test/cli-commands.test.mjs`, `packages/site-kit/test/cli-examples.test.mjs`) fail when a snippet
 * and its record disagree or a page shows something else. Re-record when the CLI changes.
 */
import RECORD from './cli-examples.recorded.json' with { type: 'json' };
import { SNIPPETS, INSTALL, SAMPLE_DB_URL, DEMO_PROJECT_REPO, type StepId } from './cli-snippets.ts';

export { INSTALL, SAMPLE_DB_URL, DEMO_PROJECT_REPO, SNIPPETS };
export type { StepId };

export const CHECKED_WITH = { version: RECORD.version, date: RECORD.date } as const;

/** The recorded run of one step. */
export const recorded = (id: StepId) => {
  const s = (RECORD.steps as Record<string, { code: string; output: string; exit: number }>)[id];
  if (!s) throw new Error(`no recorded run for step ${id}: run pnpm --filter @datatug/site-kit record:cli`);
  return s;
};

/** A step's command lines. */
export const code = (id: StepId): string => SNIPPETS[id];

/** What a page shows for a step: the record, except the timestamped log lines of `db export`. */
export const shownOutput = (id: StepId): string => {
  const out = recorded(id).output;
  return id === 'copy-export' ? out.split('\n').filter((l) => !/^\d{4}\/\d\d\/\d\d \d\d:\d\d:\d\d /.test(l)).join('\n') : out;
};
/** How many lines `shownOutput` left out of a step (the page states it). */
export const omittedLines = (id: StepId): number => recorded(id).output.split('\n').length - shownOutput(id).split('\n').length;
