import {
  ArrowRight,
  Cake,
  CalendarDays,
  Compass,
  Copy,
  Flag,
  Heart,
  Hourglass,
  Menu,
  MoonStar,
  Repeat,
  Search,
  Share2,
  Shuffle,
  Sigma,
  Sparkles,
  Star,
  Type,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

/**
 * Unified icons from lucide-react (ISC license, tree-shaken per icon)
 * so tool cards/search/not-found share one stroke weight and size.
 * `name` comes from the tool inventory in lib/seo/tools.ts.
 */
const ICONS: Record<string, LucideIcon> = {
  moon: MoonStar,
  calendar: CalendarDays,
  repeat: Repeat,
  hourglass: Hourglass,
  sigma: Sigma,
  compass: Compass,
  sparkles: Sparkles,
  flag: Flag,
  cake: Cake,
  heart: Heart,
  wrench: Wrench,
  search: Search,
  menu: Menu,
  x: X,
  share: Share2,
  arrow: ArrowRight,
  type: Type,
  copy: Copy,
  star: Star,
  shuffle: Shuffle,
};

export function ToolIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Wrench;
  return <Icon aria-hidden="true" strokeWidth={1.8} className={className} />;
}
