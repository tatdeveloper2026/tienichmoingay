/**
 * Lớp ngoài cùng trên Cloudflare, bọc worker do OpenNext sinh ra:
 * - www / http → https://domain chính (301)
 * - noindex mọi host không phải domain thật (workers.dev, bản dev) để Google không index bản thử
 */
// @ts-expect-error — file do `opennextjs-cloudflare build` sinh ra
import handler from "./.open-next/worker.js";

const PROD_HOST = "tienichmoingay.com";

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
    const res: Response = await handler.fetch(request, env, ctx);
    if (env.APP_ENV === "production" && url.hostname === PROD_HOST) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    return out;
  },
};

export default worker;
