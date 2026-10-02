/**
 * "Three views of one answer". Below 1100px the cards are a CSS scroll-snap
 * carousel that already works without this script; here we add the position
 * dots (real buttons), arrow keys, and keep the dots in step with the scroll.
 * From 1100px the cards float; they settle into place once, the first time the
 * band scrolls into view (skipped under reduced motion: the end state is the
 * default, so nothing depends on this running).
 */
const root = document.querySelector<HTMLElement>('[data-views]');
if (root) {
  const track = root.querySelector<HTMLElement>('[data-views-track]')!;
  const cards = [...track.querySelectorAll<HTMLElement>('[data-view]')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-views-dot]')];
  const carousel = () => getComputedStyle(track).overflowX !== 'visible';
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  let current = 0;
  const setCurrent = (i: number) => {
    current = i;
    dots.forEach((d, n) => (n === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  };
  const go = (i: number) => {
    const n = Math.max(0, Math.min(cards.length - 1, i));
    cards[n].scrollIntoView({ behavior: smooth(), inline: 'start', block: 'nearest' });
    setCurrent(n);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  track.addEventListener('keydown', (e) => {
    if (!carousel() || e.target !== track) return;
    const rtl = getComputedStyle(track).direction === 'rtl';
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + (rtl ? -1 : 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current + (rtl ? 1 : -1)); }
  });
  const io = new IntersectionObserver(
    (entries) => {
      if (!carousel()) return;
      const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best) setCurrent(cards.indexOf(best.target as HTMLElement));
    },
    { root: track, threshold: [0.6, 0.9] },
  );
  cards.forEach((c) => io.observe(c));

  const q = new URLSearchParams(location.search);
  if (q.get('calm')) document.documentElement.dataset.calm = 'true';
  if (!carousel() && !q.get('calm') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('is-settling');
    new IntersectionObserver(
      (entries, o) => {
        if (entries.some((e) => e.isIntersecting)) {
          root.classList.remove('is-settling');
          o.disconnect();
        }
      },
      { threshold: 0.2 },
    ).observe(root);
  }
}

export {};
