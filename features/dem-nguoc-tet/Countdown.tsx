"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { SolarDate } from "@/lib/calendar/types";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function remainingUntil(tet: SolarDate): Remaining {
  // Tết begins at 00:00 Vietnam time = 17:00 UTC the previous day.
  const target = Date.UTC(tet.year, tet.month - 1, tet.day - 1, 17, 0, 0);
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    passed: false,
  };
}

// Tết dates already refreshed for, so a still-stale ISR response can't
// trigger a refresh loop.
const refreshedForTet = new Set<string>();

/** Live countdown; the server renders the initial value for SEO/no-JS. */
export function Countdown({ tet }: { tet: SolarDate }) {
  const router = useRouter();
  // The first render (server and hydration) always shows the timer;
  // the "Tết đã đến" branch is only switched on in the effect, so a
  // stale cached page never causes a structural hydration mismatch.
  const [remaining, setRemaining] = useState<Remaining>(() => ({
    ...remainingUntil(tet),
    passed: false,
  }));

  useEffect(() => {
    const tetKey = `${tet.year}-${tet.month}-${tet.day}`;
    const tick = () => {
      const next = remainingUntil(tet);
      setRemaining(next);
      if (next.passed && !refreshedForTet.has(tetKey)) {
        // The page (milestones, next Tết) was computed for this Tết;
        // ask the server for the version pointing at the next one.
        refreshedForTet.add(tetKey);
        router.refresh();
      }
    };
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [tet, router]);

  const units: Array<[number, string]> = [
    [remaining.days, "ngày"],
    [remaining.hours, "giờ"],
    [remaining.minutes, "phút"],
    [remaining.seconds, "giây"],
  ];

  if (remaining.passed) {
    return (
      <p role="status" className="text-center text-2xl font-bold text-primary">
        Chúc mừng năm mới! Tết đã đến.
      </p>
    );
  }

  return (
    <div
      className="band-vermilion double-frame-dark grid grid-cols-4 gap-2 rounded-[1.6rem] p-4 sm:gap-4 sm:p-7"
      role="timer"
      aria-label={`Còn ${remaining.days} ngày ${remaining.hours} giờ ${remaining.minutes} phút đến Tết`}
      // The prerendered HTML carries the build/revalidate-time value;
      // the client recomputes with the current second, so the first
      // client render legitimately differs from the server text.
      suppressHydrationWarning
    >
      {units.map(([value, label]) => (
        <div
          key={label}
          className="rounded-2xl border border-ivory/25 bg-ivory/10 px-2 py-5 text-center"
        >
          <p
            className="font-serif text-4xl font-bold text-ivory tabular-nums sm:text-6xl"
            suppressHydrationWarning
          >
            {value}
          </p>
          <p className="mt-1 text-xs font-bold tracking-widest text-gold uppercase">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
