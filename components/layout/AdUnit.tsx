"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * The AdSense <ins> plus the push() that asks adsbygoogle.js to fill it.
 *
 * Only pushes once the unit is actually laid out (offsetWidth > 0): a
 * slot hidden by CSS (e.g. the desktop-only sidebar on mobile) never
 * requests an ad. If it becomes visible later (rotate / resize past the
 * breakpoint) a ResizeObserver pushes it then. Pushed at most once.
 */
export function AdUnit({ client, slotId }: { client: string; slotId: string }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    const ins = ref.current;
    if (!ins) return;
    let done = false;

    const tryPush = (): boolean => {
      if (done) return true;
      // Hidden (display:none on self or an ancestor) → width 0.
      if (ins.offsetWidth === 0) return false;
      // Already filled (e.g. React StrictMode re-running the effect).
      if (ins.hasAttribute("data-adsbygoogle-status")) return (done = true);
      done = true;
      try {
        (window.adsbygoogle = window.adsbygoogle ?? []).push({});
      } catch {
        // Ad blocked or script missing: the slot simply stays empty.
      }
      return true;
    };

    if (tryPush() || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      if (tryPush()) observer.disconnect();
    });
    observer.observe(ins);
    return () => observer.disconnect();
  }, []);

  return (
    <ins
      ref={ref}
      className="adsbygoogle block"
      data-ad-client={client}
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
