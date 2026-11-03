import { feedbackBuildTests } from '../../../../packages/site-kit/test/helpers/feedback-dist.mjs';
import { LOCALES } from '../../locales.mjs';

feedbackBuildTests({
  dist: new URL('../../dist/', import.meta.url),
  expectedPages: ['index.html', ...LOCALES.map((l) => `${l}/index.html`), 'en/privacy/index.html'],
  excludedPages: ['install/404.html'],
});
