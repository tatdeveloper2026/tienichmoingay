import { describe, expect, it } from "vitest";
import { webPageJsonLd } from "@/lib/seo/jsonld";

const home = { name: "Trang chủ", path: "/" };
const build = (path: string, breadcrumbs: Array<{ name: string; path: string }>) =>
  webPageJsonLd({ path, name: "x", description: "y", breadcrumbs })["@graph"] as Array<Record<string, unknown>>;

describe("webPageJsonLd breadcrumb", () => {
  it("trang chủ: không có BreadcrumbList và không trỏ tới breadcrumb không tồn tại", () => {
    const graph = build("/", [home]);
    expect(graph).toHaveLength(1);
    expect(graph[0]).not.toHaveProperty("breadcrumb");
  });

  it("trang con: tham chiếu khớp @id của BreadcrumbList có đủ mục", () => {
    const [page, crumbs] = build("/lich-am", [home, { name: "Lịch âm", path: "/lich-am" }]);
    expect(page?.breadcrumb).toEqual({ "@id": crumbs?.["@id"] });
    expect(crumbs?.itemListElement).toHaveLength(2);
  });
});
