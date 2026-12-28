import { SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from "./site";

/** JSON-LD builders. Structured data always matches visible content. */

export type JsonLdObject = Record<string, unknown>;

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "tienichmoingay.com",
        description: `${SITE_TAGLINE}: tra cứu lịch âm, lịch vạn niên, ngày tốt và đổi ngày âm dương miễn phí.`,
        inLanguage: "vi-VN",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo-horizontal.png`,
        },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function webPageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  application?: boolean;
}): JsonLdObject {
  const url = absoluteUrl(options.path);
  // Breadcrumb chỉ khi trang có hiển thị breadcrumb (≥ 2 mục) — trang chủ không có.
  // Tham chiếu @id cũng phải bỏ theo, không GSC báo "itemListElement bị thiếu" (28/12).
  const hasBreadcrumb = options.breadcrumbs.length > 1;
  const graph: JsonLdObject[] = [
    {
      "@type": options.application ? "WebApplication" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: options.name,
      description: options.description,
      inLanguage: "vi-VN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      ...(options.application
        ? {
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web",
            browserRequirements: "Requires JavaScript",
            offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
          }
        : {}),
    },
    ...(hasBreadcrumb
      ? [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: options.breadcrumbs.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: absoluteUrl(item.path),
            })),
          },
        ]
      : []),
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

export function faqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
