import Link from "next/link";
import { SectionHeading } from "@/components/layout/Sections";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { addDays } from "@/lib/calendar/lunar";
import { dayDetail } from "@/lib/calendar/detail";
import { formatSolar } from "@/lib/calendar/format";
import {
  TRUC_ADVICE,
  clashChiOfDay,
  dayPath,
  dayVerdict,
  lunarPhrase,
  purposeVerdicts,
} from "@/lib/calendar/day-page";
import type { DayDetail } from "@/lib/calendar/types";
import { DayDetailCard } from "./DayDetailCard";

const VERDICT_CLASS = {
  tốt: "border-emerald-700/40 bg-emerald-50 text-emerald-900",
  "bình thường": "border-gold/60 bg-gold/15 text-[#6f551f]",
  xấu: "border-primary/30 bg-primary/10 text-primary",
} as const;

/**
 * Nội dung trang 1 ngày (server hoặc client). `relFor` quyết định có cho
 * bot đi theo link ngày kề không (ngày ngoài cửa sổ index → nofollow).
 */
export function DayPageBody({
  detail,
  relFor,
}: {
  detail: DayDetail;
  relFor?: (solar: DayDetail["solar"]) => string | undefined;
}) {
  const verdict = dayVerdict(detail);
  const advice = TRUC_ADVICE[detail.truc];
  const purposes = purposeVerdicts(detail);
  const prev = dayDetail(addDays(detail.solar, -1));
  const next = dayDetail(addDays(detail.solar, 1));

  return (
    <>
      <section aria-labelledby="day-answer">
        <h2 id="day-answer" className="sr-only">
          Kết quả ngày {formatSolar(detail.solar)}
        </h2>
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="font-serif text-6xl font-bold leading-none text-gold">
              {detail.lunar.day}
            </span>
            <div>
              <p className="text-sm text-muted">
                {detail.weekdayLabel}, {formatSolar(detail.solar)}
              </p>
              <p className="font-serif text-xl font-bold text-night">{lunarPhrase(detail)}</p>
              <p className="mt-1 text-sm text-muted">
                Ngày {detail.dayCanChi.label} · tháng {detail.monthCanChi.label} · tiết {detail.solarTerm}
              </p>
            </div>
          </div>
          <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${VERDICT_CLASS[verdict.label]}`}>
            Ngày {verdict.label}: {verdict.reason} (tham khảo)
          </p>
          {detail.holidays.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {detail.holidays.map((h) => (
                <Badge key={h} tone="red">{h}</Badge>
              ))}
            </div>
          ) : null}
          <p className="mt-4 text-sm leading-6">
            <span className="font-bold">Giờ hoàng đạo:</span>{" "}
            {detail.hoangDaoHours.map((h) => `${h.chi} (${h.range})`).join(" · ")}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={dayPath(prev.solar)} rel={relFor?.(prev.solar)} className={buttonLinkClass("secondary")}>
              ← {formatSolar(prev.solar).slice(0, 5)}
            </Link>
            <Link href={dayPath(next.solar)} rel={relFor?.(next.solar)} className={buttonLinkClass("secondary")}>
              {formatSolar(next.solar).slice(0, 5)} →
            </Link>
          </div>
        </Card>
      </section>

      <section aria-labelledby="day-viec" className="mt-12">
        <SectionHeading id="day-viec">Ngày {formatSolar(detail.solar)} hợp việc gì?</SectionHeading>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {purposes.map((p) => (
            <li key={p.purpose}>
              <Card className="flex h-full items-center justify-between gap-3 p-4">
                <span className="font-semibold">{p.label}</span>
                <Badge tone={p.good ? "gold" : "neutral"}>{p.good ? "Hợp" : "Chưa hợp"} · {p.score}</Badge>
              </Card>
            </li>
          ))}
        </ul>
        {advice ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-700/30 bg-emerald-50 px-4 py-3">
              <h3 className="text-sm font-bold text-emerald-900">Nên làm (trực {detail.truc}: {advice.meaning})</h3>
              <p className="mt-1 text-sm leading-6">{advice.good}</p>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3">
              <h3 className="text-sm font-bold text-primary">Nên tránh</h3>
              <p className="mt-1 text-sm leading-6">{advice.avoid}</p>
            </div>
          </div>
        ) : null}
        <p className="mt-4 text-sm leading-6 text-muted">
          Tuổi xung với ngày: <span className="font-semibold text-ink">tuổi {clashChiOfDay(detail)}</span> (lục
          xung với chi ngày {detail.dayCanChi.chi}). Muốn lọc ngày theo năm sinh, dùng{" "}
          <Link href="/ngay-tot" className="font-semibold text-primary underline">
            công cụ xem ngày tốt
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="day-detail" className="mt-12">
        <SectionHeading id="day-detail">Chi tiết ngày {formatSolar(detail.solar)}</SectionHeading>
        <div className="mt-5">
          <DayDetailCard detail={detail} />
        </div>
      </section>
    </>
  );
}
