import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { CanChiTool } from "@/features/tra-cuu-can-chi/CanChiTool";
import { calendarService } from "@/lib/services/calendar-service";
import { currentHourInVietnam } from "@/lib/calendar/lunar";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { CAN_CHI_FAQ, CAN_CHI_SEO } from "@/lib/seo/content";
import { TodayText } from "@/features/lunar-calendar/TodayText";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.traCuuCanChi!);

export default function TraCuuCanChiPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/tra-cuu-can-chi", name: ROUTES.traCuuCanChi!.title, description: ROUTES.traCuuCanChi!.description, breadcrumbs: homeBreadcrumb("Tra Cứu Can Chi", "/tra-cuu-can-chi"), application: true })} />
      <JsonLd data={faqJsonLd(CAN_CHI_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Tra Cứu Can Chi", "/tra-cuu-can-chi")} />
      <PageHero eyebrow="Lịch vạn niên Việt Nam" title="Tra Cứu Can Chi" subtitle={<TodayText kind="canChiSubtitle" serverToday={today} />} />
      <CanChiTool today={today} currentHour={currentHourInVietnam()} />
      <AdSlot slot="can-chi-after-tool" variant="in-content" className="mt-10" />
      <RelatedTools currentPath="/tra-cuu-can-chi" />
      <SeoContent title="Hệ thống Can Chi trong lịch vạn niên" intro="Can Chi là cách gọi tên thời gian đặc trưng của văn hóa Á Đông, vẫn hiện diện trong lịch Việt Nam hôm nay." blocks={CAN_CHI_SEO} />
      <FaqSection faqs={CAN_CHI_FAQ} />
      <Disclaimer />
    </>
  );
}
