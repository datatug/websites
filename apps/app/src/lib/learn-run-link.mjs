/** Open the exact displayed query against the public Chinook database.
 * @param {string} query Exact query shown in the lesson.
 * @returns {string}
 */
export function createLearnRunHref(query) {
  if (typeof query !== 'string' || !query.trim()) {
    throw new TypeError('A lesson Run link requires a non-empty query.');
  }
  const editor = 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/query';
  const params = new URLSearchParams({ q: query, queryType: 'sql', connection: 'chinook-sqlite', run: '1' });
  return `${editor}?${params}`;
}
