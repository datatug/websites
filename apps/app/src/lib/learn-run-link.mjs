/**
 * Public read-only editor handoff. SQL lives in the fragment so it is not sent
 * to the web server as a query string. The app validates the declared source
 * and uses its existing pinned SQLite runner before attempting execution.
 * @param {string} sql Exact SQL shown in the lesson.
 * @returns {string}
 */
export function createLearnRunHref(sql) {
  if (typeof sql !== 'string' || !sql.trim()) {
    throw new TypeError('A lesson RUN link requires non-empty SQL.');
  }
  const editor = 'https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/query';
  const fragment = new URLSearchParams({ sql, connection: 'chinook-sqlite', run: '1' });
  return `${editor}#${fragment}`;
}
