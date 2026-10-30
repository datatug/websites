for (const frame of document.querySelectorAll<HTMLElement>('.sql-code')) {
  const button = frame.querySelector<HTMLButtonElement>('button');
  if (!button) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const status = frame.querySelector<HTMLElement>('.copy-status')!;
    try {
      await navigator.clipboard.writeText(frame.querySelector('code')?.textContent ?? '');
      status.textContent = 'SQL copied.';
    } catch { status.textContent = 'Copy unavailable. Select the SQL text to copy it.'; }
  });
}
for (const widget of document.querySelectorAll<HTMLElement>('[data-comparison]')) {
  widget.querySelector<HTMLElement>('.comparison-controls')!.hidden = false;
  const select = widget.querySelector<HTMLSelectElement>('[data-approach]')!;
  const status = widget.querySelector<HTMLElement>('.comparison-status')!;
  const panels = widget.querySelectorAll<HTMLElement>('[data-panel]');
  const update = () => {
    for (const panel of panels) panel.hidden = panel.dataset.panel !== select.value;
    status.textContent = `Showing ${select.selectedOptions[0].textContent}. Results are precomputed from the downloadable Chinook database; this does not execute SQL in your browser.`;
  };
  select.addEventListener('change', update); update();
  widget.querySelector<HTMLSelectElement>('[data-highlight]')?.addEventListener('change', event => {
    const id = (event.target as HTMLSelectElement).value;
    for (const row of widget.querySelectorAll<HTMLElement>('tr[data-customer]')) row.classList.toggle('matched-row', !!id && row.dataset.customer === id);
  });
}
for (const figure of document.querySelectorAll<HTMLElement>('[data-learn-chart]')) {
  const controls = figure.querySelector<HTMLElement>('.chart-controls')!;
  controls.hidden = false;
  for (const checkbox of controls.querySelectorAll<HTMLInputElement>('input')) {
    checkbox.addEventListener('change', () => {
      const line = figure.querySelector<SVGElement>(`[data-series="${checkbox.value}"]`)!;
      line.style.display = checkbox.checked ? '' : 'none';
      figure.querySelector<HTMLElement>('.chart-status')!.textContent = `${checkbox.value} ${checkbox.checked ? 'shown' : 'hidden'}. Exact values remain in the result table.`;
    });
  }
}
