import { expect, test } from "./test";
import { BASE_HOST, PROD_HOST, isDayPath, sampleDayPages, sitemapPaths } from "./helpers";

// Kiểm bằng HTTP (không cần trình duyệt) → chỉ chạy ở 1 project.
test.skip(({ browserName }) => browserName !== "chromium", "kiểm HTTP, chỉ cần chạy 1 project");

test("mọi link nội bộ trên các trang sitemap trả 200, không trỏ localhost/workers.dev", async ({ request }) => {
  test.setTimeout(240_000);
  const pages = sampleDayPages(await sitemapPaths(request));
  const internal = new Map<string, string>(); // path → trang tìm thấy đầu tiên
  const badHosts: string[] = [];

  for (const pagePath of pages) {
    const res = await request.get(pagePath);
    expect(res.status(), pagePath).toBe(200);
    const html = await res.text();
    const hrefs = [...html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((m) => m[1]!.replace(/&amp;/g, "&"));
    for (const href of hrefs) {
      if (/localhost|127\.0\.0\.1|workers\.dev/i.test(href)) badHosts.push(`${pagePath} → ${href}`);
      if (!href || href.startsWith("#") || /^(mailto|tel|javascript):/i.test(href)) continue;
      const url = new URL(href, `https://${BASE_HOST}${pagePath}`);
      if (url.hostname !== BASE_HOST && url.hostname !== PROD_HOST) continue;
      const path = url.pathname + url.search;
      // Trang tháng link tới đủ 30 trang ngày: kiểm hết = dựng ~700 trang cùng lúc
      // → Worker free 503 (1102) + tốn ghi KV (24/12). Chỉ giữ 1/30 link ngày.
      if (isDayPath(url.pathname) && Number(url.pathname.split("ngay-")[1]) % 30 !== 1) continue;
      if (!internal.has(path)) internal.set(path, pagePath);
    }
  }

  expect(badHosts).toEqual([]);
  expect(internal.size).toBeGreaterThan(pages.length);

  const broken: string[] = [];
  const queue = [...internal.entries()];
  // 4 request song song — nhẹ tay với Worker.
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let item = queue.shift(); item; item = queue.shift()) {
        const [path, from] = item;
        const res = await request.get(path, { maxRedirects: 0 });
        // WAF prod xác minh bot lạ ở trang tháng/ngày ngoài 2026–2027 (HANDOFF 3o) — không phải link gãy.
        const challenged =
          res.headers()["cf-mitigated"] === "challenge" && /^\/lich-am\/\d{4}\/thang-/.test(path);
        if (res.status() !== 200 && !challenged) broken.push(`${path} (${res.status()}) — có trên ${from}`);
      }
    }),
  );
  expect(broken).toEqual([]);
});
