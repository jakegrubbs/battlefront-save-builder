import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173/battlefront-save-builder/';

// Tests the built site, so `pnpm build` must run first (`pnpm check` does).
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: url },
  projects: [
    { name: 'phone', use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 667 }, hasTouch: true } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: { command: 'pnpm exec vite preview --port 4173 --strictPort', url },
});
