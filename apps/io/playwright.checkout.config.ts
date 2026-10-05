import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.CHECKOUT_FIXTURE_PORT || 4473);
export default defineConfig({
  testDir: './tests/checkout',
  timeout: 30_000,
  use: { baseURL: `http://127.0.0.1:${port}`, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'node scripts/serve-checkout-fixture.mjs', url: `http://127.0.0.1:${port}/`, reuseExistingServer: false, timeout: 15_000 },
});
