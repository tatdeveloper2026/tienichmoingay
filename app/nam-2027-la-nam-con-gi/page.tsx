import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SectionHeading, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { formatSolar } from "@/lib/calendar/format";
import { MUI_RELATIONS, muiBirthYears, solarWithWeekday, tamTaiGroupsOf, year2027Info } from "@/lib/calendar/tet-2027";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { NAM_2027_FAQ, NAM_2027_SEO } from "@/lib/seo/tet-2027-content";

// Can Chi, nạp âm, ngày Tết đều cố định → tĩnh hoàn toàn.
export const revalidate = false;

const ROUTE = ROUTES.nam2027!;
export const metadata: Metadata = buildMetadata(ROUTE);

const COLORS = [
  { label: "Hợp nhất (bản mệnh Thủy)", value: "Đen, xanh nước biển", tone: "gold" as const },
  { label: "Tương sinh (Kim sinh Thủy)", value: "Trắng, xám, bạc", tone: "gold" as const },
  { label: "Nên hạn chế (Thổ khắc Thủy)", value: "Vàng đất, nâu", tone: "red" as const },
];

export default function Nam2027Page() {
  const info = year2027Info();
  const years = muiBirthYears();
  const crumbs = homeBreadcrumb("Năm 2027 là năm con gì", ROUTE.path);
  const range = info.tet && info.lastDay ? `${solarWithWeekday(info.tet).toLowerCase()} đến hết ${formatSolar(info.lastDay)}` : "";
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: ROUTE.path, name: ROUTE.title, description: ROUTE.description, breadcrumbs: crumbs })} />
      <JsonLd data={faqJsonLd(NAM_2027_FAQ)} />
      <Breadcrumb items={crumbs} />
      <PageHero
        eyebrow="Can Chi năm 2027"
        title="Năm 2027 Là Năm Con Gì?"
        subtitle={`Năm 2027 là năm ${info.canChi}, tức năm con ${info.animal}, mệnh ${info.napAm}. Năm âm lịch kéo dài từ ${range}.`}
      />

      <Card className="mt-6 p-5 sm:p-6">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div>
            <dt className="text-sm text-muted">Can Chi</dt>
            <dd className="mt-1 text-xl font-bold sm:text-2xl text-primary">{info.canChi}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Con giáp</dt>
            <dd className="mt-1 text-xl font-bold sm:text-2xl">{info.animal} ({info.chi})</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Mệnh (nạp âm)</dt>
            <dd className="mt-1 text-xl font-bold sm:text-2xl">{info.napAm}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Bắt đầu (mùng 1 Tết)</dt>
            <dd className="mt-1 text-xl font-bold sm:text-2xl">{info.tet ? formatSolar(info.tet) : ""}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-muted">
          Thiên can Đinh thuộc Hỏa, địa chi Mùi thuộc Thổ. Bé sinh từ 01/01 đến hết 05/02/2027 vẫn là tuổi Bính Ngọ (con Ngựa).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/lich-nghi-tet-2027" className={buttonLinkClass("primary")}>Lịch nghỉ Tết 2027</Link>
          <Link href="/lich-am/2027" className={buttonLinkClass("secondary")}>Lịch âm 2027</Link>
          <Link href="/tinh-tuoi" className={buttonLinkClass("secondary")}>Tính tuổi, tra mệnh</Link>
        </div>
      </Card>

      <section aria-labelledby="hop-tuoi" className="mt-12">
        <SectionHeading id="hop-tuoi">Tuổi Mùi hợp tuổi nào, kỵ tuổi nào?</SectionHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <h3 className="font-semibold">Hợp</h3>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-muted">
              <li>Tam hợp: {MUI_RELATIONS.tamHop.join(" – ")}</li>
              <li>Lục hợp: Mùi – {MUI_RELATIONS.lucHop}</li>
            </ul>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold">Kỵ</h3>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-muted">
              <li>Lục xung: Mùi – {MUI_RELATIONS.lucXung}</li>
              <li>Tương hại: Mùi – {MUI_RELATIONS.tuongHai}</li>
              <li>Tam hình: {MUI_RELATIONS.tamHinh.join(" – ")}</li>
            </ul>
          </Card>
        </div>
        <p className="mt-3 text-sm text-muted">Theo quan niệm dân gian về 12 địa chi, chỉ để tham khảo.</p>
      </section>

      <section aria-labelledby="mau-hop" className="mt-12">
        <SectionHeading id="mau-hop">Mệnh {info.napAm} hợp màu gì?</SectionHeading>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {COLORS.map((c) => (
            <li key={c.label} className="rounded-xl border border-line bg-paper px-4 py-3">
              <Badge tone={c.tone}>{c.label}</Badge>
              <p className="mt-2 font-semibold">{c.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tam-tai" className="mt-12">
        <SectionHeading id="tam-tai">Năm 2027 tuổi nào gặp tam tai, năm tuổi?</SectionHeading>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          Năm Mùi là năm tam tai cuối của nhóm tuổi {tamTaiGroupsOf(info.chi).join(", ")} (bắt đầu từ năm Tỵ 2025). Người tuổi Mùi gặp năm Mùi là năm tuổi. Đây là quan niệm dân gian, không có căn cứ khoa học.
        </p>
      </section>

      <section aria-labelledby="tuoi-mui" className="mt-12">
        <SectionHeading id="tuoi-mui">Các năm sinh tuổi Mùi</SectionHeading>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] text-left text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="py-2 pr-3 font-semibold">Năm sinh</th>
                <th className="py-2 pr-3 font-semibold">Can Chi</th>
                <th className="py-2 pr-3 font-semibold">Mệnh</th>
                <th className="py-2 font-semibold">Tuổi mụ năm 2027</th>
              </tr>
            </thead>
            <tbody>
              {years.map((y) => (
                <tr key={y.year} className="border-b border-line/70">
                  <td className="py-2.5 pr-3 font-semibold">{y.year}</td>
                  <td className="py-2.5 pr-3">{y.canChi}</td>
                  <td className="py-2.5 pr-3">{y.napAm}</td>
                  <td className="py-2.5">{y.tuoiMu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">Năm sinh tính theo năm âm lịch (từ Tết năm đó đến trước Tết năm sau).</p>
      </section>

      <RelatedTools currentPath={ROUTE.path} />
      <SeoContent title="Về năm Đinh Mùi 2027" intro="Cách tính Can Chi và ý nghĩa mệnh Thiên Hà Thủy." blocks={NAM_2027_SEO} />
      <FaqSection faqs={NAM_2027_FAQ} />
      <Disclaimer />
    </>
  );
}
