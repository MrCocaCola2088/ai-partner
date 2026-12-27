import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: './tests/pocs',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [
    ['list'],
    ['html', {open: 'never', outputFolder: 'playwright-report-pocs'}],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: {width: 1280, height: 800},
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node scripts/serve-poc-fixtures.mjs',
    url: 'http://127.0.0.1:4173/iframe/fixtures/dashboard.html',
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
