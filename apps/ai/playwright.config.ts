import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 4331);
const APP_URL = process.env.PUBLIC_DATATUG_APP_URL || 'https://datatug.app';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    colorScheme: 'light',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Reuses a dev server you already started on the port (same env), otherwise starts one.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `pnpm exec astro dev --port ${PORT}`,
        url: `http://localhost:${PORT}/`,
        reuseExistingServer: true,
        timeout: 90_000,
        env: { PUBLIC_DATATUG_APP_URL: APP_URL },
      },
});
