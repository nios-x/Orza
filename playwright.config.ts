import { defineConfig, devices } from "@playwright/test"

const port = 3100

export default defineConfig({
  testDir: "tests",
  // Baselines are Linux-only: generated with `pnpm test:screenshots:update`
  // (Docker, the same image CI uses), so fonts render identically.
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  ignoreSnapshots: process.platform !== "linux",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled", caret: "hide" },
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] }, testIgnore: /perf\.spec\.ts/ },
    // Frame-time tests run after everything else and one file at a time, so
    // other workers do not steal the CPU they are measuring.
    {
      name: "perf",
      use: { ...devices["Desktop Chrome"] },
      testMatch: /perf\.spec\.ts/,
      fullyParallel: false,
      dependencies: ["chromium"],
    },
  ],
  webServer: {
    command: `pnpm exec next start -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
