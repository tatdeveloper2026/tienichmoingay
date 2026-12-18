import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KiTuPageView } from "@/features/ki-tu-dac-biet/KiTuPageView";
import { PUBLISHED_TOOL_PAGES, getToolPage } from "@/lib/ki-tu/pages";
import { kiTuMetadata } from "@/lib/ki-tu/seo";

// Nội dung tĩnh → dựng sẵn mọi trang lúc build; slug lạ trả 404, không render ở Worker.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLISHED_TOOL_PAGES.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = slug ? getToolPage(slug) : undefined;
  return page ? kiTuMetadata(page) : {};
}

export default async function KiTuToolPage({ params }: Props) {
  const { slug } = await params;
  const page = slug ? getToolPage(slug) : undefined;
  if (!page) notFound();
  return <KiTuPageView page={page} />;
}
