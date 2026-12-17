import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { RamMung1List } from "@/features/lunar-calendar/RamMung1List";
import { TodayText } from "@/features/lunar-calendar/TodayText";

// "Today" text and tool state are recomputed on the client from the real
// Vietnam date (TodayText, useVietnamToday), so a stale ISR page stays
// correct. 6h keeps KV writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.ngayRam!);

const FAQS = [
  { question: "Ngày rằm là ngày nào trong tháng âm lịch?", answer: "Rằm là ngày 15 âm lịch, thời điểm trăng tròn. Mùng 1 là ngày đầu tháng âm lịch, thời điểm trăng non." },
  { question: "Vì sao rằm và mùng 1 mỗi tháng rơi vào ngày dương khác nhau?", answer: "Tháng âm lịch dài 29 hoặc 30 ngày, ngắn hơn tháng dương lịch trung bình, nên các mốc âm lịch lùi dần so với dương lịch và được tháng nhuận bù lại theo chu kỳ." },
];

export default function NgayRamPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/ngay-ram-mung-1", name: ROUTES.ngayRam!.title, description: ROUTES.ngayRam!.description, breadcrumbs: homeBreadcrumb("Ngày Rằm & Mùng 1", "/ngay-ram-mung-1") })} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <Breadcrumb items={homeBreadcrumb("Ngày Rằm & Mùng 1", "/ngay-ram-mung-1")} />
      <PageHero eyebrow="Lịch âm Việt Nam" title="Ngày Rằm Và Mùng 1" subtitle={<TodayText kind="ramSubtitle" serverToday={today} />} />
      <section aria-labelledby="ram-list">
        <SectionHeading id="ram-list">12 mốc rằm — mùng 1 sắp tới</SectionHeading>
        <RamMung1List serverToday={today} />
      </section>
      <AdSlot slot="ngay-ram-after-list" variant="in-content" className="mt-10" />
      <RelatedTools currentPath="/ngay-ram-mung-1" />
      <SeoContent title="Ý nghĩa rằm và mùng 1" intro="Rằm và mùng 1 là hai mốc sinh hoạt tâm linh đều đặn nhất trong đời sống người Việt." blocks={[{ heading: "Cúng rằm, mùng 1 và ăn chay", paragraphs: ["Nhiều gia đình thắp hương, cúng chay hoặc ăn chay vào rằm và mùng 1 hằng tháng. Biết trước ngày dương của các mốc này giúp sắp xếp công việc, mua sắm lễ vật và lịch ăn chay thuận tiện hơn. Bảng trên tự cập nhật theo ngày hiện tại tại Việt Nam."] }]} />
      <FaqSection faqs={FAQS} />
      <Disclaimer />
    </>
  );
}
