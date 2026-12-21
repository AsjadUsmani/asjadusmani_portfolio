import { defineConfig } from "@playwright/test";

const baseURL = process.env.TEST_URL || "http://127.0.0.1:3000";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 960 } } },
    {
      name: "mobile",
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "pnpm dev --hostname 127.0.0.1",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
