import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:4174",
    trace: "on-first-retry",
  },
  webServer: {
    command: "bun run serve:e2e",
    port: 4174,
    env: { LIBRARY_PASSCODE: "e2e-passcode", BLOB_READ_WRITE_TOKEN: "", LIBRARY_COOKIE_SECRET: "e2e-cookie-secret" },
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
