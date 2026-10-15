/**
 * The command lines shown on the CLI command pages (datatug.io `/apps/cli/compare/`, `/apps/cli/backup-migrate/`, the
 * "Powerful commands" section, and datatug.ai `/commands/`). Code only. `scripts/record-cli-examples.mjs` runs these
 * exact strings, in the order of `SEQUENCES`, in an empty folder, and writes what they printed to
 * `cli-examples.recorded.ts`; `cli-examples.ts` reads the outputs from there. Edit a snippet and the tests fail until the
 * run is recorded again (`pnpm --filter @datatug/site-kit record:cli`; needs datatug, git, curl, sqlite3 and jq).
 */

/** Public sample data the examples start from. */
export const SAMPLE_DB_URL = 'https://northwind.demodb.dev/data/northwind.sqlite';
export const DEMO_PROJECT_REPO = 'https://github.com/datatug/datatug-demo-project';
export const INSTALL = 'curl -fsSL https://datatug.app/install/get-cli | sh';

export const SNIPPETS = {
  // ── compare page ──────────────────────────────────────────────────────────────────────────────────────────────
  'compare-setup': `git clone ${DEMO_PROJECT_REPO}
curl -fsSLo left.sqlite ${SAMPLE_DB_URL}
cp left.sqlite right.sqlite
sqlite3 right.sqlite "
  UPDATE Products SET UnitPrice = UnitPrice + 1 WHERE ProductID IN (1, 2);
  INSERT INTO Categories (CategoryName, Description) VALUES ('Seeded', 'Added on the right');
  DELETE FROM Shippers WHERE ShipperID = 3;
  ALTER TABLE Regions ADD COLUMN Note TEXT;"
export LEFT_DB="sqlite://$PWD/left.sqlite" RIGHT_DB="sqlite://$PWD/right.sqlite"`,

  'compare-run': `datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB \\
  --details --limit 20`,

  'compare-json': `datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB \\
  --json --details --limit 20 > compare.json
jq -c '.summary, .schemaChanges' compare.json
jq '.relations[] | select(.name == "Shippers")' compare.json`,

  // ── back up / restore / migrate page ──────────────────────────────────────────────────────────────────────────
  /** A date-free working copy of Northwind: db copy does not keep date text intact yet, see the limits on the page. */
  'copy-setup': `git clone ${DEMO_PROJECT_REPO}
curl -fsSLo northwind.sqlite ${SAMPLE_DB_URL}
sqlite3 northwind.sqlite ".backup source.sqlite"
sqlite3 source.sqlite "$(sqlite3 source.sqlite "select 'DROP VIEW \\"'||name||'\\";' from sqlite_master where type='view'")
  DROP TABLE Employees; DROP TABLE Orders; DROP TABLE EmployeeTerritories; DROP TABLE \\"Order Details\\";"`,

  'copy-backup': `sqlite3 backup.sqlite "PRAGMA user_version=1"     # db copy needs the target SQLite file to exist already
datatug db copy --from "sqlite://$PWD/source.sqlite" --to "sqlite://$PWD/backup.sqlite"`,

  'copy-verify': `export LEFT_DB="sqlite://$PWD/source.sqlite" RIGHT_DB="sqlite://$PWD/backup.sqlite"
datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB`,

  'copy-export': `datatug db export --from "sqlite://$PWD/source.sqlite" --to "ingitdb://$PWD/backup-ingitdb" --records-format jsonl
ls backup-ingitdb
head -n 2 backup-ingitdb/Shippers/records.jsonl`,

  'copy-restore': `sqlite3 restored.sqlite "PRAGMA user_version=1"
datatug db copy --from "ingitdb://$PWD/backup-ingitdb" --to "sqlite://$PWD/restored.sqlite"
export RIGHT_DB="sqlite://$PWD/restored.sqlite"
datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB`,

  'copy-partial': `sqlite3 part.sqlite "PRAGMA user_version=1"
datatug db copy --from "sqlite://$PWD/source.sqlite" --to "sqlite://$PWD/part.sqlite" \\
  --include Categories,Shippers --where Categories:CategoryID:'<=':3`,

  'copy-partial-again': `datatug db copy --from "sqlite://$PWD/source.sqlite" --to "sqlite://$PWD/part.sqlite" \\
  --include Categories,Shippers --where Categories:CategoryID:'<=':3`,

  // ── the "Powerful commands" section of the CLI page ───────────────────────────────────────────────────────────
  'cli-fetch': `curl -fsSLo northwind.sqlite ${SAMPLE_DB_URL}`,
  'cli-query-run': `datatug query run --db "sqlite://$PWD/northwind.sqlite" --from Shippers --no-policies --format json`,
  /** scan logs progress lines with timestamps on stderr; they are hidden here, the listing is what matters. */
  'cli-scan-show': `datatug scan -D sqlite3 --path ./northwind.sqlite -d ./scanned --env local --db northwind 2>/dev/null
datatug show -d ./scanned --depth columns | head -n 9`,
} as const;

export type StepId = keyof typeof SNIPPETS;

/** Each sequence runs in its own empty folder, one step after the other, in one shell (so exported variables carry over). */
export const SEQUENCES = {
  compare: ['compare-setup', 'compare-run', 'compare-json'],
  backup: ['copy-setup', 'copy-backup', 'copy-verify', 'copy-export', 'copy-restore', 'copy-partial', 'copy-partial-again'],
  cli: ['cli-fetch', 'cli-query-run', 'cli-scan-show'],
} as const satisfies Record<string, readonly StepId[]>;
