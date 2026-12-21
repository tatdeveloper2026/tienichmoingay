import { adsTxtBody, parseAdClient } from "@/lib/ads";

// Built once at build time from NEXT_PUBLIC_ADSENSE_CLIENT. Without it the
// body is comment-only (valid, harmless ads.txt).
export const dynamic = "force-static";

export function GET() {
  return new Response(adsTxtBody(parseAdClient(process.env.NEXT_PUBLIC_ADSENSE_CLIENT)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
