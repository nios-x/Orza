import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { site } from "@/lib/docs/site"
import { siteDescription, siteTitle } from "@/lib/seo"
import { themeScript } from "@/lib/theme"
import "./globals.css"

// Defaults for every page. Pages set their own title, description and
// canonical URL through pageMetadata() in lib/seo.ts. No canonical here: a
// layout's would be inherited by every page and point them all at the home page.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: siteTitle,
    template: "%s · orza",
  },
  description: siteDescription,
  applicationName: "orza",
  authors: [{ name: site.author, url: `https://github.com/${site.author}` }],
  creator: site.author,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Set these in the deployment's environment to verify the site in Google
  // Search Console and Bing Webmaster Tools with a meta tag.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  // The image itself is app/opengraph-image.tsx, which every page inherits.
  openGraph: { siteName: "orza", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}
