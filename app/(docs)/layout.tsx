import type { ReactNode } from "react"

import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { SiteHeader } from "@/components/site/site-header"

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto flex max-w-page px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto border-r border-border lg:block">
          <DocsSidebar />
        </aside>
        <main id="content" className="min-w-0 flex-1 py-10 lg:pl-10">
          {children}
        </main>
      </div>
    </>
  )
}
