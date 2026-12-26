import { test as base } from "@playwright/test";

/**
 * Dùng thay `@playwright/test` trong mọi spec: chặn beacon Cloudflare Web Analytics
 * để lượt test không bị đếm thành khách thật (26/12: e2e chiếm 400–1.000 lượt/ngày
 * trong khi khách thật chỉ 3–6).
 */
export const test = base.extend({
  context: async ({ context }, provide) => {
    await context.route(/cloudflareinsights\.com/, (route) => route.abort());
    await provide(context);
  },
});

export { expect } from "@playwright/test";
export type { Page } from "@playwright/test";
