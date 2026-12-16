import type { ReactNode } from "react";
import { zodiacOf } from "@/lib/calendar/zodiac";

/**
 * Bộ 12 con giáp SVG vector tự dựng theo một hệ nét duy nhất
 * (viewBox 48, stroke tròn, currentColor) — sắc nét ở mọi kích
 * thước/retina, không dùng ảnh ngoài. Thứ tự khớp địa chi Tý→Hợi.
 */
const ART: ReactNode[] = [
  // Tý — Chuột: tai tròn, mõm nhọn, đuôi cong, ria
  <>
    <circle cx="17" cy="15" r="6" />
    <path d="M14 20c-4 5-3 12 3 15 7 3.5 17 1 19-6 1.4-5-2-10-8-11-5-.8-10 .5-14 2Z" />
    <circle cx="30" cy="24" r="1.4" fill="currentColor" stroke="none" />
    <path d="M36 29l6-1M36 32l6 1M14 35c-5 2-8 6-8 9" />
  </>,
  // Sửu — Trâu: sừng cong, đầu, vòng mũi
  <>
    <path d="M8 10c2 7 7 10 12 10M40 10c-2 7-7 10-12 10" />
    <path d="M15 18c0-3 4-5 9-5s9 2 9 5v10c0 6-4 10-9 10s-9-4-9-10Z" />
    <path d="M15 24H9M33 24h6" />
    <circle cx="20" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="28" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <ellipse cx="24" cy="34" rx="5" ry="3.4" />
    <circle cx="24" cy="38.5" r="2.4" />
  </>,
  // Dần — Hổ: tai, vằn trán/má
  <>
    <path d="M12 14a5 5 0 1 1 6-6M36 14a5 5 0 1 0-6-6" />
    <circle cx="24" cy="27" r="14" />
    <path d="M24 13v6M17 15l2 5M31 15l-2 5M11 26h6M31 26h6" />
    <circle cx="18.5" cy="26" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="29.5" cy="26" r="1.4" fill="currentColor" stroke="none" />
    <path d="M21 33h6l-3 3-3-3ZM24 36v3" />
  </>,
  // Mão — Mèo: tai nhọn, ria
  <>
    <path d="M13 20 11 8l10 6M35 20l2-12-10 6" />
    <path d="M12 24c0-6 5-10 12-10s12 4 12 10c0 8-5 14-12 14S12 32 12 24Z" />
    <circle cx="18.5" cy="25" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="29.5" cy="25" r="1.4" fill="currentColor" stroke="none" />
    <path d="M22 31h4l-2 2.4L22 31ZM8 29l6 1M8 34l6-1M40 29l-6 1M40 34l-6-1" />
  </>,
  // Thìn — Rồng: sừng, bờm, mõm, ria dài
  <>
    <path d="M16 12 12 5M16 12l-6-2M32 12l4-7M32 12l6-2" />
    <path d="M15 16c2-4 6-6 9-6s7 2 9 6l3 9c.6 3-1 5-4 5H16c-3 0-4.6-2-4-5Z" />
    <circle cx="19" cy="21" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="29" cy="21" r="1.5" fill="currentColor" stroke="none" />
    <path d="M18 30c2 2 10 2 12 0M20 34l1.5 3L23 34M25 34l1.5 3L28 34" />
    <path d="M13 27c-4 1-7 4-8 8M35 27c4 1 7 4 8 8" />
  </>,
  // Tỵ — Rắn: thân chữ S, lưỡi chẻ
  <>
    <path d="M32 8c6 3 6 10 0 13S14 24 14 31c0 6 7 9 14 7" />
    <path d="M14 31c6-2 14 1 14 7" />
    <ellipse cx="31" cy="9" rx="6" ry="4.6" transform="rotate(24 31 9)" />
    <circle cx="33" cy="8" r="1.3" fill="currentColor" stroke="none" />
    <path d="M37 6l5-3M42 3l-1 4M42 3l-4 0" />
  </>,
  // Ngọ — Ngựa: đầu nghiêng, bờm
  <>
    <path d="M18 6l3 6M15 10c-3 8-2 16 2 22l-4 8h9l3-9c5-2 9-6 10-12l1-7" />
    <path d="M21 12c4-2 9-2 13 0M17 32l14-4" />
    <path d="M15 14c3 1 5 4 5 8M14 20c3 0 5 2 6 5" />
    <circle cx="27" cy="17" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="33" cy="26" r="1.2" fill="currentColor" stroke="none" />
  </>,
  // Mùi — Dê: sừng xoắn, râu
  <>
    <path d="M15 16a6 6 0 1 1 6-8M33 16a6 6 0 1 0-6-8" />
    <path d="M16 18c0-3 3.5-5 8-5s8 2 8 5l-2 12c-.8 4-3 6-6 6s-5.2-2-6-6Z" />
    <path d="M16 24l-6-2M32 24l6-2" />
    <circle cx="20" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="28" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <path d="M21 36l3 6 3-6M22 31h4" />
  </>,
  // Thân — Khỉ: tai to, mặt trong
  <>
    <circle cx="10" cy="24" r="5" />
    <circle cx="38" cy="24" r="5" />
    <circle cx="24" cy="25" r="13" />
    <path d="M16 22c2-3 5-4 8-4s6 1 8 4c1 6-3 11-8 11s-9-5-8-11Z" />
    <circle cx="20" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="28" cy="24" r="1.3" fill="currentColor" stroke="none" />
    <path d="M20 30c2.5 1.6 5.5 1.6 8 0" />
  </>,
  // Dậu — Gà: mào, mỏ, đuôi lông
  <>
    <path d="M18 14a4 4 0 1 1 5-6 4.5 4.5 0 1 1 6 3 4 4 0 1 1 4 5" />
    <path d="M20 16c6 0 10 4 10 10 0 8-6 13-13 13-4 0-7-2-9-5" />
    <path d="M30 20l7 3-7 3M26 28c1 3 0 6-3 7" />
    <circle cx="25" cy="21" r="1.4" fill="currentColor" stroke="none" />
    <path d="M10 34C6 30 5 24 7 18M13 37C9 35 6 31 6 26" />
  </>,
  // Tuất — Chó: tai cụp, mõm
  <>
    <path d="M14 14c-4 1-6 6-5 12 .6 4 3 6 6 5l2-9" />
    <path d="M34 14c4 1 6 6 5 12-.6 4-3 6-6 5l-2-9" />
    <path d="M15 18c1-5 5-8 9-8s8 3 9 8l1 9c.4 6-4 11-10 11S14.4 33 14 27Z" />
    <circle cx="19" cy="23" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="29" cy="23" r="1.4" fill="currentColor" stroke="none" />
    <ellipse cx="24" cy="31" rx="4.4" ry="3.2" />
    <path d="M24 34v3M20 39c2.5 1.4 5.5 1.4 8 0" />
  </>,
  // Hợi — Lợn: tai, mõm tròn
  <>
    <path d="M14 16 11 8l9 4M34 16l3-8-9 4" />
    <circle cx="24" cy="26" r="14" />
    <circle cx="18" cy="23" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="30" cy="23" r="1.4" fill="currentColor" stroke="none" />
    <ellipse cx="24" cy="31" rx="6" ry="4.4" />
    <circle cx="21.8" cy="31" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="26.2" cy="31" r="1.1" fill="currentColor" stroke="none" />
  </>,
];

