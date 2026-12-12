import type { ReactNode } from "react"

import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { SiteHeader } from "@/components/site/site-header"

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* The first stop for the keyboard: past the header and the sidebar's links. */}
      <a
        href="#content"
        className="sr-only rounded-md bg-primary px-3 py-2 text-label-md text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
      >
        Skip to content
      </a>
      <SiteHeader />
      <div className="mx-auto flex max-w-page px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto border-r border-border lg:block">
          <DocsSidebar />
        </aside>
        <main id="content" tabIndex={-1} className="min-w-0 flex-1 py-10 outline-none lg:pl-10">
          {children}
        </main>
      </div>
    </>
  )
}
