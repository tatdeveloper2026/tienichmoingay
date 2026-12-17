"use client";

import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { TODAY_TEXT, type TodayTextKind } from "@/lib/seo/today-text";

/**
 * Inline "today"-dependent text. Server/hydration render uses the
 * server date (meaningful SEO HTML, no hydration mismatch); after mount
 * it switches to the real Vietnam date, so a stale ISR page still
 * shows the right day.
 */
export function TodayText({ kind, serverToday }: { kind: TodayTextKind; serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  return useMemo(() => TODAY_TEXT[kind](today), [kind, today]);
}
