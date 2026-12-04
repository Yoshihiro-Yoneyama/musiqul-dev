import { defineConfig, devices } from "@playwright/test";

/**
 * E2E テスト。`make dev`（docker compose）で web・api・db・firebase を起動してから実行する。
 * ログインは firebase（Firebase Authentication の Emulator）の Google のログインで、テストごとに新しい利用者を作る。
 */
export default defineConfig({
  testDir: "./e2e",
  globalSetup: "./e2e/support/global-setup.ts",
  // 開発用のサーバー（next dev）は画面を初めて開いたときにコンパイルするので、既定の 5 秒では足りないことがある
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:34963",
    locale: "ja-JP",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
