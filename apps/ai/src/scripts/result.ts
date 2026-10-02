/**
 * Result island: an AG Grid (DataTug theme from @datatug/site-kit) and a bar
 * chart that are two views of one result. Sorting or filtering the grid reorders
 * the chart; hovering a bar highlights its row; clicking a bar selects the row;
 * selecting rows highlights their bars. The "What can you say about this data?"
 * observations link to the same rows. AG Grid loads lazily when the island nears
 * the viewport, so the first paint stays light.
 *
 * Data is a SNAPSHOT OF THE REAL DEMO RESULT (src/mock/results.ts), delivered as
 * JSON by the server-rendered component together with every localized label.
 */
import type { GridApi, ColDef } from 'ag-grid-community';
import { fmt } from '../lib/format';

interface Row { country: string; iso3: string; sales: number; population: number; perMillion: number }
interface Payload {
  locale: string;
  columns: Record<'country' | 'iso3' | 'sales' | 'population' | 'perMillion', string>;
  chart: { empty: string; showing: string; selectRow: string };
  rowCount: string;
  agText: Record<string, string>;
  rows: Omit<Row, 'perMillion'>[];
}

const root = document.querySelector<HTMLElement>('[data-result]');
if (root) {
  const payload = JSON.parse(root.querySelector('[data-result-data]')!.textContent ?? '{}') as Payload;
  const rows: Row[] = payload.rows.map((r) => ({ ...r, perMillion: (r.sales / r.population) * 1_000_000 }));
  const wrap = root.querySelector<HTMLElement>('.result__grid-wrap')!;
  const gridEl = root.querySelector<HTMLElement>('[data-result-grid]')!;
  const chartEl = root.querySelector<HTMLElement>('[data-result-chart]')!;
  const noteEl = root.querySelector<HTMLElement>('[data-result-chart-note]')!;
  const countEl = root.querySelector<HTMLElement>('[data-result-count]')!;
  const nf2 = new Intl.NumberFormat(payload.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nf1 = new Intl.NumberFormat(payload.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const nf0 = new Intl.NumberFormat(payload.locale, { maximumFractionDigits: 0 });
  const TOP = 10;

  let api: GridApi<Row> | undefined;
  /** Rows currently highlighted by hover or by an observation (not the same as selected). */
  let linked = new Set<string>();

  const shownRows = (): Row[] => {
    if (!api) return [...rows].sort((a, b) => b.perMillion - a.perMillion);
    const out: Row[] = [];
    api.forEachNodeAfterFilterAndSort((n) => n.data && out.push(n.data));
    return out;
  };

  const renderChart = () => {
    const shown = shownRows();
    const top = shown.slice(0, TOP);
    const selected = new Set(api?.getSelectedNodes().map((n) => n.data!.iso3) ?? []);
    // Selected rows that fall outside the top N still get a bar, so grounded rows are never invisible.
    const extra = shown.slice(TOP).filter((r) => selected.has(r.iso3));
    const bars = [...top, ...extra];
    const max = Math.max(...bars.map((r) => r.perMillion), 0.0001);
    countEl.textContent = fmt(payload.rowCount, { n: shown.length, total: rows.length });
    if (!bars.length) {
      chartEl.innerHTML = '';
      noteEl.textContent = payload.chart.empty;
      return;
    }
    noteEl.textContent = fmt(payload.chart.showing, { n: top.length, total: shown.length });
    chartEl.innerHTML = '';
    for (const r of bars) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rbar';
      b.dataset.iso3 = r.iso3;
      b.setAttribute('aria-pressed', String(selected.has(r.iso3)));
      b.setAttribute('aria-label', `${fmt(payload.chart.selectRow, { name: r.country })}: ${nf2.format(r.perMillion)}`);
      b.dataset.linked = String(linked.has(r.iso3));
      b.innerHTML = `<span class="rbar__name"></span><span class="rbar__track"><span class="rbar__fill"></span></span><span class="rbar__val"></span>`;
      b.querySelector('.rbar__name')!.textContent = r.country;
      b.querySelector('.rbar__val')!.textContent = nf1.format(r.perMillion);
      const fill = b.querySelector<HTMLElement>('.rbar__fill')!;
      requestAnimationFrame(() => requestAnimationFrame(() => (fill.style.width = `${(r.perMillion / max) * 100}%`)));
      b.addEventListener('mouseenter', () => setLinked([r.iso3]));
      b.addEventListener('focus', () => setLinked([r.iso3]));
      b.addEventListener('mouseleave', () => setLinked([]));
      b.addEventListener('blur', () => setLinked([]));
      b.addEventListener('click', () => {
        const node = api?.getRowNode(r.iso3);
        if (!node || !api) return;
        const on = !node.isSelected();
        node.setSelected(on, false);
        if (on) api.ensureNodeVisible(node, 'middle');
      });
      li.append(b);
      chartEl.append(li);
    }
  };

  function setLinked(ids: string[]) {
    const next = new Set(ids);
    if (next.size === linked.size && [...next].every((i) => linked.has(i))) return;
    const touched = new Set([...linked, ...next]);
    linked = next;
    if (api) {
      const nodes = [...touched].map((id) => api!.getRowNode(id)).filter((n): n is NonNullable<typeof n> => !!n);
      api.redrawRows({ rowNodes: nodes });
    }
    chartEl.querySelectorAll<HTMLElement>('.rbar').forEach((b) => (b.dataset.linked = String(linked.has(b.dataset.iso3 ?? ''))));
  }

  // The "What can you say about this data?" observations link to the rows they rest on.
  const obs = [...document.querySelectorAll<HTMLButtonElement>('[data-obs-rows]')];
  const rowsOf = (b: HTMLElement) => (b.dataset.obsRows ?? '').split(',').filter(Boolean);
  obs.forEach((b) => {
    b.addEventListener('mouseenter', () => setLinked(rowsOf(b)));
    b.addEventListener('focus', () => setLinked(rowsOf(b)));
    b.addEventListener('mouseleave', () => setLinked([]));
    b.addEventListener('blur', () => setLinked([]));
    b.addEventListener('click', () => {
      const ids = rowsOf(b);
      const on = b.getAttribute('aria-pressed') !== 'true';
      obs.forEach((o) => o.setAttribute('aria-pressed', String(o === b && on)));
      if (!api) return;
      api.setFilterModel(null);
      api.deselectAll();
      if (on) {
        const nodes = ids.map((id) => api!.getRowNode(id)).filter((n): n is NonNullable<typeof n> => !!n);
        api.setNodesSelected({ nodes, newValue: true });
        if (nodes[0]) api.ensureNodeVisible(nodes[0], 'middle');
      }
    });
  });

  renderChart();

  const mount = async () => {
    const [{ ModuleRegistry, AllCommunityModule, createGrid }, { createDatatugGridTheme }] = await Promise.all([
      import('ag-grid-community'),
      import('@datatug/site-kit/grid-theme'),
    ]);
    ModuleRegistry.registerModules([AllCommunityModule]);
    const c = payload.columns;
    const wide = gridEl.clientWidth >= 560;
    const columnDefs: ColDef<Row>[] = [
      { field: 'country', headerName: c.country, flex: 2, minWidth: 190, filter: 'agTextColumnFilter', floatingFilter: wide },
      { field: 'sales', headerName: c.sales, flex: 1, minWidth: 120, type: 'rightAligned', filter: 'agNumberColumnFilter', floatingFilter: wide, valueFormatter: (p) => nf2.format(p.value) },
      { field: 'population', headerName: c.population, flex: 1.1, minWidth: 130, type: 'rightAligned', filter: 'agNumberColumnFilter', valueFormatter: (p) => nf0.format(p.value) },
      { field: 'perMillion', headerName: c.perMillion, flex: 1.3, minWidth: 160, type: 'rightAligned', sort: 'desc', filter: 'agNumberColumnFilter', valueFormatter: (p) => nf2.format(p.value), cellStyle: { fontWeight: '600' } },
    ];
    api = createGrid<Row>(gridEl, {
      theme: createDatatugGridTheme(),
      rowData: rows,
      columnDefs,
      defaultColDef: { sortable: true, resizable: true, wrapHeaderText: true, autoHeaderHeight: true },
      getRowId: (p) => p.data.iso3,
      rowSelection: { mode: 'multiRow', enableClickSelection: true, checkboxes: false, headerCheckbox: false },
      localeText: payload.agText,
      rowClassRules: { 'dt-row-linked': (p) => !!p.data && linked.has(p.data.iso3) },
      onSortChanged: renderChart,
      onFilterChanged: renderChart,
      onSelectionChanged: renderChart,
      onCellMouseOver: (e) => setLinked(e.data ? [e.data.iso3] : []),
      onGridReady: () => {
        wrap.dataset.ready = 'true';
        renderChart();
      },
    });
    gridEl.addEventListener('mouseleave', () => setLinked([]));
    // Test hook: lets e2e wait for a real AG Grid instead of sleeping.
    root.dataset.gridReady = 'true';
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount().catch(() => (wrap.dataset.failed = 'true'));
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(root);
  } else {
    mount().catch(() => (wrap.dataset.failed = 'true'));
  }
}
