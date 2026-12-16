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
import { TinhTuoiTool } from "@/features/tinh-tuoi/TinhTuoiTool";
import { calendarService } from "@/lib/services/calendar-service";
import { TINH_TUOI_FAQ, TINH_TUOI_SEO } from "@/lib/seo/content";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";

export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.tinhTuoi!);

export default function TinhTuoiPage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/tinh-tuoi",
          name: ROUTES.tinhTuoi!.title,
          description: ROUTES.tinhTuoi!.description,
          breadcrumbs: homeBreadcrumb("Tính Tuổi", "/tinh-tuoi"),
          application: true,
        })}
      />
      <JsonLd data={faqJsonLd(TINH_TUOI_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Tính Tuổi", "/tinh-tuoi")} />
      <PageHero
        eyebrow="Tiện ích ngày tháng"
        title="Tính Tuổi"
        subtitle={`Tính tuổi dương, tuổi mụ, Can Chi và mệnh nạp âm theo ngày sinh. Năm âm lịch hiện tại là ${detail.yearCanChi.label}, người sinh năm nay thuộc mệnh tham khảo theo bảng 60 hoa giáp.`}
      />
      <TinhTuoiTool today={today} />
      <div className="my-10">
        <AdSlot slot="tinh-tuoi-in-content" variant="in-content" />
      </div>
      <RelatedTools currentPath="/tinh-tuoi" />
      <SeoContent
        title="Cách tính tuổi dương, tuổi mụ và Can Chi năm sinh"
        intro="Ba cách tính tuổi phổ biến ở Việt Nam cho kết quả khác nhau; hiểu đúng từng cách giúp bạn dùng đúng ngữ cảnh giấy tờ, cúng lễ và xem tuổi tham khảo."
        blocks={TINH_TUOI_SEO}
      />
      <FaqSection faqs={TINH_TUOI_FAQ} />
      <div className="mt-10">
        <AdSlot slot="tinh-tuoi-bottom" variant="bottom" />
      </div>
      <Disclaimer />
    </>
  );
}
