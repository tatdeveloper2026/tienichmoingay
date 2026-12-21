import Link from "next/link";
import { SectionHeading } from "@/components/layout/Sections";
import { monthPath } from "@/lib/calendar/month-view";

/** Lưới 12 link "Tháng 1…12" của một năm — liên kết nội bộ tới trang tháng. */
export function MonthLinks({ year, current, className = "mt-12" }: { year: number; current?: number; className?: string }) {
  return (
    <section aria-labelledby={`month-links-${year}`} className={className}>
      <SectionHeading id={`month-links-${year}`}>Lịch âm các tháng năm {year}</SectionHeading>
      <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
          <li key={m}>
            <Link
              href={monthPath(m, year)}
              aria-current={m === current ? "page" : undefined}
              className={`block rounded-xl border px-3 py-2 text-center text-sm font-semibold ${
                m === current ? "border-primary bg-primary/10 text-primary" : "border-line bg-paper hover:border-gold"
              }`}
            >
              Tháng {m}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
