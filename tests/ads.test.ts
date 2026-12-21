import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  AD_SLOT_KEYS,
  adsTxtBody,
  buildCsp,
  parseAdClient,
  parseSlotIds,
} from "@/lib/ads";

function directive(csp: string, name: string): string {
  return csp.split("; ").find((d) => d.startsWith(`${name} `)) ?? "";
}

describe("AdSense config", () => {
  it("client id: chỉ nhận ca-pub-<số>", () => {
    expect(parseAdClient(undefined)).toBe("");
    expect(parseAdClient("")).toBe("");
    expect(parseAdClient("ca-pub-XXXXXXXXXXXXXXXX")).toBe("");
    expect(parseAdClient("pub-1234567890123456")).toBe("");
    expect(parseAdClient(" ca-pub-1234567890123456 ")).toBe("ca-pub-1234567890123456");
  });

  it("slot ids: chỉ key đã khai báo + id số", () => {
    expect(parseSlotIds("not json")).toEqual({});
    expect(parseSlotIds('["1"]')).toEqual({});
    expect(
      parseSlotIds('{"home-after-calendar":"123","ki-tu-after-tool":"abc","lich-am-2026-after-table":"9"}'),
    ).toEqual({ "home-after-calendar": "123" });
  });

  it("ads.txt: không có client → chỉ comment; có client → 1 dòng Google", () => {
    const off = adsTxtBody("");
    expect(off.split("\n").filter((l) => l && !l.startsWith("#"))).toEqual([]);
    expect(adsTxtBody("ca-pub-1234567890123456")).toContain(
      "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n",
    );
  });

  it("CSP tắt quảng cáo: chặt như cũ, chỉ thêm Cloudflare Web Analytics", () => {
    const csp = buildCsp({ adsEnabled: false, isProduction: true });
    expect(directive(csp, "script-src")).toBe(
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    );
    expect(directive(csp, "frame-src")).toBe("frame-src 'self'");
    expect(directive(csp, "img-src")).toBe("img-src 'self' data: blob:");
    expect(directive(csp, "connect-src")).toBe("connect-src 'self' https://cloudflareinsights.com");
    expect(csp).not.toContain("google");
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("CSP bật quảng cáo: mở domain AdSense, giữ 'self' trong frame-src", () => {
    const csp = buildCsp({ adsEnabled: true, isProduction: true });
    const script = directive(csp, "script-src");
    for (const host of [
      "https://pagead2.googlesyndication.com",
      "https://adservice.google.com.vn",
      "https://www.googletagservices.com",
      "https://*.googleadservices.com",
      "https://*.adtrafficquality.google",
      "https://fundingchoicesmessages.google.com",
      "https://static.cloudflareinsights.com",
    ]) {
      expect(script).toContain(host);
    }
    expect(directive(csp, "frame-src")).toContain("'self'");
    expect(directive(csp, "connect-src")).toContain("https://cloudflareinsights.com");
    expect(csp).not.toContain("unsafe-eval");
  });

  it("mọi <AdSlot slot=…> trong code đều nằm trong AD_SLOT_KEYS và không có key động", () => {
    const root = path.resolve(import.meta.dirname, "..");
    const used = new Set<string>();
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.tsx$/.test(name)) {
          const src = readFileSync(full, "utf8");
          expect(src, full).not.toMatch(/<AdSlot[^>]*slot=\{/);
          for (const m of src.matchAll(/<AdSlot[^>]*slot="([^"]+)"/g)) used.add(m[1]!);
        }
      }
    };
    for (const dir of ["app", "features", "components"]) walk(path.join(root, dir));
    expect([...used].sort()).toEqual([...AD_SLOT_KEYS].sort());
  });
});
