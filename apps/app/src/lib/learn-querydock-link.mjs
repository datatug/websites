import input from '../content/learn/chinook-querydock.json' with { type: 'json' };
import { once } from 'node:events';
import { constants, createGzip } from 'node:zlib';

const prefix = JSON.stringify(input).slice(0, -1);

/** A self-contained fragment: the query and its derived Chinook input travel together.
 * The fixed prefix is flushed within ONE gzip member so repeated input compresses
 * efficiently in the enclosing article, without concatenated-member browser issues.
 * @param {string} id
 * @param {{title: string, sql: string}} example
 * @returns {Promise<string>}
 */
export async function createQueryDockRunHref(id, example) {
  if (!id || !example?.title || typeof example.sql !== 'string' || !example.sql.trim()) {
    throw new TypeError('A QueryDock lesson link requires an id, title and non-empty SQL.');
  }
  const variable = JSON.stringify({
    title: `Chinook — ${example.title}`,
    queries: [{ id, name: example.title, sql: example.sql, parameters: {} }],
    activeQueryId: id,
  });
  const gzip = createGzip({ level: 9 });
  const chunks = [];
  gzip.on('data', (chunk) => chunks.push(chunk));
  const complete = once(gzip, 'end');
  gzip.write(prefix);
  await new Promise((resolve, reject) => gzip.flush(constants.Z_SYNC_FLUSH, (error) => error ? reject(error) : resolve()));
  gzip.end(`,${variable.slice(1)}`);
  await complete;
  return `https://querydock.run/sql/#s=${Buffer.concat(chunks).toString('base64url')}`;
}
