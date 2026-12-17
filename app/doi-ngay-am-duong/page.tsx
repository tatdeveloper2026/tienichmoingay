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
import { formatSolar } from "@/lib/calendar/format";
import { Card } from "@/components/ui/primitives";
import { TodayText } from "@/features/lunar-calendar/TodayText";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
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
      <PageHero eyebrow="Tiện ích lịch" title="Đổi Ngày Âm Dương" subtitle={<TodayText kind="doiNgaySubtitle" serverToday={today} />} />
      <DoiNgayTool today={today} />
      <AdSlot slot="doi-ngay-after-tool" variant="in-content" className="mt-10" />
      <section aria-labelledby="doi-ngay-table" className="mt-10">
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
