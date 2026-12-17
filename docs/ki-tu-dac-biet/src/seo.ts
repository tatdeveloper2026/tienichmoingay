/** Dựng <head> (meta, canonical, JSON-LD) cho route TanStack. Không phụ thuộc giao diện. */
import { SITE, absoluteUrl } from "./site-config";
import type { FaqItem, ToolPage } from "@/data/types";
import { toolPath } from "@/data/pages";

type Meta = Record<string, string>;
type Link = { rel: string; href: string; hreflang?: string };
type Script = { type: string; children: string };
export interface HeadConfig {
  meta: Meta[];
  links: Link[];
  scripts: Script[];
}

export function basicMeta(o: { title: string; description: string; path: string }): Meta[] {
  const url = absoluteUrl(o.path);
  const image = absoluteUrl(SITE.ogImage);
  return [
    { title: o.title },
    { name: "description", content: o.description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: "vi_VN" },
    { property: "og:title", content: o.title },
    { property: "og:description", content: o.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: o.title },
    { name: "twitter:description", content: o.description },
    { name: "twitter:image", content: image },
  ];
}

export function canonical(path: string): Link[] {
  return [{ rel: "canonical", href: absoluteUrl(path) }];
}

const ld = (data: unknown): Script => ({ type: "application/ld+json", children: JSON.stringify(data) });

export function websiteSchema(): Script {
  return ld({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.locale,
    description: SITE.tagline,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  });
}

export function organizationSchema(): Script {
  return ld({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    description: SITE.tagline,
    ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.url) } : {}),
  });
}

export function webAppSchema(o: { name: string; description: string; path: string }): Script {
  return ld({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: o.name,
    description: o.description,
    url: absoluteUrl(o.path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    inLanguage: SITE.locale,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
  });
}

export function faqSchema(faqs: FaqItem[]): Script {
  return ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Script {
  return ld({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  });
}

/** Breadcrumb của 1 trang công cụ (dùng cho cả UI lẫn schema). */
export function toolBreadcrumb(p: ToolPage): { name: string; path: string }[] {
  const crumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Kí tự đặc biệt", path: toolPath("") },
  ];
  if (p.slug) crumbs.push({ name: p.h1, path: toolPath(p.slug) });
  return crumbs;
}

export function buildToolHead(p: ToolPage): HeadConfig {
  const path = toolPath(p.slug);
  return {
    meta: basicMeta({ title: p.metaTitle, description: p.metaDescription, path }),
    links: canonical(path),
    scripts: [
      webAppSchema({ name: p.h1, description: p.metaDescription, path }),
      faqSchema(p.faqs),
      breadcrumbSchema(toolBreadcrumb(p)),
    ],
  };
}

export function buildStaticHead(o: { title: string; description: string; path: string }): HeadConfig {
  return { meta: basicMeta(o), links: canonical(o.path), scripts: [] };
}
