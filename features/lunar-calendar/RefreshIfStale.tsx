"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { SolarDate } from "@/lib/calendar/types";
import { toIsoDate } from "@/lib/calendar/format";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";

// One refresh per page load and target date, even when several
// server-rendered "today" blocks sit on the same page.
const refreshedFor = new Set<string>();

/**
 * Invisible helper for server-rendered "today" content (TodayHero,
 * UpcomingStrip). ISR can serve HTML computed on a previous Vietnam
 * date; when the client's Vietnam date differs from the date the
 * server rendered, ask Next to refetch the server components.
 */
export function RefreshIfStale({ renderedToday }: { renderedToday: SolarDate }) {
  const router = useRouter();
  const today = useVietnamToday(renderedToday);
  const renderedKey = toIsoDate(renderedToday);
  const todayKey = toIsoDate(today);

  useEffect(() => {
    if (todayKey === renderedKey) return;
    const marker = `${renderedKey}->${todayKey}`;
    if (refreshedFor.has(marker)) return;
    refreshedFor.add(marker);
    router.refresh();
  }, [router, renderedKey, todayKey]);

  return null;
}
