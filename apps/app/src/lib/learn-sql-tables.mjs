const tables = new Map(['Album', 'Artist', 'Customer', 'Employee', 'Genre', 'Invoice', 'InvoiceLine', 'MediaType', 'Playlist', 'PlaylistTrack', 'Track'].map(name => [name.toLowerCase(), name]));
const identifier = /^[\p{L}_][\p{L}\p{N}_$]*$/u;

/** Tokenize SQL without treating string/comment contents as identifiers. */
function tokensFor(query) {
  const pattern = /--[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$)|'(?:''|[^'])*(?:'|$)|"(?:""|[^"])*(?:"|$)|`(?:``|[^`])*(?:`|$)|\[(?:\]\]|[^\]])*(?:\]|$)|[\p{L}_][\p{L}\p{N}_$]*|[^\s]/gu;
  return [...query.matchAll(pattern)].filter(match => !match[0].startsWith('--') && !match[0].startsWith('/*') && !match[0].startsWith("'")).map(match => {
    const raw = match[0];
    const quoted = ['"', '`', '['].includes(raw[0]);
    const close = raw[0] === '[' ? ']' : raw[0];
    const name = quoted && raw.endsWith(close) ? raw.slice(1, -1).replaceAll(close + close, close) : raw;
    return { raw, name, start: match.index, end: match.index + raw.length, word: quoted || identifier.test(raw), keyword: quoted ? '' : raw.toUpperCase() };
  });
}

/** Find only table positions in FROM/JOIN, accounting for scoped CTE names. */
export function findSqlTableReferences(query) {
  const tokens = tokensFor(query);
  const closing = new Map();
  const parents = new Map();
  const stack = [];
  tokens.forEach((token, i) => {
    parents.set(i, stack.at(-1));
    if (token.raw === '(') stack.push(i);
    if (token.raw === ')') closing.set(stack.pop(), i);
  });
  const scopes = [];
  tokens.forEach((token, i) => {
    if (token.keyword !== 'WITH') return;
    const names = new Set();
    let next = i + 1;
    if (tokens[next]?.keyword === 'RECURSIVE') next++;
    while (tokens[next]?.word) {
      const name = tokens[next++].name.toLowerCase();
      if (tokens[next]?.raw === '(') next = (closing.get(next) ?? tokens.length) + 1;
      if (tokens[next++]?.keyword !== 'AS') break;
      if (tokens[next]?.keyword === 'NOT') next++;
      if (tokens[next]?.keyword === 'MATERIALIZED') next++;
      if (tokens[next]?.raw !== '(' || !closing.has(next)) break;
      names.add(name);
      next = closing.get(next) + 1;
      if (tokens[next]?.raw !== ',') break;
      next++;
    }
    const end = closing.get(parents.get(i)) ?? tokens.findIndex((item, j) => j > i && item.raw === ';');
    scopes.push({ start: i, end: end < 0 ? tokens.length : end, names });
  });
  const references = [];
  const from = [false];
  let expectTable = false;
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.raw === '(') { from.push(false); expectTable = false; continue; }
    if (token.raw === ')') { from.pop(); expectTable = false; continue; }
    if (['FROM', 'JOIN'].includes(token.keyword)) { from[from.length - 1] = true; expectTable = true; continue; }
    if (['WHERE', 'GROUP', 'HAVING', 'ORDER', 'LIMIT', 'UNION', 'EXCEPT', 'INTERSECT', 'WINDOW', ';'].includes(token.keyword)) { from[from.length - 1] = false; expectTable = false; continue; }
    if (token.raw === ',' && from.at(-1)) { expectTable = true; continue; }
    if (!expectTable) continue;
    expectTable = false;
    if (!token.word) continue;
    let tableToken = token;
    let schema;
    if (tokens[i + 1]?.raw === '.' && tokens[i + 2]?.word) {
      schema = token.name.toLowerCase();
      tableToken = tokens[i + 2];
      i += 2;
    }
    if (tokens[i + 1]?.raw === '(' || (schema && schema !== 'main')) continue;
    const table = tables.get(tableToken.name.toLowerCase());
    const shadowed = !schema && scopes.some(scope => i >= scope.start && i < scope.end && scope.names.has(tableToken.name.toLowerCase()));
    if (table && !shadowed) references.push({ start: tableToken.start, end: tableToken.end, table });
  }
  return references;
}

export function createTableProfileHref(table) {
  if (![...tables.values()].includes(table)) throw new TypeError('Unknown Chinook table.');
  const params = new URLSearchParams({ schema: 'main', table });
  return `https://datatug.app/project/github.com/datatug/datatug-demo-project/demo-project-1/-/search-schema/chinook?${params}`;
}

/** Split highlighted tokens at exact lexical boundaries, preserving all SQL text. */
export function createSqlTableLinkTransformer(query) {
  const references = findSqlTableReferences(query);
  return {
    name: 'datatug-chinook-table-links',
    tokens(lines) {
      return lines.map(line => line.flatMap(token => {
        const start = token.offset;
        const end = start + token.content.length;
        const boundaries = [...new Set([start, end, ...references.flatMap(ref => [ref.start, ref.end]).filter(offset => offset > start && offset < end)])].sort((a, b) => a - b);
        return boundaries.slice(0, -1).map((offset, i) => ({ ...token, offset, content: token.content.slice(offset - start, boundaries[i + 1] - start) }));
      }));
    },
    span(node, _line, _col, _lineElement, token) {
      const reference = references.find(ref => ref.start === token.offset && ref.end === token.offset + token.content.length);
      if (!reference) return;
      node.tagName = 'a';
      Object.assign(node.properties, { href: createTableProfileHref(reference.table), target: '_blank', rel: 'noopener', class: 'sql-table-link', 'aria-label': `${reference.table} table in DataTug (opens in a new tab)` });
    },
  };
}
