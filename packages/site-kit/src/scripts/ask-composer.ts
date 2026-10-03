/**
 * "Ask DataTug" composer runtime: progressive enhancement over the server
 * markup. The scenario tabs (a native radio group) fill the question and switch
 * the answer preview; editing the text away from a curated question switches the
 * scenario to "custom" and deselects every tab, without moving focus; Enter
 * submits (Shift+Enter inserts a newline); an empty question is refused with a
 * message rather than sent.
 *
 *   live mode     navigate to the DataTug.app demo (URL from ../ask, the same
 *                 function the server and the tests use); with PUBLIC_DEMO_PROJECT_LIVE,
 *                 to the demo project's start-chat page with the question after `#`
 *                 (`projectAskTarget`, no scenario)
 *   preview mode  go to the on-page prototype and announce what was asked
 *                 (a `dt-ask` event on window: { scenario, question })
 */
import { askTarget, projectAskTarget, scenarioOf } from '../ask';

// PUBLIC_DEMO_PROJECT_LIVE as a COMPILE-TIME constant ("true" or "1", the rule of `resolveProjectLive`): when the
// variable is unset the bundler folds this to `false` and drops the project branch below, so an unset build ships
// exactly the script it shipped before the variable existed (CI compares the built output).
const PROJECT_BUILD = import.meta.env.PUBLIC_DEMO_PROJECT_LIVE === 'true' || import.meta.env.PUBLIC_DEMO_PROJECT_LIVE === '1';

function setup(root: HTMLElement) {
  const live = root.dataset.live === 'true';
  const appUrl = root.dataset.appUrl ?? '';
  const previewHref = root.dataset.previewHref ?? '#';
  const locale = root.dataset.locale;
  const form = root.querySelector<HTMLFormElement>('[data-ask-form]')!;
  const input = root.querySelector<HTMLTextAreaElement>('[data-ask-input]')!;
  const cta = root.querySelector<HTMLElement>('[data-ask-cta]')!;
  const error = root.querySelector<HTMLElement>('[data-ask-error]')!;
  const answer = root.querySelector<HTMLElement>('[data-ask-answer]');
  const chips = [...root.querySelectorAll<HTMLInputElement>('input[data-scenario]')];
  // The radios are server-rendered without a name (so a no-JavaScript submit never carries them); naming the group
  // here gives the native behaviour: one tab stop, arrow keys move and select.
  const group = `ask-${Math.random().toString(36).slice(2, 8)}`;
  chips.forEach((c) => (c.name = group));
  const panels = answer ? [...answer.querySelectorAll<HTMLElement>('[data-panel]')] : [];
  const questions = Object.fromEntries(chips.map((c) => [c.dataset.scenario!, c.dataset.q ?? '']));

  let scenario = scenarioOf(input.value, questions);
  const toProject = PROJECT_BUILD && live && root.dataset.projectLive === 'true';
  const target = () =>
    toProject ? projectAskTarget({ appUrl, question: input.value, locale }) : askTarget({ live, appUrl, scenario, question: input.value, locale, previewHref });

  const sync = () => {
    root.dataset.scenario = scenario;
    const t = target();
    if (live) cta.dataset.href = t.href ?? '';
    // a custom question matches no tab: all are deselected (the checked state follows the scenario, never the other way round)
    chips.forEach((c) => (c.checked = c.dataset.scenario === scenario));
    const active = chips.find((c) => c.dataset.scenario === scenario);
    if (active && answer) {
      answer.dataset.active = scenario;
      panels.forEach((p) => (p.hidden = p.dataset.panel !== scenario));
    }
    if (input.value.trim()) error.hidden = true;
  };

  // Browsers without `field-sizing: content` grow the field here, so the question is never clipped.
  // (On load too: a clipped question is worse than the small shift it costs those browsers.)
  const grow = () => {
    if (CSS.supports('field-sizing', 'content')) return;
    input.style.height = 'auto';
    input.style.height = `${input.scrollHeight}px`;
  };
  grow();
  window.addEventListener('resize', grow);

  const go = () => {
    if (!input.value.trim()) {
      error.hidden = false;
      input.focus();
      return;
    }
    const t = target();
    if (!t.href) return;
    if (t.external) {
      window.location.assign(t.href);
      return;
    }
    window.dispatchEvent(new CustomEvent('dt-ask', { detail: { scenario, question: input.value.trim() } }));
    const el = t.href.startsWith('#') ? document.getElementById(t.href.slice(1)) : null;
    if (el) {
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', t.href);
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    } else {
      window.location.assign(t.href);
    }
  };

  chips.forEach((chip) =>
    chip.addEventListener('change', () => {
      if (!chip.checked) return;
      scenario = chip.dataset.scenario!;
      input.value = chip.dataset.q ?? '';
      grow();
      sync();
    }),
  );
  input.addEventListener('input', () => {
    scenario = scenarioOf(input.value, questions);
    grow();
    sync();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      go();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    go();
  });
  cta.addEventListener('click', (e) => {
    e.preventDefault();
    go();
  });
  sync();
}

document.querySelectorAll<HTMLElement>('[data-ask]').forEach(setup);

export {};
