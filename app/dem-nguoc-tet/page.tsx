import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Countdown } from "@/features/dem-nguoc-tet/Countdown";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { DEM_NGUOC_FAQ, DEM_NGUOC_SEO } from "@/lib/seo/content";
import { TetMilestonesSection, TetYearsSection } from "@/features/dem-nguoc-tet/TetSections";
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { NgayTotClusterLinks } from "@/features/ngay-tot/NgayTotClusterLinks";
import { VietLandscape } from "@/components/ui/VietLandscape";
import { PhotoFigure } from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";

// Countdown, subtitle and Tết sections are recomputed on the client from
// the real Vietnam date, so a stale ISR page stays correct. 6h keeps KV
// writes low.
export const revalidate = 21600;
export const metadata: Metadata = buildMetadata(ROUTES.demNguocTet!);

export default function DemNguocTetPage() {
  const today = calendarService.today();
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/dem-nguoc-tet", name: ROUTES.demNguocTet!.title, description: ROUTES.demNguocTet!.description, breadcrumbs: homeBreadcrumb("Đếm Ngược Tết", "/dem-nguoc-tet"), application: true })} />
      <JsonLd data={faqJsonLd(DEM_NGUOC_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Đếm Ngược Tết", "/dem-nguoc-tet")} />
      <PageHero eyebrow="Tết Nguyên Đán" title="Đếm Ngược Tết" subtitle={<TodayText kind="tetSubtitle" serverToday={today} />} />
      <Countdown serverToday={today} serverNow={calendarService.nowMs()} />
      <div className="mt-8 grid gap-4 sm:grid-cols-5">
        <figure className="double-frame overflow-hidden rounded-[1.6rem] sm:col-span-3">
          <VietLandscape
            variant="tet"
            title="Minh họa đèn lồng và hoa mai đón Tết"
            className="block h-48 w-full sm:h-full sm:min-h-72"
          />
          <figcaption className="sr-only">
            Đèn lồng và hoa mai đón Tết <TodayText kind="tetYearLabel" serverToday={today} />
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
      <AdSlot slot="dem-nguoc-tet-after-countdown" variant="in-content" className="mt-10" />
      <TetMilestonesSection serverToday={today} />
      <TetYearsSection serverToday={today} />
      <NgayTotClusterLinks />
      <RelatedTools currentPath="/dem-nguoc-tet" />
      <SeoContent title="Tết Nguyên Đán và lịch âm" intro="Tết là mốc quan trọng nhất của lịch âm Việt Nam, đồng thời là điểm đổi Can Chi năm." blocks={DEM_NGUOC_SEO} />
      <FaqSection faqs={DEM_NGUOC_FAQ} />
      <Disclaimer />
    </>
  );
}
