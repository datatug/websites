/**
 * Result island: an AG Grid (DataTug theme from @datatug/site-kit) and a bar
 * chart that are two views of one result. Sorting or filtering the grid reorders
 * the chart; hovering a bar highlights its row; selecting a bar selects the row;
 * selecting rows highlights their bars. The follow-up observations link to the
 * rows they are computed from.
 *
 * The server renders a complete static table and chart. This script upgrades
 * them: the chart at once, the grid lazily when the island nears the viewport.
 * If the grid cannot load, the static table stays.
 *
 * Data is the REAL demo result (site-kit demo), delivered as JSON by the
 * server-rendered component together with every localized label.
 */
import type { GridApi, ColDef } from 'ag-grid-community';
import { fmt } from '../lib/format';

interface Row { country: string; iso3: string; sales: number; population: number; perMillion: number }
interface Payload {
  locale: string;
  columns: Record<'country' | 'sales' | 'population' | 'perMillion', string>;
  chart: { empty: string; showing: string; selectRow: string };
  rowCount: string;
  top: number;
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
  const TOP = payload.top;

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
    countEl.textContent = fmt(payload.rowCount, { n: shown.length, total: rows.length }, payload.locale);
    chartEl.replaceChildren();
    if (!bars.length) {
      noteEl.textContent = payload.chart.empty;
      return;
    }
    noteEl.textContent = fmt(payload.chart.showing, { n: top.length, total: shown.length }, payload.locale);
    for (const r of bars) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rbar';
      b.dataset.iso3 = r.iso3;
      b.setAttribute('aria-pressed', String(selected.has(r.iso3)));
      // The accessible name IS the visible text (name, then value: WCAG 2.5.3); what pressing does is the description.
      b.title = fmt(payload.chart.selectRow, { name: r.country, value: nf1.format(r.perMillion) });
      b.dataset.linked = String(linked.has(r.iso3));
      const name = document.createElement('span');
      name.className = 'rbar__name';
      name.textContent = r.country;
      const track = document.createElement('span');
      track.className = 'rbar__track';
      const fill = document.createElement('span');
      fill.className = 'rbar__fill';
      fill.style.width = `${(r.perMillion / max) * 100}%`;
      track.append(fill);
      const val = document.createElement('span');
      val.className = 'rbar__val';
      val.textContent = nf1.format(r.perMillion);
      b.append(name, track, val);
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

  // The follow-up observations link to the rows they rest on.
  const obs = [...document.querySelectorAll<HTMLElement>('[data-obs-rows]')];
  const rowsOf = (b: HTMLElement) => (b.dataset.obsRows ?? '').split(',').filter(Boolean);
  obs.forEach((b) => {
    // server-rendered as inert blocks; here they become toggle buttons
    b.setAttribute('role', 'button');
    b.tabIndex = 0;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        b.click();
      }
    });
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
    // Test hook: `?grid=fail` exercises the fallback path (the static table must stay).
    if (new URLSearchParams(location.search).get('grid') === 'fail') throw new Error('grid load refused (test hook)');
    const { mountGrid } = await import('./grid');
    const c = payload.columns;
    const wide = gridEl.clientWidth >= 560;
    const columnDefs: ColDef<Row>[] = [
      { field: 'country', headerName: c.country, flex: 2, minWidth: 170, filter: 'agTextColumnFilter', floatingFilter: wide },
      { field: 'sales', headerName: c.sales, flex: 1, minWidth: 120, type: 'rightAligned', filter: 'agNumberColumnFilter', floatingFilter: wide, valueFormatter: (p) => nf2.format(p.value) },
      { field: 'population', headerName: c.population, flex: 1.1, minWidth: 130, type: 'rightAligned', filter: 'agNumberColumnFilter', valueFormatter: (p) => nf0.format(p.value) },
      { field: 'perMillion', headerName: c.perMillion, flex: 1.3, minWidth: 160, type: 'rightAligned', sort: 'desc', filter: 'agNumberColumnFilter', valueFormatter: (p) => nf2.format(p.value), cellStyle: { fontWeight: '700' } },
    ];
    api = await mountGrid<Row>(gridEl, payload.locale, {
      rowData: rows,
      columnDefs,
      defaultColDef: { sortable: true, resizable: true, wrapHeaderText: true, autoHeaderHeight: true },
      getRowId: (p) => p.data.iso3,
      rowSelection: { mode: 'multiRow', enableClickSelection: true, checkboxes: false, headerCheckbox: false },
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

  const failed = () => {
    wrap.dataset.failed = 'true';
    root.dataset.gridFailed = 'true';
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount().catch(failed);
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(root);
  } else {
    mount().catch(failed);
  }
}
