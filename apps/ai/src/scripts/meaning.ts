/**
 * MeaningGraph inspector: choose a country value, select a node, read its
 * evidence. All panels and evidence are server-rendered (so the text is
 * localized and crawlable); this script only toggles visibility and draws the
 * connectors, which it measures from the real node positions.
 */
const root = document.querySelector<HTMLElement>('[data-meaning]');
if (root) {
  const select = root.querySelector<HTMLSelectElement>('[data-meaning-select]')!;
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  const NS = 'http://www.w3.org/2000/svg';

  const draw = (panel: HTMLElement) => {
    const graph = panel.querySelector<HTMLElement>('[data-graph]')!;
    const svg = graph.querySelector<SVGSVGElement>('.mg__edges')!;
    svg.replaceChildren();
    if (getComputedStyle(svg).display === 'none') return;
    const edges = JSON.parse(graph.dataset.edges ?? '[]') as [string, string, string][];
    const gr = graph.getBoundingClientRect();
    const sel = panel.querySelector<HTMLElement>('.mg__node[aria-pressed="true"]')?.dataset.node;
    for (const [from, to, label] of edges) {
      const a = graph.querySelector<HTMLElement>(`[data-node="${from}"]`)!.getBoundingClientRect();
      const b = graph.querySelector<HTMLElement>(`[data-node="${to}"]`)!.getBoundingClientRect();
      const x1 = a.right - gr.left, y1 = a.top + a.height / 2 - gr.top;
      const x2 = b.left - gr.left, y2 = b.top + b.height / 2 - gr.top;
      const mx = (x1 + x2) / 2;
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
      path.setAttribute('class', 'mg__edge');
      path.dataset.active = String(from === sel || to === sel);
      svg.append(path);
      const text = document.createElementNS(NS, 'text');
      text.setAttribute('x', String(mx));
      text.setAttribute('y', String((y1 + y2) / 2 - 7));
      text.setAttribute('class', 'mg__edge-label');
      text.textContent = label;
      svg.append(text);
    }
  };

  const current = () => panels.find((p) => !p.hidden)!;

  const selectNode = (panel: HTMLElement, id: string) => {
    panel.querySelectorAll<HTMLElement>('.mg__node').forEach((n) => n.setAttribute('aria-pressed', String(n.dataset.node === id)));
    panel.querySelectorAll<HTMLElement>('.mg__ev').forEach((e) => (e.hidden = e.dataset.ev !== id));
    draw(panel);
  };

  // The nodes are server-rendered as plain blocks (inert without JavaScript); here they become buttons.
  panels.forEach((panel) =>
    panel.querySelectorAll<HTMLElement>('.mg__node').forEach((n) => {
      n.setAttribute('role', 'button');
      n.tabIndex = 0;
      n.setAttribute('aria-pressed', String(n.dataset.default === 'true'));
      n.addEventListener('click', () => selectNode(panel, n.dataset.node!));
      n.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNode(panel, n.dataset.node!);
        }
      });
    }),
  );

  select.addEventListener('change', () => {
    const keep = current().querySelector<HTMLElement>('.mg__node[aria-pressed="true"]')?.dataset.node ?? 'alias';
    panels.forEach((p) => (p.hidden = p.dataset.panel !== select.value));
    selectNode(current(), keep);
  });

  const redraw = () => draw(current());
  new ResizeObserver(redraw).observe(root);
  document.fonts?.ready.then(redraw);
  redraw();
}

export {};
