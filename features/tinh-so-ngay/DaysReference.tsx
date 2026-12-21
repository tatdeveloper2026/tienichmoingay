import { SectionHeading } from "@/components/layout/Sections";

export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function leapYearsBetween(from: number, to: number): number[] {
  const years: number[] = [];
  for (let year = from; year <= to; year += 1) if (isLeapYear(year)) years.push(year);
  return years;
}

/** Bảng tra tĩnh: số ngày từng tháng + năm nhuận (không phụ thuộc hôm nay). */
export function DaysReference() {
  const leapYears = leapYearsBetween(2000, 2060);
  return (
    <section aria-labelledby="days-reference" className="mt-12">
      <SectionHeading id="days-reference" eyebrow="Tra nhanh">Số ngày trong từng tháng</SectionHeading>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[320px] text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-ivory">
              <th scope="col" className="px-4 py-3 font-bold">Tháng</th>
              <th scope="col" className="px-4 py-3 font-bold">Số ngày</th>
              <th scope="col" className="px-4 py-3 font-bold">Cộng dồn từ 1/1</th>
            </tr>
          </thead>
          <tbody>
            {MONTH_DAYS.map((days, index) => {
              const cumulative = MONTH_DAYS.slice(0, index + 1).reduce((sum, value) => sum + value, 0);
              return (
                <tr key={index} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="whitespace-nowrap px-4 py-3 font-semibold">Tháng {index + 1}</th>
                  <td className="px-4 py-3">{index === 1 ? "28 (năm nhuận 29)" : days}</td>
                  <td className="px-4 py-3">{index >= 1 ? `${cumulative} (nhuận ${cumulative + 1})` : cumulative}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-5 max-w-3xl leading-7 text-muted">
        Năm nhuận dương lịch (có ngày 29/02, dài 366 ngày) từ 2000 đến 2060:{" "}
        <span className="font-semibold text-ink">{leapYears.join(", ")}</span>. Năm chia hết cho 4 là năm nhuận, trừ
        năm tròn thế kỷ không chia hết cho 400 — vì vậy 2000 là năm nhuận nhưng 2100 thì không.
      </p>
    </section>
  );
}
