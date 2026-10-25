import contract from '../../public/static/learn/chinook-teaching-contract.json' with { type: 'json' };

/** Open the exact displayed query in the public, read-only SQLite editor.
 * @param {string} query Exact query shown in the lesson.
 * @param {'teaching'|'full'} mode Dataset to run against.
 * @returns {string}
 */
export function createLearnRunHref(query, mode = 'teaching') {
  if (typeof query !== 'string' || !query.trim()) {
    throw new TypeError('A lesson RUN link requires a non-empty query.');
  }
  if (!/^[a-f0-9]{40}$/.test(contract.projectRevision)) throw new TypeError('A lesson RUN link requires an immutable project revision.');
  const connections = { teaching: 'chinook-teaching-sqlite', full: 'chinook-sqlite' };
  if (!Object.hasOwn(connections, mode)) throw new TypeError('Unknown lesson dataset.');
  const editor = 'https://datatug.app/project/github.com/datatug/datatug-demo-project/sql-lessons/-/query';
  const params = new URLSearchParams({ q: query, queryType: 'sql', connection: connections[mode], ref: contract.projectRevision, run: '1' });
  return `${editor}?${params}`;
}
