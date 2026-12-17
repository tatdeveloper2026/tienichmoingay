import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Content Security Policy.
 *
 * - Scripts/styles: Next.js injects inline bootstrap scripts and critical
 *   styles, so 'unsafe-inline' is required unless a nonce-based CSP is
 *   wired through middleware. No 'unsafe-eval' is allowed.
 * - Images/fonts are self-hosted (brand assets in public/, next/font).
 * - Setting NEXT_PUBLIC_ADSENSE_CLIENT (build time) widens script-src /
 *   frame-src / img-src / connect-src for Google ad domains below.
 *   Re-check against Google's current CSP guidance before enabling.
 * - Cloudflare Web Analytics: the zone auto-injects the beacon script
 *   (static.cloudflareinsights.com) which POSTs to cloudflareinsights.com.
 */
const CF_ANALYTICS_SCRIPT = " https://static.cloudflareinsights.com";
const CF_ANALYTICS_CONNECT = " https://cloudflareinsights.com";
const adsEnabled = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);
const AD_SCRIPT_SRC = adsEnabled
  ? " https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.google.com https://*.doubleclick.net https://*.gstatic.com https://*.adtrafficquality.google"
  : "";
const AD_FRAME_SRC = adsEnabled
  ? "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google"
  : "frame-src 'self'";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' mailto:",
  `script-src 'self' 'unsafe-inline'${CF_ANALYTICS_SCRIPT}${AD_SCRIPT_SRC}`,
  AD_FRAME_SRC,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${adsEnabled ? " https:" : ""}`,
  "font-src 'self'",
  `connect-src 'self'${CF_ANALYTICS_CONNECT}${AD_SCRIPT_SRC}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  ...(isProduction ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Canonical URL convention: no trailing slash except the homepage.
  trailingSlash: false,
  images: {
    // /_next/image does not resize on Cloudflare Workers (it returned the
    // full original for every width). Images in public/images are
    // pre-resized (<= 1200px) instead.
    unoptimized: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
