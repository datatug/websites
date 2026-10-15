/**
 * Real, captured examples for the CLI command pages on datatug.io (`/apps/cli/compare/`, `/apps/cli/backup-migrate/`) and the commands page on datatug.ai (`/commands/`).
 *
 * Everything here was run, not written: `datatug` 0.78.0 (darwin/arm64) on 2026-10-15 against the public Northwind
 * sample database (https://northwind.demodb.dev/data/northwind.sqlite, the demo-db/northwind source.sqlite) and the
 * public `datatug/datatug-demo-project`. No production or hosted database was touched. The outputs are verbatim
 * except where a comment says a block is trimmed (the relations with no differences are left out of `COMPARE_OUTPUT`).
 * A test (`apps/io/test/cli-commands.test.mjs`) pins the command lines the pages print to these constants, so a page cannot
 * show a command nobody ran.
 *
 * Re-check when the CLI changes: re-run the two setup blocks, replace the outputs, update `CHECKED_WITH`.
 */

export const CHECKED_WITH = { version: '0.78.0', date: '2026-10-15' } as const;

/** Public sample data the examples start from. */
export const SAMPLE_DB_URL = 'https://northwind.demodb.dev/data/northwind.sqlite';
export const DEMO_PROJECT_REPO = 'https://github.com/datatug/datatug-demo-project';

export const INSTALL = 'curl -fsSL https://datatug.io/install/get-cli | sh';

// ── compare ────────────────────────────────────────────────────────────────────────────────────────────────────

/** Two SQLite copies of Northwind; the right one has four seeded differences. */
export const COMPARE_SETUP = `git clone ${DEMO_PROJECT_REPO}
curl -fsSLo left.sqlite ${SAMPLE_DB_URL}
cp left.sqlite right.sqlite
sqlite3 right.sqlite "
  UPDATE Products SET UnitPrice = UnitPrice + 1 WHERE ProductID IN (1, 2);
  INSERT INTO Categories (CategoryName, Description) VALUES ('Seeded', 'Added on the right');
  DELETE FROM Shippers WHERE ShipperID = 3;
  ALTER TABLE Regions ADD COLUMN Note TEXT;"
export LEFT_DB="sqlite://$PWD/left.sqlite" RIGHT_DB="sqlite://$PWD/right.sqlite"`;

export const COMPARE_RUN = `datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB \\
  --details --limit 20`;

/** Verbatim, minus the nine relations that had no differences (they print as "+0 -0 ~0, N unchanged"). */
export const COMPARE_OUTPUT = `dev/northwind-sqlite -> dev/northwind-sqlite: +1 added, -1 removed, ~6 changed, 3303 unchanged
schema: Regions.Note exists only in right
relation Categories (primary-key identity): +1 -0 ~0, 8 unchanged (rows 8 -> 9)
  added [CategoryID=9] CategoryID: <absent> -> "9" CategoryName: <absent> -> "Seeded" Description: <absent> -> "Added on the right" Picture: <absent> -> null
relation Products (primary-key identity): +0 -0 ~2, 75 unchanged (rows 77 -> 77)
  changed [ProductID=1] UnitPrice: "18" -> "19"
  changed [ProductID=2] UnitPrice: "19" -> "20"
relation Regions (primary-key identity): +0 -0 ~4, 0 unchanged (rows 4 -> 4)
  changed [RegionID=1] Note: null -> null
  changed [RegionID=2] Note: null -> null
  changed [RegionID=3] Note: null -> null
  changed [RegionID=4] Note: null -> null
relation Shippers (primary-key identity): +0 -1 ~0, 2 unchanged (rows 3 -> 2)
  removed [ShipperID=3] CompanyName: "Federal Shipping" -> <absent> Phone: "(503) 555-9931" -> <absent> ShipperID: "3" -> <absent>`;

/** The same run with `--json --details`, the summary and the one relation an agent most likely reads next. */
export const COMPARE_JSON_RUN = `datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB \\
  --json --details --limit 20 > compare.json
jq -c '.summary, .schemaChanges' compare.json
jq '.relations[] | select(.name == "Shippers")' compare.json`;

export const COMPARE_JSON_OUTPUT = `{"added":1,"removed":1,"changed":6,"unchanged":3303}
["Regions.Note exists only in right"]
{
  "name": "Shippers",
  "kind": "relation",
  "identity": "primary-key",
  "leftRows": 3,
  "rightRows": 2,
  "counts": { "added": 0, "removed": 1, "changed": 0, "unchanged": 2 },
  "details": [
    {
      "id": "ShipperID=3",
      "status": "removed",
      "fields": [
        { "name": "CompanyName", "before": "Federal Shipping", "after": null, "afterAbsent": true },
        { "name": "Phone", "before": "(503) 555-9931", "after": null, "afterAbsent": true },
        { "name": "ShipperID", "before": "3", "after": null, "afterAbsent": true }
      ]
    }
  ]
}`;

