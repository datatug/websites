#!/usr/bin/env python3
"""Execute every displayed SQL block and exercise against the checked-in fixture.
No network, external database or writable source database. Expected results are
reviewable frozen outputs in examples.json; this script never updates them.
Optional --source PATH verifies extracted values against the original database.
"""
import argparse
import hashlib
import json
from pathlib import Path
import sqlite3
import re

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path)
parser.add_argument('--run-fixture', type=Path, default=ROOT / 'public/static/learn/chinook-teaching.sqlite')
parser.add_argument('--run-contract', type=Path, default=ROOT / 'public/static/learn/chinook-teaching-contract.json')
args = parser.parse_args()
fixture = ROOT / 'public/static/learn/chinook-teaching.sql'
db = sqlite3.connect(':memory:')
db.executescript(fixture.read_text())
examples = json.loads((ROOT / 'src/content/learn/examples.json').read_text())
assert sqlite3.sqlite_version_info >= (3, 25, 0)
# Check the actual app binary, never a regenerated stand-in.
consumer_contract = json.loads((ROOT / 'public/static/learn/chinook-teaching-contract.json').read_text())
assert re.fullmatch(r'[a-f0-9]{40}', consumer_contract['projectRevision']), 'immutable demo project revision required'
contract = json.loads(args.run_contract.read_text())
assert {k: v for k, v in consumer_contract.items() if k != 'projectRevision'} == {k: v for k, v in contract.items() if k != 'projectRevision'}, 'RUN and website core contracts differ'
assert contract['projectFolder'] == 'sql-lessons'
assert contract['connectionId'] == 'chinook-teaching-sqlite'
assert contract['queryLink'] == {'text': 'q', 'type': 'queryType', 'requiredType': 'sql', 'autoRun': 'run=1'}
assert hashlib.sha256(args.run_fixture.read_bytes()).hexdigest() == contract['fixture']['sha256'], 'RUN fixture SHA mismatch'
assert args.run_fixture.stat().st_size == contract['fixture']['bytes'], 'RUN fixture byte count mismatch'
assert hashlib.sha256(fixture.read_bytes()).hexdigest() == contract['inputSql']['sha256'], 'teaching SQL SHA mismatch'
rights = ROOT / 'public/static/learn/chinook-teaching-source-rights.json'
assert hashlib.sha256(rights.read_bytes()).hexdigest() == contract['sourceRights']['sha256'], 'source rights SHA mismatch'
run_db = sqlite3.connect(f'file:{args.run_fixture.resolve()}?mode=ro', uri=True)
# Check complete schema and contents beyond the displayed result snapshots.
assert list(run_db.iterdump()) == list(db.iterdump()), 'RUN binary and lesson SQL differ'
for key, example in examples.items():
    floor = '3.25.0+' if re.search(r'\bOVER\s*\(', example['sql'], re.I) else '3.8.3+' if re.search(r'\b(?:WITH|VALUES)\b', example['sql'], re.I) else '3+'
    assert example['sqliteVersion'] == floor, (key, 'incorrect SQLite feature floor', floor)
    run_cursor = run_db.execute(example['sql'])
    assert [col[0] for col in run_cursor.description] == example['columns'], (key, 'RUN columns')
    assert [list(row) for row in run_cursor.fetchall()] == example['rows'], (key, 'RUN result parity')
    cursor = db.execute(example['sql'])
    assert [col[0] for col in cursor.description] == example['columns'], key
    assert [list(row) for row in cursor.fetchall()] == example['rows'], key
# Independently stated pedagogical invariants beyond result snapshots.
assert db.execute('SELECT COUNT(*) FROM Customer').fetchone()[0] == 4
assert db.execute('SELECT COUNT(*) FROM Invoice').fetchone()[0] == 21
assert len(examples['join']['rows']) == 21
assert examples['exists']['rows'] == examples['distinct']['rows'] == examples['in']['rows']
assert examples['none']['rows'] == [[4, 'Bjørn']]
assert examples['null-in']['rows'] == []
assert examples['null-exists']['rows'] == [[2]]
assert examples['scalar']['rows'] == examples['derived']['rows']
assert examples['join-ex2']['rows'] == [[1, 7], [2, 7], [3, 7], [4, 0]]
assert examples['running']['rows'][-1][-1] == 39.62
assert len(examples['group']['rows']) == 3
assert len(examples['window']['rows']) == 21
assert [row[4] for row in examples['ties']['rows'][:4]] == [1, 2, 2, 4]
assert [row[5] for row in examples['ties']['rows'][:4]] == [1, 2, 2, 3]
assert all(row[3] == row[4] for row in examples['frames']['rows'])
# Every example used by a page must be catalogued and both downloads executable.
for page in (ROOT / 'src/pages/en/learn/sql').glob('*.astro'):
    for key in re.findall(r'<(?:Example|Exercise) id="([^"]+)"', page.read_text()):
        assert key in examples, (page, key)
for slug in ['joins-vs-subqueries', 'window-functions']:
    sql = (ROOT / f'public/static/learn/{slug}.sql').read_text()
    db.executescript(sql)
    for page in [ROOT / f'src/pages/en/learn/sql/{slug}.astro']:
        for key in re.findall(r'<(?:Example|Exercise) id="([^"]+)"', page.read_text()):
            assert examples[key]['sql'] in sql, (slug, key)
if args.source:
    provenance = json.loads((ROOT / 'src/content/learn/provenance.json').read_text())
    assert hashlib.sha256(args.source.read_bytes()).hexdigest() == provenance['sourceSha256']
    source = sqlite3.connect(f'file:{args.source}?mode=ro', uri=True)
    for table, columns, condition in [
        ('Customer', 'CustomerId, FirstName, LastName, Country', 'CustomerId <= 4'),
        ('Invoice', 'InvoiceId, CustomerId, InvoiceDate, Total', 'CustomerId <= 3'),
    ]:
        query = f'SELECT {columns} FROM {table} WHERE {condition} ORDER BY {table}Id'
        assert source.execute(query).fetchall() == db.execute(query).fetchall(), table
print(f'PASS: {len(examples)} SQL examples + bundled RUN binary parity + both downloads; SQLite {sqlite3.sqlite_version}; source verified={bool(args.source)}')
