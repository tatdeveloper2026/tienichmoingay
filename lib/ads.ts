/**
 * AdSense config — pure helpers shared by AdSlot, layout, /ads.txt and
 * next.config.ts (CSP). Everything is inert until NEXT_PUBLIC_ADSENSE_CLIENT
 * is set at BUILD time (Next inlines NEXT_PUBLIC_* into the bundle).
 *
 *   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-1234567890123456
 *   NEXT_PUBLIC_ADSENSE_SLOTS={"home-after-calendar":"1234567890","ki-tu-after-tool":"2345678901"}
 *
 * Keys of NEXT_PUBLIC_ADSENSE_SLOTS must be one of AD_SLOT_KEYS; values are
 * the numeric "data-ad-slot" ids from the AdSense dashboard. A key without
 * an id renders nothing.
 */

/** Every ad position on the site. One key = one AdSense ad unit (shared by all pages that use it). */
export const AD_SLOT_KEYS = [
  // Trang chủ
  "home-after-calendar",
  // /lich-am (tháng này)
  "lich-am-after-calendar",
  "lich-am-sidebar", // chỉ desktop ≥ lg
  "lich-am-in-seo",
  "lich-am-bottom",
  // /lich-am/[year] — 1 key cho mọi năm
  "lich-am-year-after-table",
  // Công cụ lịch
  "lich-van-nien-after-calendar",
  "doi-ngay-after-tool",
  "ngay-tot-after-tool",
  "ngay-ram-after-list",
  "can-chi-after-tool",
  "tinh-so-ngay-after-tool",
  "tinh-tuoi-in-content",
  "tinh-tuoi-bottom",
  "ky-niem-in-content",
  "ky-niem-bottom",
  "dem-nguoc-tet-after-countdown",
  "ngay-le-in-content",
  "ngay-le-bottom",
  // /tien-ich
  "tien-ich-after-tools",
  "tien-ich-bottom",
  // /ki-tu-dac-biet + 20 trang con — 1 key chung
  "ki-tu-after-tool",
] as const;

export type AdSlotKey = (typeof AD_SLOT_KEYS)[number];

const CLIENT_RE = /^ca-pub-\d{10,20}$/;

/** Normalised client id ("ca-pub-…") or "" when unset/malformed (ads stay off). */
export function parseAdClient(raw: string | undefined): string {
  const value = (raw ?? "").trim();
  return CLIENT_RE.test(value) ? value : "";
}

export function parseSlotIds(raw: string | undefined): Partial<Record<AdSlotKey, string>> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const known = new Set<string>(AD_SLOT_KEYS);
    return Object.fromEntries(
      Object.entries(parsed).filter(
        (entry): entry is [AdSlotKey, string] =>
          known.has(entry[0]) && typeof entry[1] === "string" && /^\d+$/.test(entry[1]),
      ),
    );
  } catch {
    // Malformed env: treat as "no slots configured".
    return {};
  }
}

/** Body of /ads.txt. Without a valid client it is comment-only (harmless). */
export function adsTxtBody(client: string): string {
  const header = "# tienichmoingay.com — ads.txt\n";
  if (!client) {
    return `${header}# Chưa bật quảng cáo (NEXT_PUBLIC_ADSENSE_CLIENT chưa đặt lúc build).\n`;
  }
  const publisherId = client.replace(/^ca-/, "");
  return `${header}google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;
}

/**
 * Hosts AdSense loads scripts from. Google documents only a strict
 * (nonce + 'strict-dynamic') CSP for its ad tags and warns that the
 * domain list changes; a nonce needs per-request rendering, which would
 * defeat ISR/static caching here, so we use an allowlist and check the
 * browser console after enabling (see docs/HANDOFF.md).
 */
export const AD_SCRIPT_HOSTS = [
  "https://pagead2.googlesyndication.com",
  "https://tpc.googlesyndication.com",
  "https://*.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://*.g.doubleclick.net",
  "https://*.doubleclick.net",
  "https://www.google.com",
  "https://*.google.com",
  "https://adservice.google.com",
  "https://adservice.google.com.vn",
  "https://*.gstatic.com",
  "https://www.googletagservices.com",
  "https://*.googleadservices.com",
  "https://*.adtrafficquality.google",
  "https://fundingchoicesmessages.google.com",
] as const;

const CF_ANALYTICS_SCRIPT = "https://static.cloudflareinsights.com";
const CF_ANALYTICS_CONNECT = "https://cloudflareinsights.com";

/**
 * Content Security Policy.
 * - Next.js injects inline bootstrap scripts/styles → 'unsafe-inline'
 *   (no nonce middleware). Never 'unsafe-eval'.
 * - Cloudflare Web Analytics beacon is always allowed.
 * - adsEnabled widens script-src to AD_SCRIPT_HOSTS; frames/images/beacons
 *   of ads come from many rotating hosts (creatives, ad tech partners), so
 *   frame-src / img-src / connect-src allow any https: origin — those
 *   cannot run script in our origin.
 */
export function buildCsp({
  adsEnabled,
  isProduction,
}: {
  adsEnabled: boolean;
  isProduction: boolean;
}): string {
  const adScripts = adsEnabled ? ` ${AD_SCRIPT_HOSTS.join(" ")}` : "";
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' mailto:",
    `script-src 'self' 'unsafe-inline' ${CF_ANALYTICS_SCRIPT}${adScripts}`,
    adsEnabled ? "frame-src 'self' https:" : "frame-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${adsEnabled ? " https:" : ""}`,
    "font-src 'self'",
    adsEnabled
      ? `connect-src 'self' ${CF_ANALYTICS_CONNECT} https:`
      : `connect-src 'self' ${CF_ANALYTICS_CONNECT}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    ...(isProduction ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
