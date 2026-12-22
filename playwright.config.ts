import { defineConfig, type ReporterDescription } from '@playwright/test';
import { environment } from '@utils/env';

const reporters: ReporterDescription[] = [
  ['list'] as const,
  ['html', { outputFolder: 'playwright-report', open: 'never' }] as const,
  ['junit', { outputFile: 'test-results/results.xml' }] as const,
];

if (environment.enableMonocart) {
  reporters.push(
    ['monocart-reporter', { name: 'Automation Report', outputFile: 'monocart-report/index.html' }] as const,
  );
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: environment.isCi,
  retries: environment.isCi ? 2 : 0,
  workers: environment.isCi ? 1 : undefined,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: reporters,
  use: {
    baseURL: environment.baseUrl,
    trace: environment.isCi ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    ignoreHTTPSErrors: environment.ignoreHttpsErrors,
    viewport: { width: 1440, height: 900 },
  },
  outputDir: 'test-results/artifacts',
  projects: [
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.ts/,
    },
    {
      name: 'chromium',
      testIgnore: /tests\/api\/.*\.spec\.ts/,
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      testIgnore: /tests\/api\/.*\.spec\.ts/,
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testIgnore: /tests\/api\/.*\.spec\.ts/,
      use: { browserName: 'webkit' },
    },
  ],
});
