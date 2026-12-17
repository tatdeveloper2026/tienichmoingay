"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Asks adsbygoogle.js to fill the <ins> rendered just before it. */
export function AdSlotPush() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // Ad blocked or script missing: the slot simply stays empty.
    }
  }, []);
  return null;
}
