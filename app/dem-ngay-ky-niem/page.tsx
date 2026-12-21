import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  Disclaimer,
  FaqSection,
  PageHero,
  RelatedTools,
  SeoContent,
} from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { DemNgayKyNiemTool } from "@/features/dem-ngay-ky-niem/DemNgayKyNiemTool";
import { calendarService } from "@/lib/services/calendar-service";
import { KY_NIEM_FAQ, KY_NIEM_SEO } from "@/lib/seo/content";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { AnniversaryReference } from "@/features/dem-ngay-ky-niem/AnniversaryReference";
import { TodayText } from "@/features/lunar-calendar/TodayText";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.demNgayKyNiem!);

export default function DemNgayKyNiemPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/dem-ngay-ky-niem",
          name: ROUTES.demNgayKyNiem!.title,
          description: ROUTES.demNgayKyNiem!.description,
          breadcrumbs: homeBreadcrumb("Đếm Ngày Kỷ Niệm", "/dem-ngay-ky-niem"),
          application: true,
        })}
      />
      <JsonLd data={faqJsonLd(KY_NIEM_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Đếm Ngày Kỷ Niệm", "/dem-ngay-ky-niem")} />
      <PageHero
        eyebrow="Tiện ích ngày tháng"
        title="Đếm Ngày Kỷ Niệm"
        subtitle={<TodayText kind="kyNiemSubtitle" serverToday={today} />}
      />
      <DemNgayKyNiemTool today={today} />
      <AdSlot slot="ky-niem-in-content" variant="in-content" className="mt-10" />
      <AnniversaryReference />
      <RelatedTools currentPath="/dem-ngay-ky-niem" />
      <SeoContent
        title="Mốc kỷ niệm 100, 365 và 1000 ngày"
        intro="Các mốc tròn ngày là dịp nhiều cặp đôi và gia đình chọn để kỷ niệm bên cạnh ngày kỷ niệm hằng năm."
        blocks={KY_NIEM_SEO}
      />
      <FaqSection faqs={KY_NIEM_FAQ} />
      <AdSlot slot="ky-niem-bottom" variant="bottom" className="mt-10" />
      <Disclaimer />
    </>
  );
}
