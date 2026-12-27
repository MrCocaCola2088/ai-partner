import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testIgnore: ['**/pocs/**'],
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [
    ['list'],
    ['html', {open: 'never', outputFolder: 'playwright-report'}],
  ],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    viewport: {width: 1280, height: 800},
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
