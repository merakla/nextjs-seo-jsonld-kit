export type JsonLdObject = Record<string, unknown>

/**
 * Safely serializes JSON-LD for inline <script type="application/ld+json">
 * by escaping "<" to prevent premature </script> injection.
 */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function buildOrganizationJsonLd(input: {
  name: string
  url: string
  logo?: string
  email?: string
  description?: string
  sameAs?: string[]
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    ...input,
  }
}

export function buildBreadcrumbJsonLd(
  siteUrl: string,
  items: { name: string; path: string }[]
): JsonLdObject {
  const base = siteUrl.replace(/\/$/, "")
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${base}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  }
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildSoftwareAppJsonLd(input: {
  name: string
  description: string
  url: string
  price: number | string
  priceCurrency?: string
  applicationCategory?: string
  operatingSystem?: string
  availability?: "InStock" | "PreOrder"
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    description: input.description,
    url: input.url,
    applicationCategory: input.applicationCategory ?? "BusinessApplication",
    operatingSystem: input.operatingSystem ?? "Web",
    offers: {
      "@type": "Offer",
      price: String(input.price),
      priceCurrency: input.priceCurrency ?? "USD",
      availability: `https://schema.org/${input.availability ?? "InStock"}`,
      url: input.url,
    },
  }
}
