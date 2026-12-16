import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  Disclaimer,
  FaqSection,
  PageHero,
  RelatedTools,
  SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { YearCalendar } from "@/features/lunar-calendar/YearCalendar";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { formatSolar } from "@/lib/calendar/format";
import { Card } from "@/components/ui/primitives";

// Current-year view; ISR so the year rolls over automatically.
export const revalidate = 3600;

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
  const terms = calendarService.solarTerms(today.year);
  const lunarYear = calendarService.lunarYear(calendarService.todayDetail().lunar.year);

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
        subtitle={`Lịch âm dương cả năm ${today.year}, chạm vào ngày để xem Can Chi và giờ hoàng đạo. Năm âm hiện tại là ${lunarYear.canChi.label}, Tết ${formatSolar(lunarYear.tet)}${lunarYear.leapMonth ? `, nhuận tháng ${lunarYear.leapMonth}` : ""}.`}
      />

      <YearCalendar initialYear={today.year} today={today} />

      <div className="my-10">
        <AdSlot slot="lich-van-nien-after-calendar" variant="in-content" />
      </div>

      <section aria-labelledby="solar-terms">
        <SectionHeading id="solar-terms">24 tiết khí năm {today.year}</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Ngày bắt đầu mỗi tiết khí theo giờ Việt Nam, tính từ kinh độ biểu
          kiến của Mặt Trời.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((term) => (
            <Card key={term.name} className="flex items-center justify-between px-5 py-3.5">
              <span className="font-semibold">{term.name}</span>
              <span className="text-sm text-muted">{formatSolar(term.date)}</span>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-sm">
          <Link
            href={`/lich-am/${lunarYear.year}`}
            className="font-semibold text-primary"
          >
            Xem lịch âm năm {lunarYear.year} ({lunarYear.canChi.label}) →
          </Link>
        </p>
      </section>

      <RelatedTools currentPath="/lich-van-nien" />
      <SeoContent
        title="Lịch vạn niên và cách sử dụng"
        intro="Lịch vạn niên là cuốn lịch tổng hợp âm dương, Can Chi, tiết khí và giờ hoàng đạo cho cả năm, gắn liền với sinh hoạt nông nghiệp và lễ tục của người Việt."
        blocks={[
          {
            heading: "Đọc lịch vạn niên như thế nào?",
            paragraphs: [
              "Mỗi ô ngày hiển thị ngày dương, ngày âm nhỏ, Can Chi của ngày và tên lễ/sự kiện khi có; mùng 1 ghi kèm tháng âm, ngày rằm được ghi nhãn. Chấm xanh ngọc là ngày hoàng đạo và chấm xám là ngày hắc đạo theo điểm trực việc chung, mang tính tham khảo. Bấm vào ngày bất kỳ để xem Can Chi ngày, tháng, năm, trực, tiết khí và giờ hoàng đạo của ngày đó.",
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