export function ZodiacIcon({
  chi,
  className = "h-10 w-10",
  title,
}: {
  /** Tên địa chi ("Ngọ") hoặc chỉ số 0–11. */
  chi: string | number;
  className?: string;
  /** Có title thì icon mang nghĩa (role img), không thì trang trí. */
  title?: string;
}) {
  const info = zodiacOf(chi);
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      {ART[info.chiIndex]}
    </svg>
  );
}

/** Dải 12 con giáp, con của năm hiện tại được làm nổi bật. */
export function ZodiacStrip({
  activeChiIndex,
  className = "",
}: {
  activeChiIndex?: number;
  className?: string;
}) {
  return (
    <ul
      aria-label="12 con giáp theo địa chi"
      className={`grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12 ${className}`}
    >
      {Array.from({ length: 12 }, (_, i) => {
        const info = zodiacOf(i);
        const active = i === activeChiIndex;
        return (
          <li
            key={info.chi}
            aria-current={active ? "true" : undefined}
            className={`flex flex-col items-center gap-1 rounded-2xl border px-1 py-2.5 text-center ${
              active
                ? "border-gold bg-primary text-ivory shadow-[0_12px_24px_-14px_rgba(180,35,44,0.9)]"
                : "border-line bg-paper text-night"
            }`}
          >
            <ZodiacIcon chi={i} className="h-9 w-9" />
            <span className="text-xs font-bold">
              {info.chi} · {info.animal}
            </span>
            {active ? (
              <span className="text-[10px] font-bold tracking-widest text-gold uppercase">
                Năm nay
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
