import { BATCH3_PAGES } from "./tool-pages/batch3";
import { GAME_PAGES } from "./tool-pages/game";
import { GAME_MORE_PAGES } from "./tool-pages/game-more";
import { SOCIAL_MORE_PAGES } from "./tool-pages/social-more";
import { SOCIAL_PAGES } from "./tool-pages/social";
import type { ToolPage } from "./types";

/**
 * Cụm 1: kí tự đặc biệt. Trang published:false → không vào sitemap, route 404.
 * Quy tắc AdSense/SEO: mỗi trang có danh sách RIÊNG (≥ 40 mẫu) và hướng dẫn riêng (test chặn).
 */
export const TOOL_PAGES: ToolPage[] = [...SOCIAL_PAGES, ...GAME_PAGES, ...GAME_MORE_PAGES, ...SOCIAL_MORE_PAGES, ...BATCH3_PAGES];

export const TOOL_BASE = "/ki-tu-dac-biet";

export function toolPath(slug: string): string {
  return slug ? `${TOOL_BASE}/${slug}` : TOOL_BASE;
}

export function getToolPage(slug: string): ToolPage | undefined {
  return TOOL_PAGES.find((p) => p.slug === slug && p.published);
}

export const PUBLISHED_TOOL_PAGES = TOOL_PAGES.filter((p) => p.published);
