import { AdSlot, type AdSlotVariant } from "./AdSlot";

/**
 * Backwards-compatible wrapper: existing pages keep working while new
 * code should use <AdSlot variant="top" | "in-content" | "sidebar" | "bottom">.
 */
export function AdPlaceholder({
  slot,
  variant = "in-content",
  className,
}: {
  slot: string;
  variant?: AdSlotVariant;
  className?: string;
}) {
  return <AdSlot slot={slot} variant={variant} className={className} />;
}
