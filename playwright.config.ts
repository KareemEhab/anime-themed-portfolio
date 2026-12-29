import { defineConfig, devices } from "@playwright/test";

const port = 3210;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 30_000,
  use: { baseURL: `http://localhost:${port}`, channel: "chrome", screenshot: "only-on-failure" },
  webServer: { command: `npx next start -p ${port}`, port, reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { viewport: { width: 1366, height: 820 } } },
    { name: "phone", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
});
