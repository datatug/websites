import { feedbackBuildTests } from '../../../packages/site-kit/test/helpers/feedback-dist.mjs';
import { LOCALES } from '../src/i18n/locale.ts';

feedbackBuildTests({
  dist: new URL('../dist/', import.meta.url),
  expectedPages: ['index.html', ...LOCALES.filter((l) => l !== 'en').map((l) => `${l}/index.html`),
    'en/docs/quickstart/index.html', 'ru/docs/quickstart/index.html', 'de/docs/index.html'],
  // The standalone 404 does not use a site shell. Payment hand-offs load no third-party scripts.
  excludedPages: ['404.html', 'subscribe/index.html', 'pricing/return/index.html'],
});
