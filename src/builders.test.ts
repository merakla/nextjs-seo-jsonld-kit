import { describe, expect, it } from "vitest"

import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareAppJsonLd,
  serializeJsonLd,
} from "./index"

describe("@merakla/nextjs-seo-jsonld-kit", () => {
  it("escapes closing script tags safely in serializeJsonLd", () => {
    const out = serializeJsonLd({
      "@type": "Organization",
      name: "</script><script>alert(1)</script>",
    })
    expect(out).not.toContain("</script>")
    expect(out).toContain("\\u003c/script>")
  })

  it("builds valid BreadcrumbList, FAQPage, Organization, and SoftwareApplication schemas", () => {
    const crumbs = buildBreadcrumbJsonLd("https://merakla.com/", [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
    ])
    expect(crumbs["@type"]).toBe("BreadcrumbList")

    const faq = buildFaqJsonLd([{ question: "Q?", answer: "A." }])
    expect(faq["@type"]).toBe("FAQPage")

    const org = buildOrganizationJsonLd({
      name: "Merakla Studio",
      url: "https://merakla.com",
    })
    expect(org["@type"]).toBe("Organization")

    const app = buildSoftwareAppJsonLd({
      name: "Medusa Suite",
      description: "Fast storefront",
      url: "https://merakla.com/products/medusa-commerce-suite",
      price: 69,
    })
    expect(app["@type"]).toBe("SoftwareApplication")
  })
})
