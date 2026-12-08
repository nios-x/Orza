import type { Metadata } from "next"

import { DemoView } from "@/components/docs/demo-view"
import { componentDocs } from "@/lib/docs/components"

// Bare demo pages for the Playwright screenshot and axe tests.
export const metadata: Metadata = { robots: { index: false } }

export function generateStaticParams() {
  return componentDocs.flatMap((doc) => doc.demos.map((demo) => ({ slug: doc.slug, demo: demo.slug })))
}

export default async function PreviewPage({ params }: PageProps<"/preview/[slug]/[demo]">) {
  const { slug, demo } = await params

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-10">
      <h1 className="sr-only">
        {slug} {demo} preview
      </h1>
      <div data-preview className="flex min-h-70 w-full max-w-2xl items-center justify-center">
        <DemoView component={slug} demo={demo} />
      </div>
    </main>
  )
}
