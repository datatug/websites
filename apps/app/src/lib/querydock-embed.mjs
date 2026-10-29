/**
 * Build-time links for QueryDock's account-free embed (`https://querydock.run/sql/embed#…`).
 *
 * The fragment grammar and its readable encoder are owned by datatug/datatug-apps
 * (`apps/querydock-app/src/app/embed/fragment.ts`, spec: datatug/backstage
 * `spec/features/querydock-embed`). This file mirrors only the encoder for the readable
 * fields a lesson needs; `tests/unit/querydock-embed.test.mjs` pins the same golden
 * fragments that datatug-apps' `fragment.spec.ts` asserts, so the two cannot drift
 * silently. Change both together.
 */
export const QUERYDOCK_ORIGIN = 'https://querydock.run';
/** The portable-link bound the embed enforces before decoding anything. */
export const QUERYDOCK_FRAGMENT_MAX_CHARS = 128 * 1024;

/** Form-urlencoded but readable: space as +, unreserved and safe sub-delimiters kept. Field names keep `=` encoded.
 * @param {string} text
 * @param {boolean} [name]
 */
export function encodeFragmentPart(text, name = false) {
  return encodeURIComponent(text)
    .replace(/%20/g, '+')
    .replace(/%(24|2C|3B|3A|40|2F|3F|3D)/g, (escaped, hex) =>
      name && hex === '3D' ? escaped : String.fromCharCode(parseInt(hex, 16)),
    );
}

/** The readable fragment, fields in the generator's order.
 * @param {{ engine: 'postgres'|'sqlite'|'duckdb', title: string, schema?: string, seed?: string, query: string }} example
 * @returns {string}
 */
export function readableEmbedFragment({ engine, title, schema = '', seed = '', query }) {
  if (!['postgres', 'sqlite', 'duckdb'].includes(engine)) throw new TypeError(`Unsupported QueryDock engine ${engine}.`);
  if (typeof title !== 'string' || !title.trim()) throw new TypeError('A QueryDock embed needs a title.');
  if (typeof query !== 'string' || !query.trim()) throw new TypeError('A QueryDock embed needs a query.');
  /** @type {[string, string][]} */
  const fields = [['engine', engine], ['title', title]];
  if (schema) fields.push(['schema', schema]);
  if (seed) fields.push(['seed', seed]);
  fields.push(['query', query]);
  return '#' + fields.map(([name, value]) => `${encodeFragmentPart(name, true)}=${encodeFragmentPart(value)}`).join('&');
}

/** Embed and workspace links for a self-contained lesson example (rows defined inline with VALUES).
 * Chinook examples need the large shared dataset and keep their curated QueryDock link instead.
 * @param {{ title: string, sql: string, source: string }} example
 */
export function querydockEmbedLinks(example) {
  if (example?.source !== 'Synthetic VALUES') {
    throw new TypeError('Only self-contained VALUES examples fit an account-free QueryDock embed.');
  }
  const fragment = readableEmbedFragment({ engine: 'sqlite', title: example.title, query: example.sql });
  if (fragment.length > QUERYDOCK_FRAGMENT_MAX_CHARS) throw new RangeError('The example exceeds the 128 KiB embed link limit.');
  return {
    fragment,
    embed: `${QUERYDOCK_ORIGIN}/sql/embed${fragment}`,
    workspace: `${QUERYDOCK_ORIGIN}/sql/${fragment}`,
  };
}
