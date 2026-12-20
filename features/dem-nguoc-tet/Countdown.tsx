"use client";

import { useEffect, useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { tetView } from "@/lib/calendar/today-views";

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

export function remainingUntil(tet: SolarDate, now: number): Remaining {
  // Tết begins at 00:00 Vietnam time = 17:00 UTC the previous day.
  const target = Date.UTC(tet.year, tet.month - 1, tet.day - 1, 17, 0, 0);
  const diff = target - now;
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

/**
 * Live countdown to the next Tết. The server renders the initial value
 * (SEO/no-JS); the client derives the target Tết from the real Vietnam
 * date, so a stale ISR page (or crossing Tết) needs no server refresh.
 */
export function Countdown({
  serverToday,
  serverNow,
}: {
  serverToday: SolarDate;
  /** Date.now() at server render. The hydration render must use the
   * same instant as the server HTML: React does not patch mismatched
   * text on hydration, and later ticks only touch text whose value
   * changed — a client-time initial state left the server's stale
   * days/hours/minutes on screen until that unit next changed. */
  serverNow: number;
}) {
  const today = useVietnamToday(serverToday);
  const tet = useMemo(() => tetView(today).tet, [today]);
  // The first render (server and hydration) always shows the timer;
  // the "Tết đã đến" branch is only switched on in the effect, so a
  // stale cached page never causes a structural hydration mismatch.
  const [remaining, setRemaining] = useState<Remaining>(() => ({
    ...remainingUntil(tet, serverNow),
    passed: false,
  }));

  useEffect(() => {
    const tick = () => setRemaining(remainingUntil(tet, Date.now()));
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [tet]);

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
      // Hydration renders the server instant (serverNow); the first tick
      // right after mount switches to the real time.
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
