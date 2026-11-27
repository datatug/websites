import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the BUILT site served the way production serves it (`wrangler dev`: Workers Assets with
 * dist/_headers and the 404 pages), not the dev server: headers, redirects and 404 pages are part of what is tested.
 * Same setup as apps/io and apps/ai (same Playwright, same axe package, same server).
 *
 *   pnpm test:e2e                                      builds, serves on :4351, tests
 *   PUBLIC_DEMO_LIVE=true pnpm test:e2e                the live demo build (the Ask hand-off goes to datatug.app)
 *   PUBLIC_DEMO_LIVE=true PUBLIC_DEMO_PROJECT_LIVE=true pnpm test:e2e   the hand-off goes to the demo project's start-chat page
 *   PUBLIC_SITE_INDEXABLE=true pnpm test:e2e           the launch configuration (no noindex anywhere)
 *   PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED=1 pnpm test:e2e   the pricing page with live Pro checkout armed (Pro's Subscribe is a link)
 *   PREVIEW_ROUTES=1 pnpm test:e2e pricing-states      the pricing page in the states the real data does not have yet (/directions/pricing/<state>/)
 *   E2E_BASE_URL=http://localhost:4350 pnpm test:e2e   use a server you started (a built preview)
 */
const PORT = Number(process.env.E2E_PORT ?? 4351);
// wrangler.jsonc has routes on datatug.app, so `wrangler dev` treats datatug.app as the origin it stands in for and rewrites that host in
// the response headers to the local one: the Content-Security-Policy's `form-action 'self' https://datatug.app` would read `http://127.0.0.1`,
// and the no-JavaScript Ask form could not submit to the app. Production serves the headers file as it is; a neutral upstream host keeps it so here.
const LOCAL_UPSTREAM = 'landing.invalid';

// CI restores the exact configuration's dist before starting Wrangler.
const build = process.env.E2E_PREBUILT === '1' ? 'test -f dist/404.html' : 'pnpm exec astro build';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // Two browsers in CI: the suite's serial run outgrew the job's 30-minute budget (the tests are independent, so they split
  // across workers). The local default worker limit stays unchanged.
  workers: process.env.CI ? 2 : undefined,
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
        command: `${build} && pnpm exec wrangler dev --port ${PORT} --ip 127.0.0.1 --local-upstream ${LOCAL_UPSTREAM}`,
        url: `http://localhost:${PORT}/`,
        reuseExistingServer: false,
        timeout: 180_000,
        env: {
          PUBLIC_DATATUG_APP_URL: process.env.PUBLIC_DATATUG_APP_URL ?? '',
          PUBLIC_DEMO_LIVE: process.env.PUBLIC_DEMO_LIVE ?? '',
          PUBLIC_DEMO_PROJECT_LIVE: process.env.PUBLIC_DEMO_PROJECT_LIVE ?? '',
          PUBLIC_SITE_INDEXABLE: process.env.PUBLIC_SITE_INDEXABLE ?? '',
          PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED: process.env.PUBLIC_DATATUG_PRO_CHECKOUT_ENABLED ?? '',
          PREVIEW_ROUTES: process.env.PREVIEW_ROUTES ?? '',
          WRANGLER_SEND_METRICS: 'false',
        },
      },
});
