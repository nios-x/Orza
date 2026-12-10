import type { Metadata } from "next"

import { DemoView } from "@/components/docs/demo-view"
import { componentDocs, getComponentDoc } from "@/lib/docs/components"

// Bare demo pages for the Playwright screenshot and axe tests, and the frames
// that show Deck blocks at desktop width.
export const metadata: Metadata = { robots: { index: false } }

// Opened by tests and frames, never navigated to, so it needs no instant shell.
export const instant = false

export function generateStaticParams() {
  return componentDocs.flatMap((doc) => doc.demos.map((demo) => ({ slug: doc.slug, demo: demo.slug })))
}

export default async function PreviewPage({ params }: PageProps<"/preview/[slug]/[demo]">) {
  const { slug, demo } = await params
  const heading = (
    <h1 className="sr-only">
      {slug} {demo} preview
    </h1>
  )

  // A block is a full-width page section: no stage, no centring.
  if (getComponentDoc(slug)?.kind === "block") {
    return (
      <main data-preview className="bg-background">
        {heading}
        <DemoView component={slug} demo={demo} />
      </main>
    )
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-10">
      {heading}
      <div data-preview className="flex min-h-70 w-full max-w-2xl items-center justify-center">
        <DemoView component={slug} demo={demo} />
      </div>
    </main>
  )
}
