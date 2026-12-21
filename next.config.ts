import type { NextConfig } from "next";
import { buildCsp, parseAdClient } from "./lib/ads";

const isProduction = process.env.NODE_ENV === "production";

// CSP lives in lib/ads.ts (strict while ads are off; AdSense hosts are
// added only when NEXT_PUBLIC_ADSENSE_CLIENT is a valid ca-pub id at build).
const contentSecurityPolicy = buildCsp({
  adsEnabled: Boolean(parseAdClient(process.env.NEXT_PUBLIC_ADSENSE_CLIENT)),
  isProduction,
});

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
