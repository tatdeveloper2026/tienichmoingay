import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KiTuPageView } from "@/features/ki-tu-dac-biet/KiTuPageView";
import { getToolPage } from "@/lib/ki-tu/pages";
import { kiTuMetadata } from "@/lib/ki-tu/seo";

// Nội dung tĩnh, không đổi theo ngày → dựng sẵn lúc build (0 CPU Worker, 0 ghi KV).
export const dynamic = "force-static";

const page = getToolPage("");

export const metadata: Metadata = page ? kiTuMetadata(page) : {};

export default function KiTuHubPage() {
  if (!page) notFound();
  return <KiTuPageView page={page} />;
}
