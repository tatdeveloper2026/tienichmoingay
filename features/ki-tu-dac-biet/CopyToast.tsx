"use client";

import { useEffect, useState } from "react";
import { copyText } from "@/lib/ki-tu/copy";

type ToastStatus = { text: string; ok: boolean; at: number };

const COPY_EVENT = "tinm-kitu-copied";

/** Copy rồi báo cho toast duy nhất của trang (công cụ + danh sách mẫu dùng chung). */
export async function copyAndAnnounce(text: string): Promise<boolean> {
  const ok = await copyText(text);
  window.dispatchEvent(
    new CustomEvent<ToastStatus>(COPY_EVENT, { detail: { text, ok, at: Date.now() } }),
  );
  return ok;
}

/** Thông báo nổi đáy màn hình sau khi copy (vùng ngón cái trên điện thoại). Gắn 1 lần mỗi trang. */
export function CopyToast() {
  const [status, setStatus] = useState<ToastStatus | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    function onCopied(event: Event) {
      const detail = (event as CustomEvent<ToastStatus>).detail;
      setStatus(detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setStatus(null), detail.ok ? 1800 : 4000);
    }
    window.addEventListener(COPY_EVENT, onCopied);
    return () => {
      window.removeEventListener(COPY_EVENT, onCopied);
      window.clearTimeout(timer);
    };
  }, []);

  const preview = status ? Array.from(status.text.trim() || "khoảng trắng").slice(0, 24).join("") : "";

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      {status ? (
        <p
          key={status.at}
          className={
            status.ok
              ? "max-w-sm rounded-xl border border-gold/60 bg-night px-4 py-3 text-sm font-semibold text-ivory shadow-lg [overflow-wrap:anywhere]"
              : "max-w-sm rounded-xl border border-primary/40 bg-paper px-4 py-3 text-sm font-semibold text-primary shadow-lg"
          }
        >
          {status.ok
            ? `Đã copy: ${preview}`
            : "Không copy được. Giữ ngón tay lên chữ để chọn rồi bấm Sao chép."}
        </p>
      ) : null}
    </div>
  );
}
