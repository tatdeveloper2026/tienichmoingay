import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/seo/jsonld";

/** Visible breadcrumb matching the BreadcrumbList JSON-LD. */
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {index > 0 ? <span aria-hidden="true">›</span> : null}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-ink">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-primary">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function homeBreadcrumb(currentName: string, currentPath: string): BreadcrumbItem[] {
  return [
    { name: "Trang chủ", path: "/" },
    { name: currentName, path: currentPath },
  ];
}
