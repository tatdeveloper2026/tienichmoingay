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

export const revalidate = 1800;
export const metadata: Metadata = buildMetadata(ROUTES.traCuuCanChi!);

export default function TraCuuCanChiPage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/tra-cuu-can-chi", name: ROUTES.traCuuCanChi!.title, description: ROUTES.traCuuCanChi!.description, breadcrumbs: homeBreadcrumb("Tra Cứu Can Chi", "/tra-cuu-can-chi"), application: true })} />
      <JsonLd data={faqJsonLd(CAN_CHI_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Tra Cứu Can Chi", "/tra-cuu-can-chi")} />
      <PageHero eyebrow="Lịch vạn niên Việt Nam" title="Tra Cứu Can Chi" subtitle={`Hôm nay là ngày ${detail.dayCanChi.label}, tháng ${detail.monthCanChi.label}, năm ${detail.yearCanChi.label}. Tra Can Chi theo ngày, giờ, năm sinh và bảng 60 hoa giáp.`} />
      <CanChiTool today={today} currentHour={currentHourInVietnam()} />
      <div className="my-10"><AdSlot slot="can-chi-after-tool" variant="in-content" /></div>
      <RelatedTools currentPath="/tra-cuu-can-chi" />
      <SeoContent title="Hệ thống Can Chi trong lịch vạn niên" intro="Can Chi là cách gọi tên thời gian đặc trưng của văn hóa Á Đông, vẫn hiện diện trong lịch Việt Nam hôm nay." blocks={CAN_CHI_SEO} />
      <FaqSection faqs={CAN_CHI_FAQ} />
      <Disclaimer />
    </>
  );
}
