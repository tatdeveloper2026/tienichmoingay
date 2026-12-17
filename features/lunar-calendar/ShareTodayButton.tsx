"use client";

import { useState } from "react";
import type { DayDetail } from "@/lib/calendar/types";
import { formatLunarLong, formatSolar } from "@/lib/calendar/format";
import { Button } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";

type ShareState =
  | { kind: "idle" }
  | { kind: "copied" }
  | { kind: "manual"; text: string };

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

/**
 * Share today's date via the Web Share API. If sharing is unavailable
 * or fails (other than the user closing the sheet), fall back to the
 * clipboard; if that is blocked too (common in in-app webviews), show
 * the text in a selectable box. Never claims "copied" unless it was.
 */
export function ShareTodayButton({ detail }: { detail: DayDetail }) {
  const [state, setState] = useState<ShareState>({ kind: "idle" });

  async function share() {
    const text =
      `Hôm nay ${formatSolar(detail.solar)} — ${formatLunarLong(detail.lunar)}, ` +
      `năm ${detail.yearCanChi.label}, ngày ${detail.dayCanChi.label}. ` +
      "Tra cứu tại tienichmoingay.com";
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "Lịch âm hôm nay", text });
        setState({ kind: "idle" });
        return;
      } catch (error) {
        // User closed the share sheet: nothing to do.
        if (isAbortError(error)) {
          setState({ kind: "idle" });
          return;
        }
        // Otherwise fall through to the clipboard.
      }
    }
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
      setState({ kind: "copied" });
    } catch {
      setState({ kind: "manual", text });
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <Button type="button" variant="secondary" onClick={share}>
        <ToolIcon name="share" className="h-4 w-4" />
        Chia sẻ
      </Button>
      {state.kind === "copied" ? (
        <span role="status" className="text-sm text-muted">
          Đã sao chép nội dung chia sẻ.
        </span>
      ) : null}
      {state.kind === "manual" ? (
        <span role="status" className="block w-full text-sm text-muted">
          Không chia sẻ được tự động. Chạm giữ để sao chép:
          <textarea
            readOnly
            value={state.text}
            rows={3}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-1 block w-full rounded-xl border border-line bg-surface px-3 py-2 text-base text-ink sm:text-sm"
          />
        </span>
      ) : null}
    </span>
  );
}
