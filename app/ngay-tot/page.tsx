import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { NgayTotTool } from "@/features/ngay-tot/NgayTotTool";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { NGAY_TOT_FAQ, NGAY_TOT_SEO } from "@/lib/seo/content";
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { NgayTotClusterLinks } from "@/features/ngay-tot/NgayTotClusterLinks";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.ngayTot!);

export default function NgayTotPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/ngay-tot", name: ROUTES.ngayTot!.title, description: ROUTES.ngayTot!.description, breadcrumbs: homeBreadcrumb("Ngày Tốt", "/ngay-tot"), application: true })} />
      <JsonLd data={faqJsonLd(NGAY_TOT_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Ngày Tốt", "/ngay-tot")} />
      <PageHero eyebrow="Lịch vạn niên Việt Nam" title="Xem Ngày Tốt" subtitle={<TodayText kind="ngayTotSubtitle" serverToday={today} />} />
      <NgayTotTool today={today} />
      <AdSlot slot="ngay-tot-after-tool" variant="in-content" className="mt-10" />
      <NgayTotClusterLinks />
      <RelatedTools currentPath="/ngay-tot" />
      <SeoContent title="Cách chọn ngày tốt theo lịch vạn niên" intro="Chọn ngày tốt là nét văn hóa lâu đời của người Việt khi khởi sự việc quan trọng. Trang này minh bạch cách chấm điểm để bạn tự cân nhắc thay vì tin mù quáng." blocks={NGAY_TOT_SEO} />
      <FaqSection faqs={NGAY_TOT_FAQ} />
      <Disclaimer />
    </>
  );
}
