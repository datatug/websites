/** A stand-in for the landing's pricing page (apps/app, PricingView.astro): the markup the gate and the smoke test read. */
/** The addresses datatug.io's own page opened before the page moved (origin/main 7a07eb58), character for character. */
export const OPEN = { monthly: 'https://datatug.app/subscribe?plan=pro&period=monthly', yearly: 'https://datatug.app/subscribe?plan=pro&period=yearly' };

/** A pricing page as the landing builds it: Pro's controls are links to the checkout or disabled buttons, Business's are disabled buttons. */
export function landingPricing({ pro = 'closed', title = 'Pricing — DataTug', hrefs = OPEN } = {}) {
  const controls = [];
  for (const period of ['monthly', 'yearly']) {
    controls.push(
      pro === 'open'
        ? `<a class="btn btn-primary" href="${hrefs[period].replaceAll('&', '&amp;')}" rel="noreferrer" data-subscribe="available" data-plan="pro" data-period="${period}">Subscribe ${period}</a>`
        : `<button type="button" class="btn btn-soon" data-subscribe="unavailable" data-plan="pro" data-period="${period}" disabled aria-label="Pro, ${period}: checkout unavailable">Subscribe unavailable</button>`,
      `<button type="button" class="btn btn-soon" data-subscribe="unavailable" data-plan="business" data-period="${period}" disabled>Early access</button>`,
    );
  }
  return `<!doctype html><html lang="en"><head><title>${title}</title></head><body><main>${controls.join('')}<script>const x = '<a data-subscribe="available" data-plan="pro" data-period="monthly" href="https://evil.invalid">'</script><!-- <a data-subscribe="available" data-plan="pro" data-period="yearly"> --></main></body></html>`;
}
