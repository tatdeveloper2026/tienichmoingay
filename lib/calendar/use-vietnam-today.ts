"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { SolarDate } from "./types";
import { currentHourInVietnam, todayInVietnam } from "./lunar";
import { parseIsoDate, toIsoDate } from "./format";

/**
 * Client-side "today" in Vietnam.
 *
 * Pages are ISR-cached (revalidate) and rendered on Cloudflare in UTC,
 * so the server-computed `today` prop can be stale for the first
 * visitor after midnight. These hooks render the server value during
 * SSR and hydration (no hydration mismatch), then switch to the real
 * Vietnam date/hour on the client and keep it current (every minute
 * and when the tab becomes visible again).
 */
function subscribe(onChange: () => void): () => void {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function clientTodayKey(): string {
  return toIsoDate(todayInVietnam());
}

/** Vietnam calendar date: server value first, client value after mount. */
export function useVietnamToday(serverToday: SolarDate): SolarDate {
  const serverKey = toIsoDate(serverToday);
  const key = useSyncExternalStore(subscribe, clientTodayKey, () => serverKey);
  return useMemo(
    () => (key === serverKey ? serverToday : (parseIsoDate(key) ?? serverToday)),
    [key, serverKey, serverToday],
  );
}

/** Current hour (0-23) in Vietnam: server value first, client after mount. */
export function useVietnamHour(serverHour: number): number {
  return useSyncExternalStore(
    subscribe,
    () => currentHourInVietnam(),
    () => serverHour,
  );
}

export function sameSolarDate(a: SolarDate, b: SolarDate): boolean {
  return a.day === b.day && a.month === b.month && a.year === b.year;
}
