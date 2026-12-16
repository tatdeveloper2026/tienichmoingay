import { useId } from "react";

/**
 * Moon phase drawn from the real lunar age (day of the lunar month):
 * lit semicircle on the waxing/waning side plus a terminator ellipse
 * whose width follows the illumination from the calendar core.
 * No stock/AI imagery.
 */
export function MoonPhase({
  lunarDay,
  illumination,
  label,
  size = "md",
  dark = false,
}: {
  lunarDay: number;
  illumination: number;
  label: string;
  size?: "md" | "lg";
  dark?: boolean;
}) {
  const clipId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const r = 26;
  const cx = 32;
  const cy = 32;
  const waxing = lunarDay <= 15;
  const gibbous = illumination > 0.5;
  const phase = ((lunarDay - 1) / 29.53) * Math.PI * 2;
  const terminatorRx = Math.max(0.5, Math.abs(Math.cos(phase)) * r);
  // Lit semicircle: right side while waxing, left side while waning.
  const semicircle = waxing
    ? `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`
    : `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`;
  // Crescent: dark terminator ellipse eats into the lit semicircle.
  // Gibbous: gold terminator ellipse adds light past the centre line.
  const terminatorFill = gibbous ? "#d9b877" : dark ? "#4a3222" : "#efe7d7";

  return (
    <figure className="flex items-center gap-3">
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label={`${label}, sáng khoảng ${Math.round(illumination * 100)}%`}
        className={size === "lg" ? "h-24 w-24 shrink-0 drop-shadow-[0_0_18px_rgba(201,164,92,0.45)]" : "h-16 w-16 shrink-0"}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill={dark ? "#4a3222" : "#efe7d7"} />
        <g clipPath={`url(#${clipId})`}>
          <path d={semicircle} fill="#d9b877" opacity="0.95" />
          <ellipse cx={cx} cy={cy} rx={terminatorRx} ry={r} fill={terminatorFill} opacity="0.9" />
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#c9a45c" strokeWidth="1.5" />
      </svg>
      <figcaption className="text-sm leading-6">
        <span className="block font-semibold">{label}</span>
        <span className={dark ? "text-ivory/75" : "text-muted"}>
          Sáng khoảng {Math.round(illumination * 100)}% · tuổi trăng{" "}
          {lunarDay} ngày
        </span>
      </figcaption>
    </figure>
  );
}
