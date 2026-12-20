import { defineConfig, devices } from "@playwright/test";

/**
 * E2E chạy thẳng vào site đã deploy (không dựng server local).
 *   BASE_URL=https://tienichmoingay-dev.nguyenthanhtat147.workers.dev bun run e2e
 *   BASE_URL=https://tienichmoingay.com bun run e2e
 */
const BASE_URL = (
  process.env.BASE_URL ?? "https://tienichmoingay-dev.nguyenthanhtat147.workers.dev"
).replace(/\/$/, "");

export default defineConfig({
  testDir: "./e2e",
  // Lần gọi đầu sau deploy có thể cold-start ~5 s; trang SSR ISR mới ~1 s.
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 1,
  // Nhẹ tay với Worker gói free.
  workers: 4,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: BASE_URL,
    locale: "vi-VN",
    timezoneId: "Asia/Ho_Chi_Minh",
    navigationTimeout: 30_000,
    actionTimeout: 15_000,
    trace: "retain-on-failure",
  },
  projects: [
    // Gần Safari iPhone nhất: WebKit + viewport/UA iPhone 13.
    { name: "iphone", use: { ...devices["iPhone 13"], browserName: "webkit" } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
});
