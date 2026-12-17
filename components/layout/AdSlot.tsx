import { cn } from "@/components/ui/primitives";
import { AdSlotPush } from "./AdSlotPush";

/**
 * Advertisement slot.
 *
 * While AdSense is not configured this renders NOTHING (no label, no
 * reserved box) so visitors and reviewers never see an empty
 * "Advertisement" placeholder.
 *
 * To enable later:
 *   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
 *   NEXT_PUBLIC_ADSENSE_SLOTS='{"home-after-calendar":"1234567890",...}'
 * (slot ids from the AdSense dashboard, keyed by the `slot` prop). A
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

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

function parseSlotIds(raw: string | undefined): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return Object.fromEntries(
        Object.entries(parsed).filter(
          (entry): entry is [string, string] =>
            typeof entry[1] === "string" && /^\d+$/.test(entry[1]),
        ),
      );
    }
  } catch {
    // Malformed env: treat as "no slots configured".
  }
  return {};
}

const SLOT_IDS = parseSlotIds(process.env.NEXT_PUBLIC_ADSENSE_SLOTS);

export function AdSlot({
  slot,
  variant = "in-content",
  className,
}: {
  slot: string;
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
      <ins
        className="adsbygoogle block"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <AdSlotPush />
    </aside>
  );
}
