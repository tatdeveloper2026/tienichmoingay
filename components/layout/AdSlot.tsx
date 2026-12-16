import { cn } from "@/components/ui/primitives";

/**
 * Reusable advertisement slot with a neutral placeholder.
 *
 * Every variant reserves a fixed minimum height so swapping in a real
 * AdSense unit later causes no layout shift (CLS). The placeholder is
 * clearly labelled "Advertisement" and never imitates a real ad.
 * Never render on the 404 page or the legal pages.
 */
export type AdSlotVariant = "top" | "in-content" | "sidebar" | "bottom";

const VARIANT_CLASSES: Record<AdSlotVariant, string> = {
  // Responsive banner under the hero.
  top: "mx-auto min-h-[110px] w-full max-w-3xl sm:min-h-[130px]",
  // Inside the article/tool flow.
  "in-content": "mx-auto min-h-[110px] w-full max-w-3xl sm:min-h-[130px]",
  // Desktop sidebar rail; hidden below lg so mobile flow is untouched.
  sidebar: "hidden min-h-[600px] w-full max-w-[300px] lg:flex",
  // Wide banner near the end of the page, above related tools/footer.
  bottom: "mx-auto min-h-[110px] w-full max-w-4xl sm:min-h-[130px]",
};

export function AdSlot({
  slot,
  variant = "in-content",
  className,
}: {
  slot: string;
  variant?: AdSlotVariant;
  className?: string | undefined;
}) {
  return (
    <aside
      aria-label="Quảng cáo"
      data-ad-slot={slot}
      data-ad-variant={variant}
      className={cn(
        "flex items-center justify-center rounded-2xl border border-dashed border-line bg-surface/60 px-4 py-6 text-center",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      <div>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">
          Advertisement
        </p>
        <p className="mt-1 text-xs text-muted">
          Vị trí quảng cáo — chưa tích hợp AdSense
        </p>
      </div>
    </aside>
  );
}
