import path from "node:path";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, ".") },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    // Playwright specs (e2e/*.spec.ts) chạy bằng `bun run e2e`, không qua vitest.
    exclude: [...configDefaults.exclude, "e2e/**"],
    environment: "node",
  },
});
