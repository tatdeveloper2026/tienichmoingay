import { SectionHeading } from "@/components/layout/Sections";

export const MILESTONE_DAYS = [100, 200, 365, 500, 520, 1000, 1314, 2000, 3000, 5000, 10000] as const;

const DAYS_PER_YEAR = 365.2425;
const DAYS_PER_MONTH = DAYS_PER_YEAR / 12;

/** "khoảng 2 năm 8 tháng" — làm tròn xuống, chỉ để hình dung độ dài. */
export function approxDuration(days: number): string {
  const years = Math.floor(days / DAYS_PER_YEAR);
  const months = Math.floor((days - years * DAYS_PER_YEAR) / DAYS_PER_MONTH);
  const parts = [years ? `${years} năm` : "", months ? `${months} tháng` : ""].filter(Boolean);
  return parts.length ? `khoảng ${parts.join(" ")}` : "dưới 1 tháng";
}

const MILESTONE_NOTES: Partial<Record<number, string>> = {
  100: "Mốc đầu tiên nhiều cặp đôi kỷ niệm",
  365: "Tròn 1 năm (năm có 29/02 thì 366 ngày)",
  520: "Đọc gần giống “anh yêu em” theo tiếng Trung, giới trẻ hay dùng",
  1000: "Mốc tròn phổ biến thứ hai sau 100 ngày",
  1314: "Đọc gần giống “trọn đời” theo tiếng Trung",
  10000: "Hơn 27 năm",
};

export const WEDDING_ANNIVERSARIES: readonly { year: number; name: string }[] = [
  { year: 1, name: "Cưới giấy" },
  { year: 2, name: "Cưới bông" },
  { year: 3, name: "Cưới da" },
  { year: 5, name: "Cưới gỗ" },
  { year: 10, name: "Cưới thiếc" },
  { year: 15, name: "Cưới pha lê" },
  { year: 20, name: "Cưới sứ" },
  { year: 25, name: "Cưới bạc" },
  { year: 30, name: "Cưới ngọc trai" },
  { year: 35, name: "Cưới san hô" },
  { year: 40, name: "Cưới hồng ngọc" },
  { year: 45, name: "Cưới lam ngọc" },
  { year: 50, name: "Cưới vàng" },
  { year: 55, name: "Cưới ngọc lục bảo" },
  { year: 60, name: "Cưới kim cương" },
];

export function AnniversaryReference() {
  return (
    <>
      <section aria-labelledby="milestone-days" className="mt-12">
        <SectionHeading id="milestone-days" eyebrow="Tra nhanh">Các mốc ngày hay được kỷ niệm</SectionHeading>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[360px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ivory">
                <th scope="col" className="px-4 py-3 font-bold">Mốc</th>
                <th scope="col" className="px-4 py-3 font-bold">Tương đương</th>
                <th scope="col" className="px-4 py-3 font-bold">Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {MILESTONE_DAYS.map((days) => (
                <tr key={days} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold">{days.toLocaleString("vi-VN")} ngày</th>
                  <td className="px-4 py-3">{approxDuration(days)}</td>
                  <td className="px-4 py-3 text-muted">{MILESTONE_NOTES[days] ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="wedding-names" className="mt-12">
        <SectionHeading id="wedding-names" eyebrow="Tra nhanh">Tên gọi các năm kỷ niệm ngày cưới</SectionHeading>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          Cách gọi theo truyền thống phương Tây, ngày nay phổ biến cả ở Việt Nam. Vật liệu càng bền thì năm kỷ niệm càng
          xa; tên gọi có thể khác nhau đôi chút giữa các nguồn.
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {WEDDING_ANNIVERSARIES.map((item) => (
            <li key={item.year} className="rounded-2xl border border-line bg-paper px-4 py-3">
              <span className="block text-sm text-muted">{item.year} năm</span>
              <span className="font-semibold">{item.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
