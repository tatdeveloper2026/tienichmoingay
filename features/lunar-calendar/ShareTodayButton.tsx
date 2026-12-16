"use client";

import { useState } from "react";
import type { DayDetail } from "@/lib/calendar/types";
import { formatLunarLong, formatSolar } from "@/lib/calendar/format";
import { Button } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";

/** Share today's date via Web Share API, falling back to clipboard. */
export function ShareTodayButton({ detail }: { detail: DayDetail }) {
  const [status, setStatus] = useState<string | null>(null);

  async function share() {
    const text =
      `Hôm nay ${formatSolar(detail.solar)} — ${formatLunarLong(detail.lunar)}, ` +
      `năm ${detail.yearCanChi.label}, ngày ${detail.dayCanChi.label}. ` +
      "Tra cứu tại tienichmoingay.com/lich-am";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Lịch âm hôm nay", text });
        setStatus(null);
      } else {
        await navigator.clipboard.writeText(text);
        setStatus("Đã sao chép nội dung chia sẻ.");
      }
    } catch {
      // User dismissed the share sheet, or clipboard is unavailable.
      setStatus(null);
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Button type="button" variant="secondary" onClick={share}>
        <ToolIcon name="share" className="h-4 w-4" />
        Chia sẻ
      </Button>
      {status ? (
        <span role="status" className="text-sm text-muted">{status}</span>
      ) : null}
    </span>
  );
}
