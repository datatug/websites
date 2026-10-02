/**
 * Message formatting for dictionary strings: `{name}` placeholders and plurals.
 *
 * A count next to a noun must agree with it, in every language, for whatever
 * numbers the recorded demo run produces. Dictionary strings therefore carry
 * their own plural forms, in the ICU message style, and the form is chosen at
 * render time with Intl.PluralRules for the page's locale:
 *
 *   '{n, plural, one {{n} country} other {{n} countries}}'                         (en: one/other)
 *   '{n, plural, one {{n} страна} few {{n} страны} many {{n} стран} other {{n} страны}}'   (ru: one/few/many/other)
 *
 * An exact value (`=1 {...}`) takes precedence over the category forms. The selector
 * variable must be a number. The text inside a form is ordinary
 * message text (it may use `{name}` placeholders, including the selector).
 * Unknown placeholders are left visible so a gap shows up in review. A plural
 * that lacks the form the number needs fails loudly rather than printing a
 * wrong word: `pluralCategories` tells a test (or a new locale) which forms a
 * locale requires.
 */

export type Vars = Record<string, string | number>;

type Part = { text: string } | { name: string } | { name: string; plural: Record<string, string> };

/** The plural categories a locale distinguishes (en: one, other; ru: one, few, many, other). */
export function pluralCategories(locale: string): string[] {
  return new Intl.PluralRules(locale).resolvedOptions().pluralCategories as string[];
}

/** Index of the brace that closes the one opened at `open`, or -1. */
function closeOf(s: string, open: number): number {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}' && --depth === 0) return i;
  }
  return -1;
}

const PLURAL_HEAD = /^\s*(\w+)\s*,\s*plural\s*,/;

function parse(template: string): Part[] {
  const parts: Part[] = [];
  let text = '';
  for (let i = 0; i < template.length; i++) {
    const ch = template[i];
    if (ch !== '{') {
      text += ch;
      continue;
    }
    const end = closeOf(template, i);
    if (end < 0) {
      text += template.slice(i);
      break;
    }
    const inner = template.slice(i + 1, end);
    if (text) parts.push({ text }), (text = '');
    const head = inner.match(PLURAL_HEAD);
    if (head) {
      const forms: Record<string, string> = {};
      let rest = inner.slice(head[0].length);
      for (;;) {
        const m = rest.match(/^\s*(=\d+|\w+)\s*\{/);
        if (!m) break;
        const open = m[0].length - 1;
        const close = closeOf(rest, open);
        if (close < 0) throw new Error(`unbalanced plural form in: ${template}`);
        forms[m[1]] = rest.slice(open + 1, close);
        rest = rest.slice(close + 1);
      }
      if (!('other' in forms) || rest.trim()) throw new Error(`plural needs an "other" form and nothing after the forms: ${template}`);
      parts.push({ name: head[1], plural: forms });
    } else if (/^\w+$/.test(inner)) {
      parts.push({ name: inner });
    } else {
      text += template.slice(i, end + 1);
    }
    i = end;
  }
  if (text) parts.push({ text });
  return parts;
}

/** Names of every variable a template uses, including plural selectors and variables inside plural forms. */
export function placeholdersOf(template: string): string[] {
  const out: string[] = [];
  for (const p of parse(template)) {
    if ('text' in p) continue;
    out.push(p.name);
    if ('plural' in p) for (const f of Object.values(p.plural)) out.push(...placeholdersOf(f));
  }
  return [...new Set(out)].sort();
}

/** The plural forms a template declares, outermost first (empty when it has none). */
export function pluralFormsOf(template: string): string[][] {
  const out: string[][] = [];
  for (const p of parse(template)) {
    if (!('plural' in p)) continue;
    out.push(Object.keys(p.plural));
    for (const f of Object.values(p.plural)) out.push(...pluralFormsOf(f));
  }
  return out;
}

/**
 * Replace `{name}` placeholders and choose plural forms. `locale` is required
 * for any template that contains a plural.
 */
export function fmt(template: string, vars: Vars, locale?: string): string {
  return parse(template)
    .map((p) => {
      if ('text' in p) return p.text;
      const v = vars[p.name];
      if (!('plural' in p)) return v === undefined ? `{${p.name}}` : String(v);
      if (typeof v !== 'number' || !Number.isFinite(v)) throw new Error(`plural selector "${p.name}" must be a number, got ${JSON.stringify(v)} in: ${template}`);
      if (!locale) throw new Error(`a locale is needed to choose a plural form in: ${template}`);
      const cat = new Intl.PluralRules(locale).select(v);
      const form = p.plural[`=${v}`] ?? p.plural[cat];
      if (form === undefined) throw new Error(`no "${cat}" form for ${v} in ${locale}: ${template}`);
      return fmt(form, vars, locale);
    })
    .join('');
}
