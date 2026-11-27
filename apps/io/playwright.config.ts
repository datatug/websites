import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the BUILT site served the way production serves
 * it (`wrangler dev`: Workers Assets, so the real 404 page and the asset
 * handling are part of what is tested), not the dev server. Reuses the setup of
 * apps/ai (same Playwright, same axe package, same server).
 *
 *   pnpm test:e2e                                      builds, serves on :4340, tests
 *   PUBLIC_DEMO_LIVE=false pnpm test:e2e               the fallback build (the Ask section links to the prototype)
 *   PUBLIC_DEMO_LIVE=true PUBLIC_DEMO_PROJECT_LIVE=true pnpm test:e2e        the hand-off goes to the demo project's start-chat page (with live=true and project flag unset: /demo)
 *   E2E_BASE_URL=http://localhost:4339 pnpm test:e2e   use a server you started (a built preview)
 */
const PORT = Number(process.env.E2E_PORT ?? 4340);

// CI restores the exact configuration's dist before starting Wrangler.
const build = process.env.E2E_PREBUILT === '1' ? 'test -f dist/404.html' : 'pnpm exec astro build';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    colorScheme: 'light',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `${build} && pnpm exec wrangler dev --port ${PORT} --ip 127.0.0.1`,
        url: `http://localhost:${PORT}/`,
        reuseExistingServer: false,
        timeout: 180_000,
        env: {
          PUBLIC_DATATUG_APP_URL: process.env.PUBLIC_DATATUG_APP_URL ?? '',
          PUBLIC_DEMO_LIVE: process.env.PUBLIC_DEMO_LIVE ?? '',
          PUBLIC_DEMO_PROJECT_LIVE: process.env.PUBLIC_DEMO_PROJECT_LIVE ?? '',
          PREVIEW_ROUTES: process.env.PREVIEW_ROUTES ?? '',
          WRANGLER_SEND_METRICS: 'false',
        },
      },
});
