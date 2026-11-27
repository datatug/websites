/**
 * Handwritten notes without a font file.
 *
 * The notes on the pages ("Ask in plain words", the arrows' captions, the steps
 * of the decision ladder) are set in Caveat. Shipping Caveat costs 150 kB for a
 * dozen short phrases, so the phrases are drawn at BUILD time instead: this
 * module reads Caveat (SIL Open Font License 1.1; the font is only a build-time
 * input and is never copied into the site) with fontkit, lays the text out with
 * the font's own kerning and ligatures, and returns the glyph OUTLINES as one SVG
 * path. Because that happens every time a page is rendered, a changed dictionary
 * string always gets its new drawing: there is nothing to keep in step.
 *
 * Outlines of a font are artwork, not font software; the OFL permits using what
 * the font produces freely. The notes keep their text for assistive technology
 * (role="img" with the phrase as its name, see HandText.astro).
 */
import { create, type Font } from 'fontkit';
// the weight the notes were designed in (font-weight 600); the static files avoid variable-font instancing
import latinUrl from '@fontsource/caveat/files/caveat-latin-600-normal.woff?inline';
import cyrillicUrl from '@fontsource/caveat/files/caveat-cyrillic-600-normal.woff?inline';

/** Resolution of the drawing: one em is this many units. */
const UNITS = 1000;

const load = (dataUrl: string): Font => {
  const payload = dataUrl.slice(dataUrl.indexOf(',') + 1);
  const bytes = Uint8Array.from(atob(payload), (ch) => ch.charCodeAt(0));
  return create(bytes as Parameters<typeof create>[0]) as Font;
};

let fonts: { latin: Font; cyrillic: Font } | undefined;
const fontFor = (script: 'latin' | 'cyrillic'): Font => (fonts ??= { latin: load(latinUrl), cyrillic: load(cyrillicUrl) })[script];

/** Runs of text in one script each, so each run uses the file that has its glyphs. */
function runs(text: string): { script: 'latin' | 'cyrillic'; text: string }[] {
  const out: { script: 'latin' | 'cyrillic'; text: string }[] = [];
  for (const ch of text) {
    const script = /[Ѐ-ӿ]/.test(ch) ? 'cyrillic' : 'latin';
    const last = out[out.length - 1];
    if (last && (last.script === script || /\s/.test(ch))) last.text += ch;
    else out.push({ script, text: ch });
  }
  return out;
}

export interface HandDrawing {
  /** The outlines, in units of 1/1000 em, y down. */
  d: string;
  /** Width and height in em: the box a line of text of this font would occupy at this line height. */
  width: number;
  height: number;
}

const cache = new Map<string, HandDrawing>();

/**
 * Draw one line of text. `lineHeight` (a multiple of the font size, as in CSS)
 * fixes the height of the box and places the baseline exactly where a line of
 * text with that line-height would put it, so the drawing replaces the text
 * without moving anything around it.
 */
export function handDrawing(text: string, lineHeight = 1.02): HandDrawing {
  const key = `${lineHeight}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const first = fontFor('latin');
  const upm = first.unitsPerEm;
  const ascent = first.ascent / upm;
  const descent = -first.descent / upm;
  // CSS centres the font's ascent+descent in the line box: half-leading above and below
  const baseline = (lineHeight - (ascent + descent)) / 2 + ascent;
  const k = UNITS / upm;
  const num = (n: number) => String(Math.round(n * 10) / 10);
  let x = 0;
  const parts: string[] = [];
  for (const run of runs(text)) {
    const font = fontFor(run.script);
    const layout = font.layout(run.text);
    layout.glyphs.forEach((g, i) => {
      const pos = layout.positions[i];
      const ox = (x + pos.xOffset) * k;
      const oy = baseline * UNITS + pos.yOffset * k;
      for (const c of g.path.commands) {
        const a = c.args as number[];
        const pt = (i0: number) => `${num(ox + a[i0] * k)} ${num(oy - a[i0 + 1] * k)}`;
        if (c.command === 'moveTo') parts.push(`M${pt(0)}`);
        else if (c.command === 'lineTo') parts.push(`L${pt(0)}`);
        else if (c.command === 'quadraticCurveTo') parts.push(`Q${pt(0)} ${pt(2)}`);
        else if (c.command === 'bezierCurveTo') parts.push(`C${pt(0)} ${pt(2)} ${pt(4)}`);
        else if (c.command === 'closePath') parts.push('Z');
      }
      x += pos.xAdvance;
    });
  }
  const drawing = { d: parts.join(''), width: x / upm, height: lineHeight };
  cache.set(key, drawing);
  return drawing;
}
