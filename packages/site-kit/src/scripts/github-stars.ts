/**
 * Runtime for the GitHub star treatment and the persistent bottom bar.
 *
 *  - Star counts are baked in at build time; this refreshes them from the public
 *    API once per hour per browser (localStorage cache) and fails quietly. Counts
 *    below MIN_STARS_SHOWN stay hidden: the link is the point, not the number.
 *  - The bottom bar rises after the first screen, and steps aside whenever an
 *    element marked [data-bar-hide] (hero composer, closing call to action,
 *    footer) is on screen, so it never covers the thing it points to. Dismissal
 *    is remembered.
 */
const TTL = 60 * 60 * 1000;
const DISMISS_KEY = 'dt-bar-dismissed';
const MIN_SHOWN = 10;

function fmt(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k`;
}

async function stars(repo: string): Promise<number | null> {
  const key = `dt-gh-stars:${repo}`;
  try {
    const c = JSON.parse(localStorage.getItem(key) ?? 'null') as { n: number; t: number } | null;
    if (c && Date.now() - c.t < TTL) return c.n;
  } catch {
    /* ignore */
  }
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return null;
    const n = (await r.json()).stargazers_count as number;
    if (typeof n !== 'number') return null;
    try {
      localStorage.setItem(key, JSON.stringify({ n, t: Date.now() }));
    } catch {
      /* ignore */
    }
    return n;
  } catch {
    return null;
  }
}

const counts = document.querySelectorAll<HTMLElement>('[data-gh-count]');
if (counts.length) {
  const repo = counts[0].dataset.ghRepo ?? '';
  void stars(repo).then((n) => {
    if (n === null || n < MIN_SHOWN) return;
    counts.forEach((el) => {
      el.textContent = fmt(n);
      el.closest<HTMLElement>('[data-gh-count-wrap]')?.removeAttribute('hidden');
    });
  });
}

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
