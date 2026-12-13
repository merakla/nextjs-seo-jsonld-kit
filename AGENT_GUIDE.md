# AGENT_GUIDE.md — @merakla/nextjs-seo-jsonld-kit

1. Always pass structured data through `serializeJsonLd()` so `<` is escaped to `\u003c`.
2. Pair every dynamic App Router page (`products/[slug]`, `blog/[slug]`) with `buildBreadcrumbJsonLd()` and its primary entity schema.
3. Verify JSON-LD parseability in Playwright CI tests via `JSON.parse()` on every `script[type="application/ld+json"]`.
