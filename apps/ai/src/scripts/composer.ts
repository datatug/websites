/**
 * Hero query composer. Progressive enhancement over a plain GET form: chips fill
 * the question, the CTA href is rebuilt on every change with the shared
 * buildDemoUrl, and Enter navigates (Shift+Enter inserts a newline). Editing the
 * text away from a scenario switches the scenario id to "custom".
 */
import { buildDemoUrl } from '../lib/handoff';

const root = document.querySelector<HTMLFormElement>('[data-composer]');
if (root) {
  const appUrl = root.dataset.appUrl ?? '';
  const customId = root.dataset.customId ?? 'custom';
  const input = root.querySelector<HTMLTextAreaElement>('[data-composer-input]')!;
  const hidden = root.querySelector<HTMLInputElement>('[data-composer-scenario]')!;
  const cta = root.querySelector<HTMLAnchorElement>('[data-composer-cta]')!;
  const shows = root.querySelector<HTMLElement>('[data-composer-shows]')!;
  const showsWrap = shows.parentElement!;
  const chips = [...root.querySelectorAll<HTMLButtonElement>('.chip')];
  const preview = document.querySelector<HTMLElement>('[data-preview]');
  const panels = preview ? [...preview.querySelectorAll<HTMLElement>('[data-panel]')] : [];

  let scenario = hidden.value;

  const sync = () => {
    hidden.value = scenario;
    cta.href = buildDemoUrl(appUrl, scenario, input.value);
    cta.dataset.scenario = scenario;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.scenario === scenario)));
    const active = chips.find((c) => c.dataset.scenario === scenario);
    shows.textContent = active?.dataset.shows ?? '';
    showsWrap.dataset.empty = active ? 'false' : 'true';
    if (active && preview) {
      preview.dataset.active = scenario;
      panels.forEach((p) => (p.hidden = p.dataset.panel !== scenario));
    }
  };

  const grow = () => {
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  };

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      scenario = chip.dataset.scenario ?? customId;
      input.value = chip.dataset.q ?? '';
      grow();
      sync();
    }),
  );

  input.addEventListener('input', () => {
    const match = chips.find((c) => c.dataset.q === input.value.trim());
    scenario = match?.dataset.scenario ?? customId;
    grow();
    sync();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (input.value.trim()) window.location.assign(cta.href);
    }
  });

  root.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) window.location.assign(cta.href);
  });

  grow();
  sync();
}

export {};
