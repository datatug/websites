/** Investigation trace: each step expands to show its evidence. Collapsed content is visibility:hidden, so it leaves the tab order. */
const root = document.querySelector<HTMLElement>('[data-trace]');
if (root) {
  const steps = [...root.querySelectorAll<HTMLElement>('.step')];
  const all = root.querySelector<HTMLButtonElement>('[data-trace-all]')!;

  const set = (step: HTMLElement, open: boolean) => {
    step.dataset.open = String(open);
    const head = step.querySelector<HTMLButtonElement>('.step__head')!;
    head.setAttribute('aria-expanded', String(open));
    const label = step.querySelector<HTMLElement>('[data-step-label]');
    if (label) label.textContent = (open ? head.dataset.hide : head.dataset.show) ?? '';
  };
  const syncAll = () => {
    const allOpen = steps.every((s) => s.dataset.open === 'true');
    all.textContent = allOpen ? (all.dataset.collapse ?? '') : (all.dataset.expand ?? '');
    all.setAttribute('aria-pressed', String(allOpen));
  };

  steps.forEach((step) => {
    step.querySelector('.step__head')!.addEventListener('click', () => {
      set(step, step.dataset.open !== 'true');
      syncAll();
    });
  });
  all.addEventListener('click', () => {
    const open = !steps.every((s) => s.dataset.open === 'true');
    steps.forEach((s) => set(s, open));
    syncAll();
  });
  syncAll();
}

export {};
