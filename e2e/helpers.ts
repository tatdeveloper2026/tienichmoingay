import type { APIRequestContext, Page, TestInfo } from "@playwright/test";

export const BASE_URL = (
  process.env.BASE_URL ?? "https://tienichmoingay-dev.nguyenthanhtat147.workers.dev"
).replace(/\/$/, "");
export const BASE_HOST = new URL(BASE_URL).hostname;
export const PROD_HOST = "tienichmoingay.com";
export const PROD_ORIGIN = `https://${PROD_HOST}`;
export const IS_PROD = BASE_HOST === PROD_HOST;
export const IS_DEV_WORKER = BASE_HOST.endsWith(".workers.dev");

/** Đường dẫn (path) của mọi URL trong sitemap.xml thật của site đang test. */
export async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const res = await request.get("/sitemap.xml");
  if (res.status() !== 200) throw new Error(`sitemap.xml → ${res.status()}`);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.trim());
  if (locs.length === 0) throw new Error("sitemap.xml không có <loc>");
  return locs.map((loc) => {
    const url = new URL(loc);
    return url.pathname || "/";
  });
}

/** Trang từng ngày (/lich-am/<năm>/thang-<m>/ngay-<d>) — sitemap có ~200 trang cùng khuôn. */
export const isDayPath = (path: string) => /^\/lich-am\/\d{4}\/thang-\d+\/ngay-\d+$/.test(path);

/** Giữ mọi trang khác + 1/30 trang ngày (đủ kiểm khuôn, nhẹ cho Worker). */
export function sampleDayPages(paths: string[]): string[] {
  let dayIndex = 0;
  return paths.filter((p) => !isDayPath(p) || dayIndex++ % 30 === 0);
}

/** Lỗi bên thứ ba không phải lỗi của site (beacon Cloudflare, quảng cáo). */
const NOISE = [
  /cloudflareinsights\.com/i,
  /static\.cloudflareinsights/i,
  /beacon\.min\.js/i,
  /googlesyndication|adsbygoogle|doubleclick|googletagservices/i,
  /cdn-cgi\/rum/i,
];

export interface ErrorLog {
  site: string[];
  noise: string[];
}

/** Gom lỗi JS + console.error của trang; lỗi "ồn" bên thứ ba tách riêng để báo cáo. */
export function watchErrors(page: Page): ErrorLog {
  const log: ErrorLog = { site: [], noise: [] };
  const push = (text: string) => (NOISE.some((re) => re.test(text)) ? log.noise : log.site).push(text);
  page.on("pageerror", (err) => push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const loc = msg.location().url ?? "";
    push(`console.error: ${msg.text()} ${loc}`.trim());
  });
  return log;
}

/** Ghi lỗi "ồn" vào báo cáo test (không làm fail). */
export async function reportNoise(testInfo: TestInfo, log: ErrorLog, label: string) {
  if (log.noise.length) {
    testInfo.annotations.push({ type: "noise", description: `${label}: ${log.noise.join(" | ")}` });
  }
}

/** Mốc giờ Việt Nam (UTC+7) dạng Date. */
export function vnTime(iso: string): Date {
  return new Date(`${iso}+07:00`);
}

/**
 * Chờ JS tải + React hydrate (nút có onClick). "networkidle" đôi khi không
 * bao giờ tới sau reload (Chromium giữ request prefetch RSC) → giới hạn 8 s.
 */
export async function settle(page: Page) {
  await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => {});
}
