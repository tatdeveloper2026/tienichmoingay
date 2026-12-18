import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  Disclaimer,
  FaqSection,
  PageHero,
  RelatedTools,
  SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { YearCalendar } from "@/features/lunar-calendar/YearCalendar";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { SolarTermsSection } from "@/features/lunar-calendar/SolarTermsSection";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;

export const metadata: Metadata = buildMetadata(ROUTES.lichVanNien!);

const FAQS = [
  {
    question: "Lịch vạn niên khác lịch âm theo tháng như thế nào?",
    answer:
      "Lịch vạn niên trình bày trọn một năm âm dương cùng Can Chi, tiết khí và giờ hoàng đạo từng ngày, phù hợp để nhìn tổng thể và lên kế hoạch dài hạn. Lịch âm theo tháng tập trung vào một tháng với chi tiết từng ngày.",
  },
  {
    question: "24 tiết khí là gì?",
    answer:
      "Tiết khí chia năm theo vị trí biểu kiến của Mặt Trời thành 24 mốc, mỗi mốc cách nhau 15 độ kinh độ hoàng đạo, từ Lập Xuân đến Đại Hàn. Tiết khí phản ánh mùa vụ và thời tiết, khác với tháng âm lịch bám theo Mặt Trăng.",
  },
  {
    question: "Tra cứu lịch vạn niên được những năm nào?",
    answer:
      "Từ năm 1900 đến 2100 bằng nút chuyển năm hoặc ô chọn năm. Trang Lịch Âm Theo Năm tổng hợp riêng từng năm âm lịch với bảng tháng, ngày Tết và tháng nhuận.",
  },
];

export default function LichVanNienPage() {
  const today = calendarService.today();

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/lich-van-nien",
          name: ROUTES.lichVanNien!.title,
          description: ROUTES.lichVanNien!.description,
          breadcrumbs: homeBreadcrumb("Lịch Vạn Niên", "/lich-van-nien"),
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <Breadcrumb items={homeBreadcrumb("Lịch Vạn Niên", "/lich-van-nien")} />
      <PageHero
        eyebrow="Lịch vạn niên Việt Nam"
        title="Lịch Vạn Niên"
        subtitle={<TodayText kind="vanNienSubtitle" serverToday={today} />}
      />

      <YearCalendar initialYear={today.year} today={today} />

      <AdSlot slot="lich-van-nien-after-calendar" variant="in-content" className="mt-10" />

      <SolarTermsSection serverToday={today} />

      <RelatedTools currentPath="/lich-van-nien" />
      <SeoContent
        title="Lịch vạn niên và cách sử dụng"
        intro="Lịch vạn niên là cuốn lịch tổng hợp âm dương, Can Chi, tiết khí và giờ hoàng đạo cho cả năm, gắn liền với sinh hoạt nông nghiệp và lễ tục của người Việt."
        blocks={[
          {
            heading: "Đọc lịch vạn niên như thế nào?",
            paragraphs: [
              "Mỗi ô ngày hiển thị ngày dương, ngày âm nhỏ, Can Chi của ngày và tên lễ/sự kiện khi có; mùng 1 ghi kèm tháng âm, ngày rằm được ghi nhãn. Chấm xanh ngọc là ngày hoàng đạo và chấm xám là ngày hắc đạo theo 12 thần trực nhật (Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang, Ngọc Đường, Tư Mệnh là hoàng đạo), mang tính tham khảo. Bấm vào ngày bất kỳ để xem Can Chi ngày, tháng, năm, trực, tiết khí và giờ hoàng đạo của ngày đó.",
            ],
          },
          {
            heading: "Tiết khí và mùa vụ",
            paragraphs: [
              "24 tiết khí chia đều chu kỳ Mặt Trời nên ngày bắt đầu mỗi tiết khí gần như cố định theo dương lịch, lệch tối đa một ngày giữa các năm. Đây là căn cứ truyền thống để tính mùa vụ, khác với tháng âm lịch thay đổi theo Mặt Trăng.",
            ],
          },
        ]}
      />
      <FaqSection faqs={FAQS} />
      <Disclaimer />
    </>
  );
}
