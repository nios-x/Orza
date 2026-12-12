import type { MetadataRoute } from "next"

import { site } from "@/lib/docs/site"

export default function robots(): MetadataRoute.Robots {
  return {
    // Bare demo pages exist for tests and frames, and the API for demos.
    rules: { userAgent: "*", allow: "/", disallow: ["/preview/", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
