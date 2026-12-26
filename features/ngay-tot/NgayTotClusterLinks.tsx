import Link from "next/link";
import { SectionHeading } from "@/components/layout/Sections";
import { NGAY_TOT_PAGES, ngayTotPagePath } from "@/lib/calendar/ngay-tot-pages";

const EXTRA_LINKS = [
  { href: "/lich-nghi-tet-2027", label: "Lịch nghỉ Tết 2027" },
  { href: "/nam-2027-la-nam-con-gi", label: "Năm 2027 là năm con gì?" },
  { href: "/cung-ong-cong-ong-tao-2027", label: "Cúng ông Công ông Táo 2027" },
];

/** Link nội bộ cụm "ngày tốt theo dịp" (Tết 2027, cưới hỏi, khai trương…). */
export function NgayTotClusterLinks({ current }: { current?: string }) {
  return (
    <section aria-labelledby="ngay-tot-cluster" className="mt-12">
      <SectionHeading id="ngay-tot-cluster">Ngày tốt theo dịp</SectionHeading>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {NGAY_TOT_PAGES.map((p) => (
          <li key={p.slug}>
            <Link
              href={ngayTotPagePath(p.slug)}
              aria-current={p.slug === current ? "page" : undefined}
              className={`block rounded-xl border px-4 py-3 font-semibold ${p.slug === current ? "border-primary bg-primary/10 text-primary" : "border-line bg-paper hover:border-gold"}`}
            >
              {p.h1}
            </Link>
          </li>
        ))}
        {EXTRA_LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block rounded-xl border border-line bg-paper px-4 py-3 font-semibold hover:border-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

