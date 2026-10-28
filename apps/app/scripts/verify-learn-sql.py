#!/usr/bin/env python3
"""Check every displayed query and download against the complete, unmodified
Chinook SQLite database. Frozen outputs are never updated by this verifier.
--run-fixture can point to the app's actual bundled copy for cross-repo parity.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sqlite3

ROOT = Path(__file__).resolve().parents[1]
SOURCE_SHA256 = '7651ba378ac2fcd0dfc3c66fb101f7a7eed3ba39a612ec642b96e20702061f15'
SOURCE_BYTES = 1007616
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--run-fixture', type=Path, default=ROOT / 'public/static/learn/chinook.sqlite')
args = parser.parse_args()
assert hashlib.sha256(args.run_fixture.read_bytes()).hexdigest() == SOURCE_SHA256, 'RUN fixture SHA mismatch'
assert args.run_fixture.stat().st_size == SOURCE_BYTES, 'RUN fixture byte count mismatch'
rights = json.loads((ROOT / 'public/static/learn/chinook-source-rights.json').read_text())
provider = rights['sourceRights'][0]
assert provider['declaration']['spdx'] == 'MIT'
assert provider['transformations'] == [], 'database must be unmodified'
assert any(pin.get('sha256') == SOURCE_SHA256 and pin.get('bytes') == SOURCE_BYTES for pin in provider['pins'])
db = sqlite3.connect(f'file:{args.run_fixture.resolve()}?mode=ro', uri=True)
examples = json.loads((ROOT / 'src/content/learn/examples.json').read_text())
assert sqlite3.sqlite_version_info >= (3, 25, 0)
for key, example in examples.items():
    floor = '3.25.0+' if re.search(r'\bOVER\s*\(', example['sql'], re.I) else '3.8.3+' if re.search(r'\b(?:WITH|VALUES)\b', example['sql'], re.I) else '3+'
    assert example['sqliteVersion'] == floor, (key, 'incorrect SQLite feature floor', floor)
    cursor = db.execute(example['sql'])
    assert [col[0] for col in cursor.description] == example['columns'], key
    assert [list(row) for row in cursor.fetchall()] == example['rows'], (key, 'full Chinook result parity')
# QueryDock carries a derived three-table input; the downloadable database above stays unmodified.
portable = json.loads((ROOT / 'src/content/learn/chinook-querydock.json').read_text())
subset = sqlite3.connect(':memory:')
subset.executescript(portable['schemaSql'])
subset.executescript(portable['seed']['sql'])
subset.execute('PRAGMA foreign_keys=ON')
assert subset.execute('PRAGMA foreign_key_check').fetchall() == []
assert sorted(row[0] for row in subset.execute("SELECT name FROM sqlite_master WHERE type='table'")) == ['Customer', 'Employee', 'Invoice']
for table, count in [('Employee', 8), ('Customer', 59), ('Invoice', 412)]:
    assert subset.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0] == count
    assert subset.execute(f'SELECT * FROM "{table}" ORDER BY 1').fetchall() == db.execute(f'SELECT * FROM "{table}" ORDER BY 1').fetchall()
for key, example in examples.items():
    cursor = subset.execute(example['sql'])
    assert [col[0] for col in cursor.description] == example['columns'], (key, 'QueryDock columns')
    assert [list(row) for row in cursor.fetchall()] == example['rows'], (key, 'QueryDock input parity')
subset.close()

# Counterexamples to overgeneralized aggregate and NULL rules.
assert db.execute('SELECT COUNT(*), SUM(Total), AVG(Total) FROM Invoice WHERE 0').fetchall() == [(0, None, None)]
for suffix in ['LIMIT 0', 'LIMIT 1 OFFSET 1']:
    assert db.execute(f'SELECT SUM(Total) FROM Invoice WHERE 0 {suffix}').fetchall() == []
# HAVING without GROUP BY was added in SQLite 3.39.0; displayed examples
# remain compatible with the earlier feature floors recorded above.
if sqlite3.sqlite_version_info >= (3, 39, 0):
    assert db.execute('SELECT SUM(Total) FROM Invoice WHERE 0 HAVING 0').fetchall() == []
assert db.execute('SELECT NULL = NULL, NULL <> 1, NULL < 1, NULL > 1, NULL IS NULL, NULL IS NOT NULL').fetchone() == (None, None, None, None, 1, 0)
assert db.execute('''SELECT COUNT(*) FROM (
 SELECT SUM(Total) OVER (ORDER BY InvoiceDate, InvoiceId) AS DefaultTotal,
 SUM(Total) OVER (ORDER BY InvoiceDate, InvoiceId ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RowsTotal
 FROM Invoice
) WHERE DefaultTotal IS NOT RowsTotal''').fetchone() == (0,)
# Independent full-database and pedagogical invariants beyond frozen snapshots.
assert db.execute('SELECT COUNT(*) FROM Customer').fetchone()[0] == 59
assert db.execute('SELECT COUNT(*) FROM Invoice').fetchone()[0] == 412
assert len(db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()) == 11
assert len(examples['join']['rows']) == len(examples['window']['rows']) == 412
assert len(examples['customers']['rows']) == len(examples['group']['rows']) == 59
assert examples['exists']['rows'] == examples['distinct']['rows'] == examples['in']['rows']
assert len(examples['exists']['rows']) == 59
assert examples['none']['rows'] == []
assert examples['cross']['rows'] == [[24308]]
assert examples['null-in']['rows'] == []
assert examples['null-exists']['rows'] == [[2]]
assert examples['scalar']['rows'] == examples['derived']['rows']
assert [row[0] for row in examples['join-ex1']['rows']] == [6, 26, 45, 46]
assert sum(row[1] for row in examples['join-ex2']['rows']) == 4
assert sum(row[1] == 0 for row in examples['join-ex2']['rows']) == 55
assert sum(row[2] is None for row in examples['left']['rows']) == 55
assert len(examples['running']['rows']) == 7
assert examples['running']['rows'][-1][-1] == 39.62
assert [row[4] for row in examples['ties']['rows'][:4]] == [1, 2, 2, 4]
assert [row[5] for row in examples['ties']['rows'][:4]] == [1, 2, 2, 3]
assert all(row[3] == row[4] for row in examples['frames']['rows'])
assert examples['filter-where']['rows'] == examples['filter-having']['rows'] == [[1, 7, 39.62], [2, 7, 37.62], [3, 7, 39.62]]
assert examples['filter-redundant']['rows'] == examples['filter-where']['rows']
assert examples['filter-population']['rows'] == [[412, 59, 21, 3]]
assert examples['filter-aggregate']['rows'] == examples['filter-outer']['rows']
assert [row[0] for row in examples['filter-aggregate']['rows']] == [6, 26, 45, 46, 57]
assert len(examples['filter-annual']['rows']) == 18
assert len(examples['filter-ex2']['rows']) == 26
try:
    db.execute('SELECT CustomerId FROM Invoice WHERE SUM(Total) > 45 GROUP BY CustomerId')
except sqlite3.OperationalError as error:
    assert 'aggregate' in str(error).lower()
else:
    raise AssertionError('same-level WHERE must reject its aggregate condition')
assert examples['aggregate-overall']['rows'] == [[412, 2328.6, 5.65]]
assert examples['aggregate-nulls']['rows'] == [[59, 10, 49]]
assert len(examples['aggregate-country']['rows']) == 24
assert len(examples['aggregate-composite']['rows']) == 53
assert sum(row[1] for row in examples['aggregate-country']['rows']) == 412
assert sum(row[2] for row in examples['aggregate-composite']['rows']) == 412
for page in (ROOT / 'src/pages/en/learn/sql').glob('*.astro'):
    for key in re.findall(r'<(?:Example|Exercise) id="([^"]+)"', page.read_text()):
        assert key in examples, (page, key)
for slug in ['joins-vs-subqueries', 'window-functions', 'where-vs-having', 'group-by-and-having']:
    sql = (ROOT / f'public/static/learn/{slug}.sql').read_text()
    db.executescript(sql)
    page = (ROOT / f'src/pages/en/learn/sql/{slug}.astro').read_text()
    used = re.findall(r'<(?:Example|Exercise) id="([^"]+)"', page)
    used += [key for group in re.findall(r'ids=\{\[([^]]+)\]\}', page) for key in re.findall(r"'([^']+)'", group)]
    for key in used:
        assert examples[key]['sql'] in sql, (slug, key)
print(f'PASS: {len(examples)} SQL examples + full Chinook RUN parity + all four downloads; 59 customers / 412 invoices; SQLite {sqlite3.sqlite_version}')
