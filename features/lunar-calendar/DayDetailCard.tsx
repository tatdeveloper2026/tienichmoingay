import type { DayDetail } from "@/lib/calendar/types";
import { formatLunarLong, formatSolar, formatSolarLong } from "@/lib/calendar/format";
import { Badge, Card } from "@/components/ui/primitives";
import { thanLabel } from "@/lib/calendar/than";
import { dayQuality } from "@/lib/calendar/day-quality";

/** Presentational day-detail card; usable from server or client trees. */
export function DayDetailCard({ detail }: { detail: DayDetail }) {
  const quality = dayQuality(detail);
  const rows: Array<[string, string]> = [
    ["Ngày dương lịch", `${formatSolarLong(detail.solar, detail.weekday)} (${formatSolar(detail.solar)})`],
    ["Ngày âm lịch", formatLunarLong(detail.lunar)],
    ["Can Chi ngày", detail.dayCanChi.label],
    ["Can Chi tháng", detail.monthCanChi.label],
    ["Can Chi năm", detail.yearCanChi.label],
    ["Ngũ hành nạp âm (ngày)", detail.napAm],
    ["Hoàng đạo / hắc đạo", `${thanLabel(detail.than)} (tham khảo)`],
    ["Điểm trực (việc chung)", quality.label],
    ["Tiết khí", detail.solarTerm],
    ["Pha mặt trăng", `${detail.moonPhaseLabel} · sáng khoảng ${Math.round(detail.moonIllumination * 100)}%`],
  ];
  return (
    <Card className="double-frame relative overflow-hidden p-5 pt-7 sm:p-6 sm:pt-8">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-bold text-night">
            {detail.weekdayLabel}, {formatSolar(detail.solar)}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {formatLunarLong(detail.lunar)} · năm {detail.yearCanChi.label}
          </p>
        </div>
        {detail.holidays.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {detail.holidays.map((holiday) => (
              <Badge key={holiday} tone="red">{holiday}</Badge>
            ))}
          </div>
        ) : null}
      </div>

      <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="text-right text-sm font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gold/50 bg-gold/15 px-4 py-3">
          <h4 className="text-sm font-bold">Giờ hoàng đạo</h4>
          <p className="mt-1 text-sm leading-6">
            {detail.hoangDaoHours
              .map((h) => `${h.canChi} (${h.range})`)
              .join(" · ")}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-ivory px-4 py-3">
          <h4 className="text-sm font-bold">Giờ hắc đạo</h4>
          <p className="mt-1 text-sm leading-6 text-muted">
            {detail.hacDaoHours
              .map((h) => `${h.canChi} (${h.range})`)
              .join(" · ")}
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted">
        Ngày âm tính thật bằng thuật toán lịch Việt Nam (Asia/Ho_Chi_Minh,
        UTC+7). Ngày hoàng đạo/hắc đạo theo 12 thần trực nhật, điểm trực và giờ
        hoàng đạo theo lịch vạn niên, chỉ mang tính tham khảo văn hóa.
      </p>
    </Card>
  );
}
