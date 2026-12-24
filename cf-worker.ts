/**
 * Lớp ngoài cùng trên Cloudflare, bọc worker do OpenNext sinh ra:
 * - www / http → https://domain chính (301)
 * - noindex mọi host không phải domain thật (workers.dev, bản dev) để Google không index bản thử
 * - cache HTML ở biên Cloudflare 10 phút (Cache API, miễn phí) — xem edgeCacheable()
 */
// @ts-expect-error — file do `opennextjs-cloudflare build` sinh ra
import handler from "./.open-next/worker.js";

const PROD_HOST = "tienichmoingay.com";

/**
 * 24/12: Worker free bị cắt CPU (503/1102) khi nhiều lượt dựng trang cùng lúc;
 * lượt bị cắt để lại promise "treo" trong isolate → các lượt sau cùng trang chờ mãi.
 * Cache ở biên: lượt lặp lại trong EDGE_TTL không chạy tới Next.js nữa.
 */
const EDGE_TTL = 600;

function edgeCacheable(request: Request, url: URL): boolean {
  if (request.method !== "GET") return false;
  // Điều hướng phía client (RSC), prefetch, lượt làm mới ISR nội bộ → luôn qua Next.
  if (request.headers.has("RSC") || request.headers.has("Next-Router-Prefetch")) return false;
  if (request.headers.has("x-prerender-revalidate") || request.headers.has("Range")) return false;
  if (url.searchParams.has("_rsc")) return false;
  if (url.pathname.startsWith("/_next/") || url.pathname.startsWith("/api/")) return false;
  return true;
}

interface Ctx {
  waitUntil(promise: Promise<unknown>): void;
}

interface Env {
  APP_ENV?: string;
  [key: string]: unknown;
}

const worker = {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === `www.${PROD_HOST}` || (url.hostname === PROD_HOST && url.protocol === "http:")) {
      url.hostname = PROD_HOST;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const useEdge = edgeCacheable(request, url);
    const cache = (caches as unknown as { default: Cache }).default;
    const cacheKey = new Request(url.toString(), { method: "GET" });
    let res: Response | undefined = useEdge ? await cache.match(cacheKey) : undefined;
    if (res) {
      res = new Response(res.body, res);
      res.headers.set("x-edge-cache", "HIT");
    } else {
      res = (await handler.fetch(request, env, ctx)) as Response;
      // Chỉ cache trang tĩnh/ISR của Next (có x-nextjs-cache), 200, không cookie.
      if (useEdge && res.status === 200 && res.headers.has("x-nextjs-cache") && !res.headers.has("Set-Cookie")) {
        const copy = new Response(res.clone().body, res);
        copy.headers.set("Cache-Control", `public, max-age=0, s-maxage=${EDGE_TTL}`);
        (ctx as Ctx).waitUntil(cache.put(cacheKey, copy));
        res = new Response(res.body, res);
        res.headers.set("x-edge-cache", "MISS");
      }
    }
    if (env.APP_ENV === "production" && url.hostname === PROD_HOST) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};

export default worker;
