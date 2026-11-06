import { expect, test } from '@playwright/test';
import { feedbackLayoutTests } from '../../../../packages/site-kit/e2e/feedback';

feedbackLayoutTests({ test, expect, english: '/en/', compact: true });
