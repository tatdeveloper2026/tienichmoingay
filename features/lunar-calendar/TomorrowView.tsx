"use client";

import { useMemo } from "react";
import { dayDetail } from "@/lib/calendar/detail";
import { addDays } from "@/lib/calendar/lunar";
import type { SolarDate } from "@/lib/calendar/types";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { DayPageBody } from "./DayPageBody";

/** Ngày mai theo giờ VN: server render theo ngày lúc cache, trình duyệt tự sửa. */
export function TomorrowView({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const detail = useMemo(() => dayDetail(addDays(today, 1)), [today]);
  return <DayPageBody detail={detail} />;
}
