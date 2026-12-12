import type { Metadata } from "next"

import { site } from "./docs/site"
import type { ComponentDoc } from "./docs/types"

/**
 * Search metadata, in one place. Titles lead with what people search for
 * ("React component", "Tailwind CSS", "shadcn") and stay under about 60
 * characters with the " · orza" suffix; descriptions stay under about 160.
 */

export const siteTitle = "orza: animated React components for Tailwind CSS and shadcn/ui"

export const siteDescription =
  "Free, open-source React components and blocks for Tailwind CSS v4 and shadcn/ui, with motion, WebGL shaders and dark mode. Install them with the shadcn CLI."

const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "orza: React components with the motion worked out" }

/**
 * Metadata for one page: its title and description, a canonical URL, and the
 * same values for link previews. A page's openGraph replaces the layout's
 * whole, so the shared fields are repeated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  /** Use the title as is, without the " · orza" suffix. */
  absoluteTitle?: boolean
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · orza`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "orza",
      type: path === "/" ? "website" : "article",
      locale: "en",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage.url] },
  }
}

/** "Button: React component for Tailwind CSS", or "landing page block" for a Deck block. */
export function componentTitle(doc: Pick<ComponentDoc, "name" | "kind">) {
  return `${doc.name}: ${doc.kind === "block" ? "React landing page block" : "React component"} for Tailwind CSS`
}

/** The docs description, plus how to install it when there is room. */
export function componentDescription(doc: Pick<ComponentDoc, "description">) {
  const withInstall = `${doc.description} Install it with the shadcn CLI.`
  return withInstall.length <= 160 ? withInstall : doc.description
}

/* Structured data (schema.org JSON-LD) -------------------------------------- */

const absolute = (path: string) => new URL(path, site.url).toString()

const author = { "@type": "Person", name: site.author, url: `https://github.com/${site.author}` } as const

/** The library itself, referenced by id from every component. */
export const librarySchema = {
  "@type": "SoftwareSourceCode",
  "@id": `${site.url}/#library`,
  name: "orza",
  description: siteDescription,
  url: site.url,
  codeRepository: site.github,
  programmingLanguage: ["TypeScript", "React"],
  runtimePlatform: "React 19",
  license: "https://opensource.org/licenses/MIT",
  author,
  keywords: "React components, Tailwind CSS, shadcn/ui, shadcn registry, UI library, animation, Motion, WebGL shaders, design system",
} as const

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "orza",
  alternateName: "orza UI",
  url: site.url,
  description: siteDescription,
  inLanguage: "en",
  publisher: author,
} as const

/** Breadcrumbs from the home page down, as [name, path] pairs. Google shows them in place of the URL. */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["orza", "/"] as [string, string], ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  }
}

export function componentSchema(doc: ComponentDoc, sourcePath: string) {
  return {
    "@type": "SoftwareSourceCode",
    name: `orza ${doc.name}`,
    description: doc.description,
    url: absolute(`/components/${doc.slug}`),
    codeRepository: `${site.github}/blob/main/${sourcePath}`,
    programmingLanguage: "TypeScript",
    runtimePlatform: "React 19",
    license: "https://opensource.org/licenses/MIT",
    author,
    keywords: [doc.name, "React", "Tailwind CSS", "shadcn", ...doc.tags].join(", "),
    isPartOf: { "@id": librarySchema["@id"] },
  }
}

/** A gallery page: the components it lists, in order. */
export function itemListSchema(name: string, docs: Pick<ComponentDoc, "slug" | "name">[]) {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: docs.length,
    itemListElement: docs.map((doc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: doc.name,
      url: absolute(`/components/${doc.slug}`),
    })),
  }
}
