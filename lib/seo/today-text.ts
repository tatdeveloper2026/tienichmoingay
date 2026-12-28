import type { SolarDate } from "@/lib/calendar/types";
import { dayDetail, upcomingGoodDays, upcomingRamMung1 } from "@/lib/calendar/detail";
import { diffDays, lunarYearInfo } from "@/lib/calendar/lunar";
import { formatLunar, formatLunarLong, formatSolar } from "@/lib/calendar/format";
import { holidayService } from "@/lib/services/holiday-service";
import { lichAmTodayView, tetView } from "@/lib/calendar/today-views";
import { addDays } from "@/lib/calendar/lunar";
import { dayAnswer } from "@/lib/calendar/day-page";

/**
 * "Today"-dependent sentences shown on ISR pages. Pure functions of the
 * Vietnam date: the server renders them (SEO HTML), <TodayText> re-runs
 * them on the client so a stale cached page still shows the real day.
 */
export const TODAY_TEXT = {
  monthYear: (t: SolarDate) => `${t.month}/${t.year}`,
  year: (t: SolarDate) => String(t.year),

  homeSubtitle: (t: SolarDate) => {
    const d = dayDetail(t);
    const { day, month, leap } = d.lunar;
    const name = day === 1 ? "mùng 1" : day === 15 ? "Rằm (15)" : `ngày ${day}`;
    return `Hôm nay ${formatSolar(t)} là ${name} tháng ${month}${leap ? " nhuận" : ""} âm lịch, năm ${d.yearCanChi.label}. Giờ tốt, ngày tốt và lễ sắp tới ở ngay bên dưới.`;
  },

  tomorrowSubtitle: (t: SolarDate) => `Ngày mai: ${dayAnswer(dayDetail(addDays(t, 1)))}`,

  homeFaqToday: (t: SolarDate) => {
    const d = dayDetail(t);
    return `Hôm nay là ${formatLunarLong(d.lunar)}, năm ${d.yearCanChi.label}, ngày ${d.dayCanChi.label}, tiết khí ${d.solarTerm} (múi giờ Việt Nam UTC+7).`;
  },

  // GSC 20–26/12: "nay là ngày gì âm lịch" 46 hiển thị / 0 click, "hnay bao nhiêu âm", "gio dep hom nay".
  homeFaqWhatDay: (t: SolarDate) => {
    const d = dayDetail(t);
    const { day, month, leap } = d.lunar;
    const name = day === 15 ? "Rằm (15)" : day <= 10 ? `mùng ${day}` : `ngày ${day}`;
    const next = upcomingRamMung1(addDays(t, 1), 1)[0];
    const nextText = next
      ? ` Còn ${diffDays(t, next.solar)} ngày nữa là ${next.lunar.day === 15 ? "Rằm" : "mùng 1"} tháng ${next.lunar.month}${next.lunar.leap ? " nhuận" : ""} âm lịch (${next.weekdayLabel.toLowerCase()} ${formatSolar(next.solar)}).`
      : "";
    return `Hôm nay ${d.weekdayLabel.toLowerCase()} ${formatSolar(t)} là ${name} tháng ${month}${leap ? " nhuận" : ""} âm lịch, ngày ${d.dayCanChi.label}.${nextText}`;
  },

  homeFaqGoodHours: (t: SolarDate) =>
    `Giờ đẹp (giờ hoàng đạo) hôm nay ${formatSolar(t)}: ${dayDetail(t).hoangDaoHours.map((h) => `${h.chi} (${h.range})`).join(", ")}. Thông tin mang tính tham khảo theo lịch vạn niên.`,

  lichAmSubtitle: (t: SolarDate) =>
    `Lịch âm dương tháng ${t.month}/${t.year}: xem ngày âm từng ô, mùng 1, Rằm, tháng đủ hay thiếu và tháng nhuận. Chuyển sang tháng bất kỳ từ 1900 đến 2100.`,

  lichAmFaqMonth: (t: SolarDate) => {
    const view = lichAmTodayView(t);
    const current = view.months[view.currentIndex];
    if (!current) {
      return "Bảng tóm tắt ở đầu trang ghi ngày mùng 1, ngày Rằm và ngày cuối của tháng âm đang diễn ra, quy đổi sang ngày dương theo múi giờ Việt Nam (UTC+7).";
    }
    return `Tháng ${current.month}${current.leap ? " nhuận" : ""} âm lịch năm ${view.detail.yearCanChi.label} bắt đầu ngày ${formatSolar(current.firstSolar)}, Rằm vào ${formatSolar(current.fullMoonSolar)} và kết thúc ngày ${formatSolar(current.lastSolar)} dương lịch (${current.days} ngày, tháng ${current.days === 30 ? "đủ" : "thiếu"}). Tính theo múi giờ Việt Nam (UTC+7).`;
  },

  tetSubtitle: (t: SolarDate) => {
    const v = tetView(t);
    if (v.daysLeft === 0) {
      return `Hôm nay ${formatSolar(v.tet)} là mùng 1 Tết ${v.lunarYear} (${v.canChi}). Chúc mừng năm mới!`;
    }
    return `Còn ${v.daysLeft} ngày nữa đến Tết ${v.lunarYear} (${v.canChi}), mùng 1 Tết rơi vào ${formatSolar(v.tet)} dương lịch.`;
  },

  tetYearLabel: (t: SolarDate) => {
    const v = tetView(t);
    return `${v.lunarYear} (${v.canChi})`;
  },

  ramSubtitle: (t: SolarDate) => {
    const [next] = upcomingRamMung1(t, 1);
    if (!next) return "Lịch rằm và mùng 1 sắp tới quy đổi sang ngày dương.";
    const days = diffDays(t, next.solar);
    return `Mốc gần nhất là ${next.lunar.day === 15 ? "rằm" : "mùng 1"} tháng ${next.lunar.month} âm lịch, rơi vào ${next.weekdayLabel} ${formatSolar(next.solar)} — ${days === 0 ? "chính là hôm nay" : `còn ${days} ngày nữa`}.`;
  },

  holidaySubtitle: (t: SolarDate) => {
    const next = holidayService.nextHoliday(t);
    return `Ngày lễ dương lịch và âm lịch năm ${t.year}, quy đổi bằng thuật toán lịch âm thật. Lễ sắp tới: ${next.def.name} vào ${formatSolar(next.solar)}.`;
  },

  vanNienSubtitle: (t: SolarDate) => {
    const info = lunarYearInfo(dayDetail(t).lunar.year);
    return `Lịch âm dương cả năm ${t.year}, chạm vào ngày để xem Can Chi và giờ hoàng đạo. Năm âm hiện tại là ${info.canChi.label}, Tết ${formatSolar(info.tet)}${info.leapMonth ? `, nhuận tháng ${info.leapMonth}` : ""}.`;
  },

  doiNgaySubtitle: (t: SolarDate) =>
    `Đổi ngày âm sang dương và dương sang âm chính xác, có xử lý tháng nhuận. Hôm nay ${formatSolar(t)} dương lịch là ${formatLunarLong(dayDetail(t).lunar)}.`,

  tinhSoNgaySubtitle: (t: SolarDate) => {
    const tet = tetView(t).tet;
    return `Đếm số ngày giữa hai mốc, cộng trừ ngày và đếm ngược sự kiện. Ví dụ từ hôm nay ${formatSolar(t)} đến Tết ${formatSolar(tet)} là ${diffDays(t, tet)} ngày.`;
  },

  tinhTuoiSubtitle: (t: SolarDate) =>
    `Tính tuổi dương, tuổi mụ, Can Chi và mệnh nạp âm theo ngày sinh. Năm âm lịch hiện tại là ${dayDetail(t).yearCanChi.label}, người sinh năm nay thuộc mệnh tham khảo theo bảng 60 hoa giáp.`,

  ngayTotSubtitle: (t: SolarDate) =>
    `Ngày tốt sắp tới cho cưới hỏi, khai trương, động thổ, xuất hành và ký kết, tính từ hôm nay ${formatSolar(t)} kèm giờ hoàng đạo. Hiện có ${upcomingGoodDays("cuoi-hoi", 60, t).length} ngày tốt cưới hỏi trong 60 ngày tới.`,

  canChiSubtitle: (t: SolarDate) => {
    const d = dayDetail(t);
    return `Hôm nay là ngày ${d.dayCanChi.label}, tháng ${d.monthCanChi.label}, năm ${d.yearCanChi.label}. Tra Can Chi theo ngày, giờ, năm sinh và bảng 60 hoa giáp.`;
  },

  kyNiemSubtitle: (t: SolarDate) =>
    `Hôm nay là ${formatSolar(t)} theo múi giờ Việt Nam. Nhập ngày bắt đầu để đếm ngày đã qua, các mốc 100/365/1000 ngày và kỷ niệm năm tới.`,

  lichAmTodayLunar: (t: SolarDate) => formatLunar(dayDetail(t).lunar),
} satisfies Record<string, (today: SolarDate) => string>;

export type TodayTextKind = keyof typeof TODAY_TEXT;
