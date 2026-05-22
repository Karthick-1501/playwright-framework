// @ts-check
const { defineConfig, devices } = require("@playwright/test");

/**
 * Generic Playwright Boilerplate Configuration.
 */
module.exports = defineConfig({
  testDir: "./tests",

  /* Maximum time a single test can run */
  timeout: 30_000,

  /* Maximum time expect() assertions can wait */
  expect: {
    timeout: 5_000,
  },

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if test.only is left in source */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
  ],

  /* Shared settings for all the projects below. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: "https://example.com",

    /* Collect trace when retrying the failed test. */
    trace: "on-first-retry",
    
    /* Capture evidence on failure */
    screenshot: "only-on-failure",
    video: "retain-on-failure",

    /* Reasonable action timeout */
    actionTimeout: 10_000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    }
  ],

  /* Run your local dev servers before starting the tests */
  // webServer: [
  //   {
  //     command: 'npm run start --prefix ../frontend',
  //     url: 'http://127.0.0.1:3000',
  //     reuseExistingServer: !process.env.CI,
  //     timeout: 120 * 1000,
  //   },
  //   {
  //     command: 'npm run start --prefix ../backend',
  //     url: 'http://127.0.0.1:8080',
  //     reuseExistingServer: !process.env.CI,
  //     timeout: 120 * 1000,
  //   }
  // ],
});
