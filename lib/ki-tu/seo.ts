import type { Metadata } from "next";
import type { BreadcrumbItem } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/site";
import type { ToolInfo } from "@/lib/seo/tools";
import { TOOL_BASE, toolPath } from "./pages";
import type { ToolPage } from "./types";

/** Tên mục trụ trong breadcrumb / nav. */
export const HUB_NAME = "Kí tự đặc biệt";

export function kiTuBreadcrumb(page: ToolPage): BreadcrumbItem[] {
  const crumbs: BreadcrumbItem[] = [
    { name: "Trang chủ", path: "/" },
    { name: HUB_NAME, path: TOOL_BASE },
  ];
  if (page.slug) crumbs.push({ name: page.h1, path: toolPath(page.slug) });
  return crumbs;
}

export function kiTuMetadata(page: ToolPage): Metadata {
  return buildMetadata({
    path: toolPath(page.slug),
    title: page.metaTitle,
    description: page.metaDescription,
    lastModified: page.lastmod,
    inSitemap: page.published,
    priority: page.slug ? 0.7 : 0.8,
    changeFrequency: "monthly",
  });
}

/** Thẻ công cụ (ToolCard) cho 1 trang trong cụm. */
export function kiTuToolInfo(page: ToolPage): ToolInfo {
  return {
    path: toolPath(page.slug),
    name: page.h1,
    shortName: page.h1,
    description: page.metaDescription,
    icon: "type",
    keywords: page.keyword,
  };
}
