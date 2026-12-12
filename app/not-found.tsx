import { ArrowRightIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { Button } from "@/registry/orza/ui/button"

export const metadata: Metadata = { title: "Page not found" }

/** Every unknown address, and every notFound() in a route: the site's own 404, not Next's default. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="content"
        className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-page flex-col justify-center gap-6 px-4 py-16 sm:px-6"
      >
        <p className="font-mono text-mono-md text-sail-text">404</p>
        <h1 className="max-w-2xl text-display-lg text-primary text-balance">This page is not in the library</h1>
        <p className="max-w-[52ch] text-body-lg text-secondary text-pretty">
          Nothing lives at this address. It may have moved, or the name may be spelled another way. Search in the header
          finds any component by name.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild>
            <Link href="/components">
              Browse components
              <ArrowRightIcon aria-hidden strokeWidth={1.5} />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </main>
    </>
  )
}
