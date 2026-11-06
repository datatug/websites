/**
 * The Solution Graph's "all clean and non conflicting" rule (founder 2026-11-06), measured in the rendered page: no wake (sampled along its path
 * with getPointAtLength), arrowhead or edge label touches a node label (name, parts) or a medallion, the centre's included; no edge label
 * overlaps another edge label or has another wake running through it. Runs in the page (page.evaluate); returns the conflicts as readable
 * strings, an empty list when clean.
 * @returns {string[]}
 */
export function graphConflicts() {
  const box = (el, pad = 0) => { const r = el.getBoundingClientRect(); return { l: r.left - pad, t: r.top - pad, r: r.right + pad, b: r.bottom + pad }; };
  const hit = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  const inside = (p, b) => p.x > b.l && p.x < b.r && p.y > b.t && p.y < b.b;
  const out = [];
  const nodes = [...document.querySelectorAll('.sg-node')];
  const labels = nodes.flatMap((n) => [...n.querySelectorAll('.sg-node__name, .sg-node__parts')].map((el) => ({ what: `${n.dataset.slug} ${el.className.replace('sg-node__', '')}`, box: box(el, 2) })));
  const discs = nodes.map((n) => { const r = n.querySelector('.sg-node__disc').getBoundingClientRect(); return { what: `${n.dataset.slug} medallion`, x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 + 1 }; });
  const inDisc = (p, d) => Math.hypot(p.x - d.x, p.y - d.y) < d.r;
  const boxInDisc = (b, d) => { const x = Math.max(b.l, Math.min(d.x, b.r)); const y = Math.max(b.t, Math.min(d.y, b.b)); return Math.hypot(x - d.x, y - d.y) < d.r; };
  const edges = [...document.querySelectorAll('.sg-edge')].map((g) => {
    const path = g.querySelector('.sg-edge__line');
    const m = path.getScreenCTM();
    const len = path.getTotalLength();
    const points = Array.from({ length: 81 }, (_, i) => { const p = path.getPointAtLength((len * i) / 80); const q = new DOMPoint(p.x, p.y).matrixTransform(m); return { x: q.x, y: q.y }; });
    return { key: g.dataset.edge, points, arrow: box(g.querySelector('.sg-edge__arrow'), 1), text: box(g.querySelector('.solution-graph__edge'), 1) };
  });
  for (const e of edges) {
    for (const l of labels) {
      if (e.points.some((p) => inside(p, l.box))) out.push(`wake ${e.key} crosses ${l.what}`);
      if (hit(e.arrow, l.box)) out.push(`arrowhead ${e.key} touches ${l.what}`);
      if (hit(e.text, l.box)) out.push(`label of ${e.key} touches ${l.what}`);
    }
    for (const d of discs) {
      if (e.points.some((p) => inDisc(p, d))) out.push(`wake ${e.key} crosses ${d.what}`);
      if (boxInDisc(e.arrow, d)) out.push(`arrowhead ${e.key} touches ${d.what}`);
      if (boxInDisc(e.text, d)) out.push(`label of ${e.key} touches ${d.what}`);
    }
    for (const o of edges) {
      if (o === e) continue;
      if (e.key < o.key && hit(e.text, o.text)) out.push(`labels of ${e.key} and ${o.key} overlap`);
      if (o.points.some((p) => inside(p, e.text))) out.push(`wake ${o.key} runs through the label of ${e.key}`);
    }
  }
  return out;
}
