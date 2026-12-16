import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { diffDays } from "@/lib/calendar/lunar";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import { Badge, Card } from "@/components/ui/primitives";

export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.ngayRam!);

const FAQS = [
  { question: "Ngày rằm là ngày nào trong tháng âm lịch?", answer: "Rằm là ngày 15 âm lịch, thời điểm trăng tròn. Mùng 1 là ngày đầu tháng âm lịch, thời điểm trăng non." },
  { question: "Vì sao rằm và mùng 1 mỗi tháng rơi vào ngày dương khác nhau?", answer: "Tháng âm lịch dài 29 hoặc 30 ngày, ngắn hơn tháng dương lịch trung bình, nên các mốc âm lịch lùi dần so với dương lịch và được tháng nhuận bù lại theo chu kỳ." },
];

export default function NgayRamPage() {
  const today = calendarService.today();
  const milestones = calendarService.upcomingRamMung1(12);
  const next = milestones[0];
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/ngay-ram-mung-1", name: ROUTES.ngayRam!.title, description: ROUTES.ngayRam!.description, breadcrumbs: homeBreadcrumb("Ngày Rằm & Mùng 1", "/ngay-ram-mung-1") })} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <Breadcrumb items={homeBreadcrumb("Ngày Rằm & Mùng 1", "/ngay-ram-mung-1")} />
      <PageHero eyebrow="Lịch âm Việt Nam" title="Ngày Rằm Và Mùng 1" subtitle={next ? `Mốc gần nhất là ${next.lunar.day === 15 ? "rằm" : "mùng 1"} tháng ${next.lunar.month} âm lịch, rơi vào ${next.weekdayLabel} ${formatSolar(next.solar)} — còn ${diffDays(today, next.solar)} ngày nữa.` : "Lịch rằm và mùng 1 sắp tới quy đổi sang ngày dương."} />
      <section aria-labelledby="ram-list">
        <SectionHeading id="ram-list">12 mốc rằm — mùng 1 sắp tới</SectionHeading>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {milestones.map((item) => (
            <li key={formatSolar(item.solar)}>
              <Card className="h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-bold">{item.lunar.day === 15 ? "Rằm" : "Mùng 1"} tháng {item.lunar.month}{item.lunar.leap ? " nhuận" : ""}</p>
                  <Badge tone={item.lunar.day === 15 ? "red" : "gold"}>còn {diffDays(today, item.solar)} ngày</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{item.weekdayLabel}, {formatSolar(item.solar)} dương lịch · âm lịch {formatLunar(item.lunar)} · ngày {item.dayCanChi.label} · giờ hoàng đạo {item.hoangDaoHours.map((h) => h.chi).join(", ")}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <div className="my-10"><AdSlot slot="ngay-ram-after-list" variant="in-content" /></div>
      <RelatedTools currentPath="/ngay-ram-mung-1" />
      <SeoContent title="Ý nghĩa rằm và mùng 1" intro="Rằm và mùng 1 là hai mốc sinh hoạt tâm linh đều đặn nhất trong đời sống người Việt." blocks={[{ heading: "Cúng rằm, mùng 1 và ăn chay", paragraphs: ["Nhiều gia đình thắp hương, cúng chay hoặc ăn chay vào rằm và mùng 1 hằng tháng. Biết trước ngày dương của các mốc này giúp sắp xếp công việc, mua sắm lễ vật và lịch ăn chay thuận tiện hơn. Bảng trên tự cập nhật theo ngày hiện tại tại Việt Nam."] }]} />
      <FaqSection faqs={FAQS} />
      <Disclaimer />
    </>
  );
}
