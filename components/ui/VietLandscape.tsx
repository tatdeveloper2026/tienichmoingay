/**
 * Minh họa cảnh quan Việt Nam bằng SVG vector tự dựng (trăng khuyết,
 * núi, sông, mái đình cách điệu, tre, đèn lồng, cành mai) — sắc nét
 * mọi màn hình, không ảnh ngoài, không làm chậm LCP.
 * variant "tet": đèn lồng + hoa mai nổi bật; "holiday": cờ + đèn;
 * "home": cân bằng. Chỉ dùng làm hình trang trí có alt mô tả.
 */
export function VietLandscape({
  variant = "home",
  className = "",
  title = "Minh họa trăng khuyết trên mái đình, núi và sông Việt Nam",
}: {
  variant?: "home" | "tet" | "holiday";
  className?: string;
  title?: string;
}) {
  const festive = variant !== "home";
  return (
    <svg
      viewBox="0 0 1200 360"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <linearGradient id="vl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf6e3" />
          <stop offset="70%" stopColor="#f7ead0" />
          <stop offset="100%" stopColor="#f3dfba" />
        </linearGradient>
        <linearGradient id="vl-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bcd8cf" />
          <stop offset="100%" stopColor="#7fb3a4" />
        </linearGradient>
      </defs>

      <rect width="1200" height="360" fill="url(#vl-sky)" />

      {/* Trăng khuyết + sao */}
      <circle cx="985" cy="82" r="46" fill="#e8cf96" />
      <circle cx="1006" cy="70" r="40" fill="#f9eed2" />
      {([
        [120, 60], [300, 42], [520, 70], [700, 40], [850, 110], [180, 120], [620, 120],
      ] as const).map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z`}
          fill="#c9a45c"
          opacity="0.75"
        />
      ))}

      {/* Núi xa / gần */}
      <path d="M0 250 170 130l110 70 150-110 170 120 140-90 180 110 130-70 150 90v110H0Z" fill="#9db8a4" opacity="0.65" />
      <path d="M0 285 220 175l160 85 190-120 210 125 170-95 250 115v75H0Z" fill="#5d8266" opacity="0.85" />

      {/* Sông */}
      <path d="M0 360V308c220-26 420 14 640-4 220-18 380 6 560-8v64Z" fill="url(#vl-river)" />
      <path d="M60 332c90-10 180 6 270-2M480 340c110-10 220 6 330-2M900 330c80-8 160 4 240-2" stroke="#eaf4ef" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* Thuyền nhỏ */}
      <g stroke="#2b1a12" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M742 322h86l-14 16h-58Z" fill="#8a5a34" />
        <path d="M785 322v-34M785 288l30 30h-30" />
      </g>

      {/* Mái đình cách điệu */}
      <g>
        <path d="M300 252c60-34 150-34 210 0l-22 10c-52-24-114-24-166 0Z" fill="#7d161d" />
        <path d="M330 236c42-52 108-52 150 0l-18 8c-36-38-78-38-114 0Z" fill="#b4232c" />
        <path d="M405 184v-22M388 168h34" stroke="#8a6d2f" strokeWidth="5" strokeLinecap="round" />
        <rect x="348" y="258" width="114" height="52" fill="#fff3da" stroke="#c9a45c" strokeWidth="3" />
        <path d="M368 310v-38M405 310v-44M442 310v-38" stroke="#9a5a34" strokeWidth="7" strokeLinecap="round" />
        <rect x="390" y="268" width="30" height="42" fill="#7d161d" />
      </g>

      {/* Tre hai bên */}
      {[70, 1120].map((x) => (
        <g key={x} stroke="#2e6b4f" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d={`M${x} 360V150M${x + 34} 360V190`} />
          <path d={`M${x} 190c-26-14-40-34-44-58M${x} 220c24-16 34-36 36-60M${x + 34} 240c24-12 36-30 40-52`} strokeWidth="5" />
          <path d={`M${x - 8} 210h16M${x - 8} 260h16M${x + 26} 270h16`} strokeWidth="4" />
        </g>
      ))}

      {/* Đèn lồng / cờ lễ */}
      {festive ? (
        <g>
          <path d="M120 30c180 44 380 44 560 6M640 30c160 36 320 36 460 4" stroke="#8a6d2f" strokeWidth="3" fill="none" />
          {[210, 360, 510, 740, 890, 1020].map((x, i) => (
            <g key={x}>
              <path d={`M${x} ${i % 2 ? 58 : 48}v16`} stroke="#8a6d2f" strokeWidth="3" />
              <ellipse cx={x} cy={i % 2 ? 92 : 82} rx="17" ry="21" fill={i % 2 ? "#c9a45c" : "#b4232c"} />
              <path d={`M${x - 17} ${i % 2 ? 92 : 82}h34M${x} ${i % 2 ? 71 : 61}v42`} stroke="#7d161d" strokeWidth="2" fill="none" opacity="0.55" />
              <path d={`M${x} ${i % 2 ? 113 : 103}v14`} stroke="#c9a45c" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ) : null}

      {/* Cành mai góc trái */}
      <g stroke="#5b3a22" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M-10 96C70 80 130 52 176 8M60 84c26-4 46-16 60-34M104 62c20 0 38-8 50-22" />
      </g>
      {([
        [176, 14], [128, 44], [160, 34], [86, 70], [44, 88], [112, 58],
      ] as const).map(([x, y]) => (
        <g key={`${x}-${y}`} fill={variant === "tet" ? "#e8a13a" : "#d96a7b"}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={x + 9 * Math.cos((deg * Math.PI) / 180)}
              cy={y + 9 * Math.sin((deg * Math.PI) / 180)}
              r="7.5"
            />
          ))}
          <circle cx={x} cy={y} r="4" fill="#fff3da" />
        </g>
      ))}
    </svg>
  );
}
