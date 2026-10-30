import { defineConfig, devices } from '@playwright/test';
// Owned by this suite: private port, readiness check and automatic teardown.
export default defineConfig({
  testDir: './tests/e2e', testMatch: process.env.LEARN_REGRESSION ? ['learn.spec.ts', 'home.spec.ts', 'inner-pages.spec.ts', 'demo-page.spec.ts', 'site.spec.ts', 'analytics.spec.ts'] : 'learn.spec.ts',
  timeout: 45_000, expect: { timeout: 10_000 }, workers: 2,
  use: { baseURL: 'http://127.0.0.1:4378', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node node_modules/astro/bin/astro.mjs preview --ignore-lock --host 127.0.0.1 --port 4378',
    url: 'http://127.0.0.1:4378/', reuseExistingServer: false,
  },
});
