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
import { diffDays } from "@/lib/calendar/lunar";
import { formatSolar } from "@/lib/calendar/format";

export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.tinhSoNgay!);

export default function TinhSoNgayPage() {
  const today = calendarService.today();
  const tet = calendarService.nextTet(today);
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/tinh-so-ngay", name: ROUTES.tinhSoNgay!.title, description: ROUTES.tinhSoNgay!.description, breadcrumbs: homeBreadcrumb("Tính Số Ngày", "/tinh-so-ngay"), application: true })} />
      <JsonLd data={faqJsonLd(TINH_SO_NGAY_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Tính Số Ngày", "/tinh-so-ngay")} />
      <PageHero eyebrow="Tiện ích ngày tháng" title="Tính Số Ngày" subtitle={`Đếm số ngày giữa hai mốc, cộng trừ ngày và đếm ngược sự kiện. Ví dụ từ hôm nay ${formatSolar(today)} đến Tết ${formatSolar(tet.date)} là ${diffDays(today, tet.date)} ngày.`} />
      <TinhSoNgayTool today={today} />
      <div className="my-10"><AdSlot slot="tinh-so-ngay-after-tool" variant="in-content" /></div>
      <RelatedTools currentPath="/tinh-so-ngay" />
      <SeoContent title="Ứng dụng của việc tính số ngày" intro="Từ đếm ngược sự kiện đến tính hạn hợp đồng, số ngày chính xác giúp tránh sai lệch do tháng 28–31 ngày." blocks={TINH_SO_NGAY_SEO} />
      <FaqSection faqs={TINH_SO_NGAY_FAQ} />
      <Disclaimer />
    </>
  );
}
