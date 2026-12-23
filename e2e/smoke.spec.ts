import { expect, test } from "@playwright/test";
import {
  IS_DEV_WORKER,
  IS_PROD,
  PROD_HOST,
  PROD_ORIGIN,
  reportNoise,
  sampleDayPages,
  settle,
  sitemapPaths,
  watchErrors,
} from "./helpers";

/** Mỗi URL trong sitemap được kiểm ở đúng 1 nhóm (chạy song song, nhẹ cho site). */
const CHUNKS = 6;

for (let chunk = 0; chunk < CHUNKS; chunk += 1) {
  test(`sitemap pages — nhóm ${chunk + 1}/${CHUNKS}`, async ({ page, request }, testInfo) => {
    test.setTimeout(180_000);
    const paths = sampleDayPages(await sitemapPaths(request)).filter((_, i) => i % CHUNKS === chunk);
    const isPhone = testInfo.project.name === "iphone";

    for (const path of paths) {
      await test.step(path, async () => {
        const log = watchErrors(page);
        const res = await page.goto(path, { waitUntil: "load" });
        expect.soft(res?.status(), `${path} status`).toBe(200);
        // Cho React hydrate + hook "hôm nay" chạy (lỗi hydrate hiện ở console).
        await settle(page);

        await expect.soft(page.locator("h1"), `${path}: đúng 1 h1`).toHaveCount(1);

        const title = await page.title();
        expect.soft(title.length, `${path} title "${title}" ≤ 60`).toBeLessThanOrEqual(60);
        expect.soft(title.length, `${path} có title`).toBeGreaterThan(0);

        const description =
          (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
        expect.soft(description.length, `${path} có description`).toBeGreaterThan(0);
        expect
          .soft(Array.from(description).length, `${path} description "${description}" ≤ 135`)
          .toBeLessThanOrEqual(135);

        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        const expectedCanonical = path === "/" ? [PROD_ORIGIN, `${PROD_ORIGIN}/`] : [`${PROD_ORIGIN}${path}`];
        expect.soft(expectedCanonical, `${path} canonical = ${canonical}`).toContain(canonical);

        const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
        expect.soft(jsonLd.length, `${path} có JSON-LD`).toBeGreaterThan(0);
        for (const block of jsonLd) {
          expect.soft(() => JSON.parse(block), `${path} JSON-LD parse`).not.toThrow();
        }

        if (isPhone) {
          const overflow = await page.evaluate(() => {
            const el = document.documentElement;
            return el.scrollWidth - el.clientWidth;
          });
          expect.soft(overflow, `${path}: tràn ngang trên iPhone`).toBeLessThanOrEqual(1);
        }

        expect.soft(log.site, `${path}: lỗi JS/console`).toEqual([]);
        await reportNoise(testInfo, log, path);
        page.removeAllListeners("pageerror");
        page.removeAllListeners("console");
      });
    }
  });
}

test.describe("toàn site (1 lần)", () => {
  test.skip(({ browserName }) => browserName !== "chromium", "kiểm HTTP, chỉ cần chạy 1 project");

  test("title không trùng giữa các trang trong sitemap", async ({ request }) => {
    const paths = await sitemapPaths(request);
    const titles = new Map<string, string[]>();
    for (const path of paths) {
      const html = await (await request.get(path)).text();
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "";
      titles.set(title, [...(titles.get(title) ?? []), path]);
    }
    const dupes = [...titles.entries()].filter(([, p]) => p.length > 1);
    expect(dupes).toEqual([]);
  });

  test("URL lạ → trang 404", async ({ page }) => {
    for (const path of ["/khong-ton-tai-xyz", "/ki-tu-dac-biet/xyz"]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(404);
      await expect(page.locator("h1")).toHaveText("Không tìm thấy trang");
      expect(await page.locator('meta[name="robots"]').first().getAttribute("content")).toContain("noindex");
    }
  });

  test("robots.txt trỏ tới sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain(`Sitemap: ${PROD_ORIGIN}/sitemap.xml`);
  });

  test("ads.txt là text/plain, không có pub-ID mẫu", async ({ request }) => {
    const res = await request.get("/ads.txt");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"] ?? "").toContain("text/plain");
    const body = await res.text();
    expect(body).not.toContain("XXXX");
    // Mọi dòng không phải comment phải đúng định dạng dòng AdSense.
    for (const line of body.split("\n").filter((l) => l.trim() && !l.startsWith("#"))) {
      expect(line).toMatch(/^google\.com, pub-\d+, DIRECT, f08c47fec0942fa0$/);
    }
  });

  test("file xác minh Google Search Console còn sống (KHÔNG được hỏng)", async ({ request }) => {
    const res = await request.get("/googleabc78b8eaa46e3af.html", { maxRedirects: 0 });
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("google-site-verification: googleabc78b8eaa46e3af.html");
  });

  test("X-Robots-Tag: dev noindex, prod index", async ({ request }) => {
    const res = await request.get("/");
    const tag = res.headers()["x-robots-tag"] ?? "";
    if (IS_PROD) expect(tag).not.toMatch(/noindex/i);
    else if (IS_DEV_WORKER) expect(tag).toMatch(/noindex/i);
  });

  test("prod: www → 301 apex, http → https", async ({ request }) => {
    test.skip(!IS_PROD, "chỉ chạy trên tienichmoingay.com");
    const www = await request.get(`https://www.${PROD_HOST}/lich-am?x=1`, { maxRedirects: 0 });
    expect(www.status()).toBe(301);
    expect(www.headers()["location"]).toBe(`${PROD_ORIGIN}/lich-am?x=1`);
    const http = await request.get(`http://${PROD_HOST}/lich-am`, { maxRedirects: 0 });
    expect([301, 308]).toContain(http.status());
    expect(http.headers()["location"]).toBe(`${PROD_ORIGIN}/lich-am`);
  });
});
