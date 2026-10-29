import { createHash } from 'node:crypto';
import input from '../content/learn/chinook-querydock.json' with { type: 'json' };
import examples from '../content/learn/examples.json' with { type: 'json' };
import manifest from '../content/learn/querydock-curated.json' with { type: 'json' };

// Build-time source signatures prevent publishing stale catalog destinations.
// Runtime uses RFC 8785 digests for the catalog, dataset, query and complete snapshot.
const sourceHash = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
if (sourceHash(input) !== manifest.sourceInputDigest || sourceHash(examples) !== manifest.sourceExamplesDigest) {
  throw new Error('Lesson sources changed. Regenerate and ship the immutable QueryDock catalog before publishing.');
}

/** Open the exact immutable curated revision; no query data or login is needed in the URL.
 * @param {string} id
 * @param {{title: string, sql: string}} example
 * @returns {Promise<string>}
 */
export async function createQueryDockRunHref(id, example) {
  const entry = Object.hasOwn(manifest.catalog.examples, id) ? manifest.catalog.examples[id] : undefined;
  const query = Object.hasOwn(manifest.queries, id) ? manifest.queries[id] : undefined;
  if (!entry || !query || query.name !== example?.title || query.sql !== example?.sql) {
    throw new TypeError('A QueryDock lesson link requires the exact registered example.');
  }
  return `https://querydock.run/sql/example/${manifest.catalogDigest}/${id}/${entry.snapshotDigest}/`;
}
