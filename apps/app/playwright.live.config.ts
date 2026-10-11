import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for walking the user journey against live production domains
 * (datatug.app, datatug.io, datatug.ai, app.incidentius.com).
 *
 *   pnpm --filter datatug-app-landing test:journey
 */
export default defineConfig({
  testDir: './tests/journey',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    trace: 'retain-on-failure',
    colorScheme: 'light',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
