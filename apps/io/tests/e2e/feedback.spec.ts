import { expect, test } from '@playwright/test';
import { feedbackLayoutTests } from '../../../../packages/site-kit/e2e/feedback';

feedbackLayoutTests({ test, expect, docs: '/ru/docs/quickstart/', excluded: ['/subscribe/', '/pricing/return/'] });
