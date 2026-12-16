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
import { formatSolar } from "@/lib/calendar/format";

// Upcoming good days depend on "today": ISR every hour.
export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.ngayTot!);

export default function NgayTotPage() {
  const today = calendarService.today();
  const initialCount = calendarService.upcomingGoodDays("cuoi-hoi", 60).length;
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/ngay-tot", name: ROUTES.ngayTot!.title, description: ROUTES.ngayTot!.description, breadcrumbs: homeBreadcrumb("Ngày Tốt", "/ngay-tot"), application: true })} />
      <JsonLd data={faqJsonLd(NGAY_TOT_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Ngày Tốt", "/ngay-tot")} />
      <PageHero eyebrow="Lịch vạn niên Việt Nam" title="Xem Ngày Tốt" subtitle={`Ngày tốt sắp tới cho cưới hỏi, khai trương, động thổ, xuất hành và ký kết, tính từ hôm nay ${formatSolar(today)} kèm giờ hoàng đạo. Hiện có ${initialCount} ngày tốt cưới hỏi trong 60 ngày tới.`} />
      <NgayTotTool />
      <div className="my-10"><AdSlot slot="ngay-tot-after-tool" variant="in-content" /></div>
      <RelatedTools currentPath="/ngay-tot" />
      <SeoContent title="Cách chọn ngày tốt theo lịch vạn niên" intro="Chọn ngày tốt là nét văn hóa lâu đời của người Việt khi khởi sự việc quan trọng. Trang này minh bạch cách chấm điểm để bạn tự cân nhắc thay vì tin mù quáng." blocks={NGAY_TOT_SEO} />
      <FaqSection faqs={NGAY_TOT_FAQ} />
      <Disclaimer />
    </>
  );
}
