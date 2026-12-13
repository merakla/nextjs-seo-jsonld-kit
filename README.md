# @merakla/nextjs-seo-jsonld-kit

Zero-dependency, XSS-safe **Schema.org JSON-LD** builders for Next.js 16 App Router and React 19, maintained by [Merakla Studio](https://merakla.com/products/nextjs-seo-jsonld-kit).

## Usage

```tsx
import {
  buildBreadcrumbJsonLd,
  buildSoftwareAppJsonLd,
  serializeJsonLd,
} from "@merakla/nextjs-seo-jsonld-kit"

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  )
}
```
