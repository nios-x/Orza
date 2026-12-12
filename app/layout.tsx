import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { themeScript } from "@/lib/theme"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://orza.rwaft.live"),
  title: {
    default: "orza",
    template: "%s · orza",
  },
  description:
    "Monochrome, motion-first React components for Rwaft. Install them with the shadcn CLI, then own the code.",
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
