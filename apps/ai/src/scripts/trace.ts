/**
 * Investigation trace. The steps are native <details> (they work without this
 * script); this adds "expand all" and, in preview mode, tells the visitor which
 * question the prototype below answers when they asked something else.
 */
const root = document.querySelector<HTMLElement>('[data-trace]');
if (root) {
  const steps = [...root.querySelectorAll<HTMLDetailsElement>('details.step')];
  const all = root.querySelector<HTMLButtonElement>('[data-trace-all]');
  const allOpen = () => steps.every((s) => s.open);
  const sync = () => {
    if (!all) return;
    all.textContent = (allOpen() ? all.dataset.collapse : all.dataset.expand) ?? '';
    all.setAttribute('aria-pressed', String(allOpen()));
  };
  steps.forEach((s) => s.addEventListener('toggle', sync));
  all?.addEventListener('click', () => {
    const open = !allOpen();
    steps.forEach((s) => (s.open = open));
    sync();
  });
  sync();
}

const asked = document.querySelector<HTMLElement>('[data-trace-asked]');
if (asked) {
  window.addEventListener('dt-ask', (e) => {
    const { scenario, question } = (e as CustomEvent<{ scenario: string; question: string }>).detail;
    const isDefault = scenario === 'countries-music-per-capita';
    asked.hidden = isDefault;
    if (!isDefault) asked.textContent = (asked.dataset.template ?? '').replace('{q}', question);
  });
}

export {};
