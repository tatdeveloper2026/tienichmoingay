"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { NAV_ITEMS, TOOLS } from "@/lib/seo/tools";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";
import { cn } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { MoonMark, toolAccent } from "@/components/layout/Sections";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close transient UI whenever the route changes (adjust state
  // during render, per React docs, instead of an effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
    setQuery("");
  }

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return TOOLS;
    return TOOLS.filter((tool) =>
      normalize(`${tool.name} ${tool.description} ${tool.keywords}`).includes(q),
    );
  }, [query]);

  const isActive = (path: string) =>
    path === "/lich-am" || path === "/ki-tu-dac-biet"
      ? pathname === path || pathname.startsWith(`${path}/`)
      : pathname === path;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur">
      <div aria-hidden="true" className="h-1 bg-primary" />
      <div aria-hidden="true" className="h-px bg-gold/80" />
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo-mark.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-11 w-11 rounded-xl ring-1 ring-gold/60 ring-offset-2 ring-offset-ivory"
          />
          <span className="leading-tight">
            <span className="flex items-center gap-1.5 font-serif text-lg font-bold tracking-tight text-night">{SITE_NAME}<MoonMark className="h-3.5 w-3.5 text-gold-dark" /></span>
            <span className="hidden text-xs text-muted sm:block">{SITE_TAGLINE}</span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive(item.path) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors hover:bg-surface hover:text-primary xl:px-3",
                isActive(item.path)
                  ? "bg-primary/10 text-primary after:absolute after:inset-x-2.5 after:-bottom-0.5 xl:after:inset-x-3 after:h-0.5 after:rounded-full after:bg-gold"
                  : "text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            aria-expanded={searchOpen}
            aria-label="Tìm kiếm tiện ích"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-xl text-lg hover:bg-surface"
          >
            <ToolIcon name="search" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Mở menu"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-xl text-lg hover:bg-surface lg:hidden"
          >
            <ToolIcon name={menuOpen ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-line bg-surface">
          <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
            <label htmlFor="site-search" className="sr-only">
              Tìm kiếm tiện ích
            </label>
            <input
              id="site-search"
              ref={searchInputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm tiện ích: lịch âm, ngày tốt, kí tự đặc biệt…"
              className="min-h-11 w-full rounded-xl border border-line bg-ivory px-4 py-2 text-base sm:text-sm"
            />
            {results.length === 0 ? (
              <p className="py-4 text-sm text-muted">
                Không tìm thấy tiện ích phù hợp. Thử từ khóa khác nhé.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-line">
                {results.map((tool) => (
                  <li key={tool.path}>
                    <button
                      type="button"
                      onClick={() => router.push(tool.path)}
                      className="flex min-h-11 w-full items-center gap-3 py-3 text-left hover:text-primary"
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toolAccent(tool.path).icon}`}><ToolIcon name={tool.icon} className="h-5 w-5" /></span>
                      <span>
                        <span className="block text-sm font-semibold">{tool.name}</span>
                        <span className="block text-xs text-muted">{tool.description}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}

      {menuOpen ? (
        <nav aria-label="Menu di động" className="border-t border-line bg-surface lg:hidden">
          <ul className="mx-auto w-full max-w-6xl px-4 py-2 sm:px-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 font-semibold hover:bg-ivory",
                    isActive(item.path) ? "bg-primary/10 text-primary" : "text-ink",
                  )}
                >
                  {isActive(item.path) ? <MoonMark className="h-3.5 w-3.5 text-gold-dark" /> : null}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