// ── db copy / db export ────────────────────────────────────────────────────────────────────────────────────────

/** A date-free working copy of Northwind (see the limits on the page: temporal columns are not safe to copy yet). */
export const COPY_SETUP = `git clone ${DEMO_PROJECT_REPO}
curl -fsSLo northwind.sqlite ${SAMPLE_DB_URL}
sqlite3 northwind.sqlite ".backup source.sqlite"
sqlite3 source.sqlite "$(sqlite3 source.sqlite "select 'DROP VIEW \\"'||name||'\\";' from sqlite_master where type='view'")
  DROP TABLE Employees; DROP TABLE Orders; DROP TABLE EmployeeTerritories; DROP TABLE \\"Order Details\\";"`;

export const COPY_BACKUP = `sqlite3 backup.sqlite "PRAGMA user_version=1"     # the target SQLite file must already exist
datatug db copy --from "sqlite://$PWD/source.sqlite" --to "sqlite://$PWD/backup.sqlite"`;

export const COPY_BACKUP_OUTPUT = `db copy: replicated schema for 9/9 collections (0 skipped), copied 267 rows`;

export const COPY_VERIFY = `export LEFT_DB="sqlite://$PWD/source.sqlite" RIGHT_DB="sqlite://$PWD/backup.sqlite"
datatug compare northwind-sqlite northwind-sqlite \\
  --project ./datatug-demo-project/demo-project-1 \\
  --left-environment dev --right-environment dev \\
  --left-source env:LEFT_DB --right-source env:RIGHT_DB`;

/** Verbatim: the first lines of the comparison (the per-relation lines that follow all read "+0 -0 ~0"). */
export const COPY_VERIFY_OUTPUT = `dev/northwind-sqlite -> dev/northwind-sqlite: +0 added, -0 removed, ~0 changed, 267 unchanged
schema: CustomerCustomerDemo foreign keys differ
schema: Products foreign keys differ
schema: Territories foreign keys differ`;

export const EXPORT_RUN = `datatug db export --from "sqlite://$PWD/source.sqlite" --to "ingitdb://$PWD/backup-ingitdb" --records-format jsonl
ls backup-ingitdb
head -n 2 backup-ingitdb/Shippers/records.jsonl`;

export const EXPORT_OUTPUT = `db export: exported 9 collections and 267 rows to ingitdb:///.../backup-ingitdb
Categories
CustomerCustomerDemo
CustomerDemographics
Customers
Products
Regions
Shippers
Suppliers
Territories
{"$ID":"pk-W1siaW50NjQiLDFdXQ","CompanyName":"Speedy Express","Phone":"(503) 555-9831","ShipperID":1}
{"$ID":"pk-W1siaW50NjQiLDJdXQ","CompanyName":"United Package","Phone":"(503) 555-3199","ShipperID":2}`;

export const RESTORE_RUN = `sqlite3 restored.sqlite "PRAGMA user_version=1"
datatug db copy --from "ingitdb://$PWD/backup-ingitdb" --to "sqlite://$PWD/restored.sqlite"`;

export const RESTORE_OUTPUT = `db copy: replicated schema for 9/9 collections (0 skipped), copied 267 rows`;

/** Copy only part of a database; an existing target table is never overwritten unless asked. */
export const COPY_PARTIAL = `datatug db copy --from "sqlite://$PWD/source.sqlite" --to "sqlite://$PWD/part.sqlite" \\
  --include Categories,Shippers --where Categories:CategoryID:'<=':3`;

export const COPY_REFUSAL_OUTPUT = `target table "Shippers" already contains 3 row(s) — pass --overwrite=recreate or --overwrite=reload.`;

// ── other commands the CLI page promotes ───────────────────────────────────────────────────────────────────────

export const QUERY_RUN = `datatug query run --db "sqlite://$PWD/left.sqlite" --from Shippers --no-policies --format json`;

export const QUERY_RUN_OUTPUT = `access: running without access policies
[
{"$key":"__dalgo_record_id","CompanyName":"Speedy Express","Phone":"(503) 555-9831","ShipperID":1},
{"$key":"__dalgo_record_id","CompanyName":"United Package","Phone":"(503) 555-3199","ShipperID":2},
{"$key":"__dalgo_record_id","CompanyName":"Federal Shipping","Phone":"(503) 555-9931","ShipperID":3}
]`;

export const SCAN_SHOW = `datatug scan -D sqlite3 --path ./left.sqlite -d ./scanned --env local --db northwind
datatug show -d ./scanned --depth columns --format text | head -n 9`;

export const SCAN_SHOW_OUTPUT = `Project scanned
Environment local
  Source northwind (sqlite3)
    Schema main
      Table Categories
        CategoryID INTEGER pk
        CategoryName TEXT
        Description TEXT
        Picture BLOB`;
