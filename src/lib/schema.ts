// Shared JSON-LD builders used across category, brand, and listing pages.
// Keeping this in one place means every CollectionPage/ItemList/BreadcrumbList
// combination follows the same shape (see src/app/mantels/[slug]/page.tsx for
// the original inline pattern this generalizes).

import { SITE_URL, business } from "@/lib/business-data";

export function collectionPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; url: string }[];
  items?: { name: string; url: string; image?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${opts.url}#collection`,
        url: opts.url,
        name: opts.name,
        description: opts.description,
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}#website`, url: SITE_URL, name: business.name },
        breadcrumb: { "@id": `${opts.url}#breadcrumb` },
        ...(opts.items?.length
          ? {
              mainEntity: {
                "@type": "ItemList",
                "@id": `${opts.url}#itemlist`,
                numberOfItems: opts.items.length,
                itemListElement: opts.items.map((item, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: item.name,
                  url: item.url,
                  ...(item.image
                    ? { image: item.image.startsWith("http") ? item.image : `${SITE_URL}${item.image}` }
                    : {}),
                })),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${opts.url}#breadcrumb`,
        itemListElement: opts.breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.url,
        })),
      },
    ],
  };
}

export function faqPageSchema(url: string, faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
