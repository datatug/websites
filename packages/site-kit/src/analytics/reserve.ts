/**
 * Room for the fixed banner at the bottom of the page: the page's end must scroll clear of it, however many lines its text
 * wraps to (the Russian wording at 320px needs about 330px, the English about 200px). The banner's own height is measured
 * and handed to the page (a CSS variable); the stylesheet pads the body with it.
 */
export interface Measurable {
  getBoundingClientRect(): { height: number };
}
export type ObserverConstructor = new (callback: () => void) => { observe(target: unknown): void };

export function reserveBannerSpace(banner: Measurable, setReserve: (px: number) => void, Observer?: ObserverConstructor): void {
  const measure = (): void => {
    const height = banner.getBoundingClientRect().height;
    // A hidden banner measures 0: keep the last real height, so reopening it does not need a second pass.
    if (height > 0) setReserve(Math.ceil(height));
  };
  measure();
  if (Observer) new Observer(measure).observe(banner);
}
