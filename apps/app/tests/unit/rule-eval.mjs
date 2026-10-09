/**
 * A small evaluator for the expression forms scripts/zone-rules.mjs uses, so that the tests can ask what a rule DOES to an address, not only what its
 * request looks like. It knows exactly these forms, and throws on anything else, so that a new kind of expression cannot slip past the tests unevaluated:
 *
 *   boolean   term and term ...            (only `and`; a term is a parenthesised boolean or a comparison)
 *   term      FIELD eq "s"  |  FIELD ne "s"  |  FIELD in {"s" "s" ...}
 *   FIELD     http.host | http.request.uri.path | http.request.uri.query
 *   value     "s" | FIELD | concat(value, value, ...)          (the dynamic target of a redirect)
 *
 * It is not Cloudflare's engine: it is the subset the declarations use, written from the documentation of the operators (eq, ne, in, concat are exact, and
 * case-sensitive); that the expressions parse in the real engine is the fake's strictness and the probe's first live use.
 */

export class UnknownForm extends Error {}

const FIELDS = new Set(['http.host', 'http.request.uri.path', 'http.request.uri.query']);

function tokenize(text) {
  const tokens = [];
  const re = /\s*(?:("(?:[^"\\]|\\.)*")|([(){},])|([A-Za-z_][A-Za-z0-9_.]*))/y;
  let i = 0;
  while (i < text.length) {
    re.lastIndex = i;
    const m = re.exec(text);
    if (!m) {
      if (/^\s*$/.test(text.slice(i))) break;
      throw new UnknownForm(`cannot read ${JSON.stringify(text.slice(i, i + 20))} in ${text}`);
    }
    if (m[1] !== undefined) tokens.push({ t: 'str', v: JSON.parse(m[1]) });
    else if (m[2] !== undefined) tokens.push({ t: m[2] });
    else tokens.push({ t: 'id', v: m[3] });
    i = re.lastIndex;
  }
  return tokens;
}

class Parser {
  constructor(text) {
    this.text = text;
    this.tokens = tokenize(text);
    this.i = 0;
  }
  peek() {
    return this.tokens[this.i];
  }
  next() {
    return this.tokens[this.i++];
  }
  fail(why) {
    throw new UnknownForm(`${why} in ${this.text}`);
  }
  expect(t) {
    const tok = this.next();
    if (!tok || tok.t !== t) this.fail(`expected ${t}`);
    return tok;
  }
  field() {
    const tok = this.next();
    if (!tok || tok.t !== 'id' || !FIELDS.has(tok.v)) this.fail(`unknown field ${tok?.v ?? tok?.t}`);
    return tok.v;
  }
  /** boolean := term ('and' term)* */
  boolean() {
    const terms = [this.term()];
    while (this.peek()?.t === 'id' && this.peek().v === 'and') {
      this.next();
      terms.push(this.term());
    }
    const nxt = this.peek();
    if (nxt && nxt.t === 'id') this.fail(`unknown operator ${nxt.v}`);
    return (req) => terms.every((f) => f(req));
  }
  term() {
    if (this.peek()?.t === '(') {
      this.next();
      const inner = this.boolean();
      this.expect(')');
      return inner;
    }
    const field = this.field();
    const op = this.next();
    if (!op || op.t !== 'id') this.fail('expected an operator');
    if (op.v === 'eq' || op.v === 'ne') {
      const v = this.expect('str').v;
      return (req) => (op.v === 'eq' ? req[field] === v : req[field] !== v);
    }
    if (op.v === 'in') {
      this.expect('{');
      const set = [];
      while (this.peek()?.t === 'str') set.push(this.next().v);
      this.expect('}');
      if (!set.length) this.fail('an empty set');
      return (req) => set.includes(req[field]);
    }
    return this.fail(`unknown operator ${op.v}`);
  }
  /** value := "s" | FIELD | concat(value, ...) */
  value() {
    const tok = this.peek();
    if (tok?.t === 'str') {
      this.next();
      return () => tok.v;
    }
    if (tok?.t === 'id' && tok.v === 'concat') {
      this.next();
      this.expect('(');
      const parts = [this.value()];
      while (this.peek()?.t === ',') {
        this.next();
        parts.push(this.value());
      }
      this.expect(')');
      return (req) => parts.map((p) => p(req)).join('');
    }
    if (tok?.t === 'id' && FIELDS.has(tok.v)) {
      this.next();
      return (req) => req[tok.v];
    }
    return this.fail(`unknown value form ${tok?.v ?? tok?.t}`);
  }
  done() {
    if (this.i !== this.tokens.length) this.fail(`unexpected ${JSON.stringify(this.peek())}`);
  }
}

/** A request is `{ host, path, query }` (query without the `?`); the fields are Cloudflare's names. */
export const toFields = ({ host, path, query = '' }) => ({ 'http.host': host, 'http.request.uri.path': path, 'http.request.uri.query': query });

export function matches(expression, request) {
  const p = new Parser(expression);
  const f = p.boolean();
  p.done();
  return f(toFields(request));
}

export function evaluateValue(expression, request) {
  const p = new Parser(expression);
  const f = p.value();
  p.done();
  return f(toFields(request));
}

/** `https://host/path?query` or `/path?query` with a host: to a request. */
export function parseAddress(address, host = 'datatug.app') {
  const url = new URL(address, `https://${host}`);
  return { host: url.host, path: url.pathname, query: url.search.replace(/^\?/, '') };
}

/**
 * What happens to a request under these declared rules, as Cloudflare orders them: the redirect phase first (the first rule that matches ends it), then
 * the rewrite phase (a rule that matches changes the path, the query string stays). `{ kind: 'none' }`, `{ kind: 'redirect', location, status, rule }`
 * or `{ kind: 'rewrite', path, rule }`.
 */
export function resolve(rules, request) {
  const redirects = rules.filter((r) => r.kind === 'redirect');
  for (const r of redirects) {
    if (!matches(r.expression, request)) continue;
    const from = r.action_parameters.from_value;
    const base = from.target_url.value ?? evaluateValue(from.target_url.expression, request);
    const location = from.preserve_query_string && request.query ? `${base}?${request.query}` : base;
    return { kind: 'redirect', location, status: from.status_code, rule: r };
  }
  for (const r of rules.filter((x) => x.kind === 'rewrite')) {
    if (matches(r.expression, request)) return { kind: 'rewrite', path: r.action_parameters.uri.path.value, rule: r };
  }
  return { kind: 'none' };
}
