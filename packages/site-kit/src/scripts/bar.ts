/**
 * Runtime for the persistent bottom bar. It rises after the first screen and
 * steps aside whenever an element marked [data-bar-hide] (the composer, the
 * closing call to action, the footer) is on screen, so it never covers the thing
 * it points to. Dismissal is remembered.
 */
const DISMISS_KEY = 'dt-bar-dismissed';

const bar = document.querySelector<HTMLElement>('[data-bar]');
if (bar) {
  let dismissed = false;
  try {
    dismissed = localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    /* ignore */
  }
  if (dismissed) {
    bar.dataset.dismissed = 'true';
  } else {
    const blockers = new Set<Element>();
    let scrolled = false;
    const render = () => {
      bar.dataset.visible = scrolled && blockers.size === 0 ? 'true' : 'false';
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? blockers.add(e.target) : blockers.delete(e.target));
      render();
    });
    document.querySelectorAll('[data-bar-hide], .dt-footer').forEach((el) => io.observe(el));
    const onScroll = () => {
      scrolled = window.scrollY > window.innerHeight * 0.6;
      render();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    bar.querySelector('[data-bar-dismiss]')?.addEventListener('click', () => {
      bar.dataset.visible = 'false';
      bar.dataset.dismissed = 'true';
      io.disconnect();
      try {
        localStorage.setItem(DISMISS_KEY, '1');
      } catch {
        /* ignore */
      }
    });
  }
}

export {};
