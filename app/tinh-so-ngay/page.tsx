import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { TinhSoNgayTool } from "@/features/tinh-so-ngay/TinhSoNgayTool";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { TINH_SO_NGAY_FAQ, TINH_SO_NGAY_SEO } from "@/lib/seo/content";
import { DaysReference } from "@/features/tinh-so-ngay/DaysReference";
import { TodayText } from "@/features/lunar-calendar/TodayText";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.tinhSoNgay!);

export default function TinhSoNgayPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/tinh-so-ngay", name: ROUTES.tinhSoNgay!.title, description: ROUTES.tinhSoNgay!.description, breadcrumbs: homeBreadcrumb("Tính Số Ngày", "/tinh-so-ngay"), application: true })} />
      <JsonLd data={faqJsonLd(TINH_SO_NGAY_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Tính Số Ngày", "/tinh-so-ngay")} />
      <PageHero eyebrow="Tiện ích ngày tháng" title="Tính Số Ngày" subtitle={<TodayText kind="tinhSoNgaySubtitle" serverToday={today} />} />
      <TinhSoNgayTool today={today} />
      <AdSlot slot="tinh-so-ngay-after-tool" variant="in-content" className="mt-10" />
      <DaysReference />
      <RelatedTools currentPath="/tinh-so-ngay" />
      <SeoContent title="Ứng dụng của việc tính số ngày" intro="Từ đếm ngược sự kiện đến tính hạn hợp đồng, số ngày chính xác giúp tránh sai lệch do tháng 28–31 ngày." blocks={TINH_SO_NGAY_SEO} />
      <FaqSection faqs={TINH_SO_NGAY_FAQ} />
      <Disclaimer />
    </>
  );
}
