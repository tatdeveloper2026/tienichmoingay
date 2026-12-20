import { expect, test, type Page } from "@playwright/test";
import { PUBLISHED_TOOL_PAGES, toolPath } from "@/lib/ki-tu/pages";
import { settle, sitemapPaths, watchErrors } from "./helpers";

/** Cụm /ki-tu-dac-biet: công cụ đổi kiểu chữ chạy trong trình duyệt. */
const PATHS = PUBLISHED_TOOL_PAGES.map((p) => toolPath(p.slug));
const NAME = "Tất Đẹp";

test("danh sách trang kí tự trong code khớp sitemap của site đang test", async ({ request, browserName }) => {
  test.skip(browserName !== "chromium", "kiểm HTTP, 1 project là đủ");
  const inSitemap = (await sitemapPaths(request)).filter((p) => p.startsWith("/ki-tu-dac-biet"));
  expect(inSitemap.sort()).toEqual([...PATHS].sort());
});

const resultTexts = (page: Page) =>
  page.locator('section[aria-labelledby="kitu-results"] li p').allTextContents();

for (const path of PATHS) {
  test(`kí tự ${path}`, async ({ page, context, browserName }, testInfo) => {
    const isPhone = testInfo.project.name === "iphone";
    const canReadClipboard = browserName === "chromium";
    if (canReadClipboard) await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const log = watchErrors(page);

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await settle(page);

    const results = page.locator('section[aria-labelledby="kitu-results"] li');
    await expect(results).toHaveCount(15);
    const before = await resultTexts(page);

    // Ô nhập của công cụ (không phải ô tìm kiếm ở header).
    const input = page.locator("#kitu-name");
    await input.fill(NAME);
    await expect(page.getByText(`${Array.from(NAME).length}/24 ký tự`)).toBeVisible();
    await expect.poll(() => resultTexts(page)).not.toEqual(before);

    // Giữ dấu ↔ Bỏ dấu đổi kết quả.
    const keepBtn = page.getByRole("button", { name: "Giữ dấu", exact: true });
    const stripBtn = page.getByRole("button", { name: "Bỏ dấu", exact: true });
    await keepBtn.click();
    await expect(keepBtn).toHaveAttribute("aria-pressed", "true");
    const kept = (await resultTexts(page)).map((t) => t.normalize("NFC"));
    expect(kept.some((t) => t.includes("ấ")), `giữ dấu: ${kept.join(" | ")}`).toBe(true);
    await stripBtn.click();
    await expect(stripBtn).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => resultTexts(page)).not.toEqual(kept);
    const stripped = (await resultTexts(page)).map((t) => t.normalize("NFC"));
    expect(stripped.filter((t) => /[ấẹ]/.test(t)), "bỏ dấu: không còn chữ có dấu").toEqual([]);

    // Copy kết quả đầu tiên.
    const toast = page.getByRole("status").filter({ hasText: /copy/i });
    const first = results.first();
    const firstText = (await first.locator("p").textContent()) ?? "";
    await first.getByRole("button", { name: "Copy" }).click();
    await expect(toast).toContainText("Đã copy:");
    if (canReadClipboard) {
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(firstText);
    }

    // Copy 1 mẫu có sẵn.
    const sample = page.locator('section[aria-labelledby="kitu-samples"] button[data-copy]').first();
    const sampleText = (await sample.getAttribute("data-copy")) ?? "";
    expect(sampleText.length).toBeGreaterThan(0);
    await sample.click();
    await expect(toast).toContainText(`Đã copy: ${Array.from(sampleText.trim() || "khoảng trắng").slice(0, 24).join("")}`);
    if (canReadClipboard) {
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(sampleText);
    }

    // ⭐ lưu → có trong "Đã lưu", còn sau khi tải lại (localStorage).
    await first.getByRole("button", { name: "Lưu vào danh sách đã lưu" }).click();
    const favs = page.locator('section[aria-labelledby="kitu-favs"]');
    await expect(favs.getByRole("heading")).toHaveText("Đã lưu (1)");
    await expect(favs.locator("li p")).toHaveText(firstText);
    // Không chờ networkidle sau reload (xem settle); expect tự đợi hydrate.
    await page.reload();
    await expect(favs.locator("li p")).toHaveText(firstText);
    await favs.getByRole("button", { name: "Bỏ khỏi danh sách đã lưu" }).click();
    await expect(favs).toHaveCount(0);

    if (isPhone) {
      // Vùng chạm ≥ 44 px cho nút Copy / ⭐ / mẫu (Apple HIG).
      const targets = [
        ...(await results.getByRole("button").all()),
        ...(await page.locator('section[aria-labelledby="kitu-samples"] button[data-copy]').all()).slice(0, 10),
      ];
      const small: string[] = [];
      for (const t of targets) {
        const box = await t.boundingBox();
        if (box && (box.height < 44 || box.width < 44)) {
          small.push(`${(await t.getAttribute("aria-label")) ?? (await t.textContent())} ${box.width}×${box.height}`);
        }
      }
      expect(small).toEqual([]);
    }

    expect(log.site).toEqual([]);
  });
}
