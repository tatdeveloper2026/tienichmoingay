import { cn } from "@/components/ui/primitives";
import { parseAdClient, parseSlotIds, type AdSlotKey } from "@/lib/ads";
import { AdUnit } from "./AdUnit";

/**
 * Advertisement slot.
 *
 * While AdSense is not configured this renders NOTHING (no label, no
 * reserved box) so visitors and reviewers never see an empty
 * "Advertisement" placeholder.
 *
 * To enable: see lib/ads.ts (NEXT_PUBLIC_ADSENSE_CLIENT +
 * NEXT_PUBLIC_ADSENSE_SLOTS keyed by AD_SLOT_KEYS, set at build). A
 * slot without an id stays hidden. Layout loads adsbygoogle.js and
 * next.config.ts widens the CSP only when the client env is set.
 * Never render on the 404 page or the legal pages.
 */
export type AdSlotVariant = "top" | "in-content" | "sidebar" | "bottom";

const VARIANT_CLASSES: Record<AdSlotVariant, string> = {
  // Reserved min-height only once a real unit exists, to avoid CLS.
  top: "mx-auto min-h-[110px] w-full max-w-3xl sm:min-h-[130px]",
  "in-content": "mx-auto min-h-[110px] w-full max-w-3xl sm:min-h-[130px]",
  // Desktop sidebar rail; hidden below lg so mobile flow is untouched.
  sidebar: "hidden min-h-[600px] w-full max-w-[300px] lg:block",
  bottom: "mx-auto min-h-[110px] w-full max-w-4xl sm:min-h-[130px]",
};

export const ADSENSE_CLIENT = parseAdClient(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);

const SLOT_IDS = parseSlotIds(process.env.NEXT_PUBLIC_ADSENSE_SLOTS);

export function AdSlot({
  slot,
  variant = "in-content",
  className,
}: {
  slot: AdSlotKey;
  variant?: AdSlotVariant;
  className?: string | undefined;
}) {
  const adSlotId = SLOT_IDS[slot];
  if (!ADSENSE_CLIENT || !adSlotId) return null;

  return (
    <aside
      aria-label="Quảng cáo"
      data-ad-name={slot}
      data-ad-variant={variant}
      className={cn(VARIANT_CLASSES[variant], className)}
    >
      <AdUnit client={ADSENSE_CLIENT} slotId={adSlotId} />
    </aside>
  );
}
