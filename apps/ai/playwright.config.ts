import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the BUILT site served the way production serves
 * it (`wrangler dev`: Workers Assets with dist/_headers and dist/_redirects), not
 * the dev server: redirects, 404 pages and headers are part of what is tested.
 *
 * The site has two build modes (PUBLIC_DEMO_LIVE). The suite reads the same
 * variable and asserts the behaviour of whichever mode was built; CI runs both.
 *
 *   pnpm test:e2e                           fallback mode (the default)
 *   PUBLIC_DEMO_LIVE=false pnpm test:e2e    the fallback: on-page prototype
 *   PUBLIC_DEMO_LIVE=true PUBLIC_DEMO_PROJECT_LIVE=true pnpm test:e2e   the hand-off goes to the demo project's start-chat page (with live=true and project flag unset: /demo)
 *   PUBLIC_SITE_INDEXABLE=false pnpm test:e2e  the noindex configuration (header and robots meta)
 *   PREVIEW_ROUTES=1 E2E_GREP=reusable pnpm test:e2e   the component examples (production builds omit them)
 *   E2E_BASE_URL=http://localhost:4331 pnpm test:e2e   use a server you started
 */
const PORT = Number(process.env.E2E_PORT ?? 4341);

// CI restores the exact configuration's dist before starting Wrangler.
const build = process.env.E2E_PREBUILT === '1' ? 'test -f dist/404.html' : 'pnpm exec astro build';

export default defineConfig({
  testDir: './tests/e2e',
  // CI runs a subset against the component-examples build (PREVIEW_ROUTES=1): E2E_GREP=reusable
  grep: process.env.E2E_GREP ? new RegExp(process.env.E2E_GREP) : undefined,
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
          PUBLIC_SITE_INDEXABLE: process.env.PUBLIC_SITE_INDEXABLE ?? '',
          PREVIEW_ROUTES: process.env.PREVIEW_ROUTES ?? '',
          WRANGLER_SEND_METRICS: 'false',
        },
      },
});
