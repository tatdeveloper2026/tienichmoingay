import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Countdown } from "@/features/dem-nguoc-tet/Countdown";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { DEM_NGUOC_FAQ, DEM_NGUOC_SEO } from "@/lib/seo/content";
import { diffDays } from "@/lib/calendar/lunar";
import { formatSolar } from "@/lib/calendar/format";
import { Card } from "@/components/ui/primitives";
import { VietLandscape } from "@/components/ui/VietLandscape";
import { PhotoFigure } from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";

export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.demNguocTet!);

export default function DemNguocTetPage() {
  const today = calendarService.today();
  const tet = calendarService.nextTet(today);
  const tetInfo = calendarService.lunarYear(tet.lunarYear);
  const daysLeft = diffDays(today, tet.date);
  const tetDates = calendarService.tetMilestones(tet.lunarYear);
  const milestones = [
    { label: "Ông Táo về trời (23 tháng Chạp)", date: tetDates.ongTao },
    { label: `Giao thừa (đêm ${tetDates.giaoThuaLunarDay} tháng Chạp)`, date: tetDates.giaoThua },
    { label: `Mùng 1 Tết ${tet.lunarYear} (${tetInfo.canChi.label})`, date: tet.date },
    { label: "Rằm tháng Giêng", date: tetDates.ramThangGieng },
  ];
  const upcomingTets = Array.from({ length: 6 }, (_, i) => {
    const year = tet.lunarYear + i;
    const info = calendarService.lunarYear(year);
    return { year, canChi: info.canChi.label, date: info.tet };
  });
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/dem-nguoc-tet", name: ROUTES.demNguocTet!.title, description: ROUTES.demNguocTet!.description, breadcrumbs: homeBreadcrumb("Đếm Ngược Tết", "/dem-nguoc-tet"), application: true })} />
      <JsonLd data={faqJsonLd(DEM_NGUOC_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Đếm Ngược Tết", "/dem-nguoc-tet")} />
      <PageHero eyebrow="Tết Nguyên Đán" title="Đếm Ngược Tết" subtitle={`Còn ${daysLeft} ngày nữa đến Tết ${tet.lunarYear} (${tetInfo.canChi.label}), mùng 1 Tết rơi vào ${formatSolar(tet.date)} dương lịch.`} />
      <Countdown tet={tet.date} />
      <div className="mt-8 grid gap-4 sm:grid-cols-5">
        <figure className="double-frame overflow-hidden rounded-[1.6rem] sm:col-span-3">
          <VietLandscape
            variant="tet"
            title={`Minh họa đèn lồng và hoa mai đón Tết ${tet.lunarYear}`}
            className="block h-48 w-full sm:h-full sm:min-h-72"
          />
          <figcaption className="sr-only">
            Đèn lồng và hoa mai đón Tết {tet.lunarYear} ({tetInfo.canChi.label})
          </figcaption>
        </figure>
        <PhotoFigure
          photo={PHOTOS.tetPeach}
          className="sm:col-span-2"
          imgClassName="h-56 sm:h-72"
          sizes="(max-width: 640px) 100vw, (max-width: 1152px) 40vw, 432px"
          priority
        />
      </div>
      <div className="my-10"><AdSlot slot="dem-nguoc-tet-after-countdown" variant="in-content" /></div>
      <section aria-labelledby="tet-milestones">
        <SectionHeading id="tet-milestones">Mốc chuẩn bị Tết {tet.lunarYear}</SectionHeading>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {milestones.map((milestone) => (
            <li key={milestone.label}>
              <Card className="flex h-full items-center justify-between gap-4 p-5">
                <span className="font-semibold">{milestone.label}</span>
                <span className="shrink-0 text-sm text-muted">{formatSolar(milestone.date)}</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="tet-years" className="mt-12">
        <SectionHeading id="tet-years">Lịch Tết 6 năm sắp tới</SectionHeading>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-line bg-ivory">
              <th scope="col" className="px-4 py-3 font-bold">Năm âm lịch</th>
              <th scope="col" className="px-4 py-3 font-bold">Can Chi</th>
              <th scope="col" className="px-4 py-3 font-bold">Mùng 1 Tết (dương lịch)</th>
            </tr></thead>
            <tbody>
              {upcomingTets.map((item) => (
                <tr key={item.year} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold">{item.year}</th>
                  <td className="px-4 py-3">{item.canChi}</td>
                  <td className="px-4 py-3">{formatSolar(item.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <RelatedTools currentPath="/dem-nguoc-tet" />
      <SeoContent title="Tết Nguyên Đán và lịch âm" intro="Tết là mốc quan trọng nhất của lịch âm Việt Nam, đồng thời là điểm đổi Can Chi năm." blocks={DEM_NGUOC_SEO} />
      <FaqSection faqs={DEM_NGUOC_FAQ} />
      <Disclaimer />
    </>
  );
}
