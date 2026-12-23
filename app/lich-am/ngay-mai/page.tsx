import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonLinkClass } from "@/components/ui/primitives";
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { TomorrowView } from "@/features/lunar-calendar/TomorrowView";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";

// Giống trang chủ: HTML server gần đúng (3h), trình duyệt tự tính "ngày mai".
export const revalidate = 10800;

const route = ROUTES.lichAmNgayMai!;
export const metadata: Metadata = buildMetadata(route);

const FAQS = [
  {
    question: "Ngày mai là ngày bao nhiêu âm lịch?",
    answer:
      "Trang này tự tính ngày mai theo giờ Việt Nam (UTC+7) ngay trên máy bạn, nên luôn hiện đúng ngày âm lịch, Can Chi, thứ trong tuần của ngày mai, kể cả khi mở trang sát nửa đêm.",
  },
  {
    question: "Ngày mai tốt hay xấu được tính thế nào?",
    answer:
      "Ngày tốt là ngày hoàng đạo (do một trong 6 thần tốt trực nhật) và có trực đạt từ 70 điểm cho việc chung. Ngày hắc đạo được ghi là xấu. Mỗi việc (cưới hỏi, khai trương, động thổ, xuất hành, ký kết) có cách chấm riêng theo trực. Đây là thông tin tham khảo theo lịch vạn niên.",
  },
  {
    question: "Muốn xem một ngày khác thì làm sao?",
    answer:
      "Bấm nút ngày trước/ngày sau trong thẻ kết quả, hoặc mở lịch âm theo tháng rồi chọn ngày. Đổi một ngày bất kỳ giữa âm và dương lịch có ở trang Đổi ngày âm dương.",
  },
];

export default function LichAmNgayMaiPage() {
  const today = calendarService.today();
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Lịch Âm", path: "/lich-am" },
    { name: "Ngày mai", path: route.path },
  ];
  return (
    <>
      <JsonLd
        data={webPageJsonLd({ path: route.path, name: route.title, description: route.description, breadcrumbs })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <Breadcrumb items={breadcrumbs} />
      <PageHero
        eyebrow="Lịch vạn niên Việt Nam"
        title="Lịch Âm Ngày Mai"
        subtitle={<TodayText kind="tomorrowSubtitle" serverToday={today} />}
      />
      <TomorrowView serverToday={today} />
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/" className={buttonLinkClass("secondary")}>
          Lịch âm hôm nay
        </Link>
        <Link href="/lich-am" className={buttonLinkClass("ghost")}>
          Lịch âm tháng này
        </Link>
      </div>
      <RelatedTools currentPath={route.path} />
      <FaqSection faqs={FAQS} />
      <Disclaimer />
    </>
  );
}
