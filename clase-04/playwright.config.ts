import { defineConfig, devices } from '@playwright/test';

/**
 * Clase 4 · TestingAI · MiniModa checkout.
 * Los tests le pegan SOLO a la demo pública de MiniModa (datos sintéticos).
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: true, // test.only rompe la corrida (evita verdes engañosos en CI)
  retries: 0,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'https://minimoda-navy.vercel.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
