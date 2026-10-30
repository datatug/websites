import { feedbackBuildTests } from '../../../../packages/site-kit/test/helpers/feedback-dist.mjs';
import { LOCALES } from '../../locales.mjs';

feedbackBuildTests({
  dist: new URL('../../dist/', import.meta.url),
  expectedPages: ['index.html', ...LOCALES.filter((l) => l !== 'en').map((l) => `${l}/index.html`)],
  excludedPages: ['kit/ask-io/index.html'],
});
