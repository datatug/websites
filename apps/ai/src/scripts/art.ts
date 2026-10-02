/**
 * Below-the-fold paintings are CSS backgrounds, which a browser fetches wherever
 * they are on the page (about 145 kB the first screen never shows). Each such
 * element carries `data-art`; until it is near the viewport the stylesheet
 * resolves every --art-* image to `none` for it (see art.css), and this script
 * releases it a screen or two before it scrolls in. Without JavaScript, or
 * without IntersectionObserver, everything loads at once, as before.
 */
const items = [...document.querySelectorAll<HTMLElement>('[data-art]')];
const release = (el: Element) => el.classList.add('art-on');
if (!('IntersectionObserver' in window)) items.forEach(release);
else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        release(e.target);
        io.unobserve(e.target);
      }),
    { rootMargin: '1500px 0px' },
  );
  items.forEach((el) => io.observe(el));
}

export {};
