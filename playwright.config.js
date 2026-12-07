// @ts-check
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",

  // The whole journey including the queue (about 10 seconds) fits well
  // inside a minute.
  timeout: 60_000,

  // One journey, so there is nothing to parallelise.
  workers: 1,

  // Fail CI if someone leaves test.only in the code; retry once on CI only,
  // so flakiness is visible locally rather than hidden.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    // Override with BASE_URL=... to point the same test at another environment.
    baseURL: process.env.BASE_URL || "https://tickets.bob-productions.dev",

    // Evidence for debugging failures, kept only when something goes wrong.
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
