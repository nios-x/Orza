import type { MetadataRoute } from "next"

import { componentDocs } from "@/lib/docs/components"
import { site } from "@/lib/docs/site"

/** Every public page. Built from the docs data, so a new component is listed the day it lands. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/docs", "/docs/theming", "/components", "/blocks"]
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, priority: path === "" ? 1 : 0.8 })),
    ...componentDocs.map((doc) => ({ url: `${site.url}/components/${doc.slug}`, priority: 0.6 })),
  ]
}
