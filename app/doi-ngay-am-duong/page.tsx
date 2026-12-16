import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { DoiNgayTool } from "@/features/doi-ngay/DoiNgayTool";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { DOI_NGAY_FAQ, DOI_NGAY_SEO } from "@/lib/seo/content";
import { formatLunarLong, formatSolar } from "@/lib/calendar/format";
import { Card } from "@/components/ui/primitives";

export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.doiNgay!);

export default function DoiNgayPage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
  const yearInfo = calendarService.lunarYear(detail.lunar.year);
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/doi-ngay-am-duong", name: ROUTES.doiNgay!.title, description: ROUTES.doiNgay!.description, breadcrumbs: homeBreadcrumb("Đổi Ngày Âm Dương", "/doi-ngay-am-duong"), application: true })} />
      <JsonLd data={faqJsonLd(DOI_NGAY_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Đổi Ngày Âm Dương", "/doi-ngay-am-duong")} />
      <PageHero eyebrow="Tiện ích lịch" title="Đổi Ngày Âm Dương" subtitle={`Đổi ngày âm sang dương và dương sang âm chính xác, có xử lý tháng nhuận. Hôm nay ${formatSolar(today)} dương lịch là ${formatLunarLong(detail.lunar)}.`} />
      <DoiNgayTool today={today} />
      <div className="my-10"><AdSlot slot="doi-ngay-after-tool" variant="in-content" /></div>
      <section aria-labelledby="doi-ngay-table">
        <SectionHeading id="doi-ngay-table">Bảng mùng 1 — rằm năm {detail.lunar.year}</SectionHeading>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {yearInfo.months.map((month) => (
            <Card key={`${month.month}-${month.leap ? "leap" : "normal"}`} className="p-4 text-sm leading-6">
              <p className="font-bold">Tháng {month.month}{month.leap ? " nhuận" : ""} âm lịch</p>
              <p className="text-muted">Mùng 1: {formatSolar(month.firstSolar)} · Rằm: {formatSolar(month.fullMoonSolar)} · {month.days} ngày</p>
            </Card>
          ))}
        </div>
      </section>
      <RelatedTools currentPath="/doi-ngay-am-duong" />
      <SeoContent title="Đổi ngày âm dương chính xác" intro="Kết quả đổi ngày được tính bằng thuật toán thiên văn cho múi giờ Việt Nam, cùng lõi lịch với mọi công cụ trên website." blocks={DOI_NGAY_SEO} />
      <FaqSection faqs={DOI_NGAY_FAQ} />
      <Disclaimer />
    </>
  );
}
