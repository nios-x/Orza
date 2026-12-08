import type { Metadata } from "next"

import { PreviewTile } from "@/components/docs/preview-tile"
import { componentDocs, docsByFamily } from "@/lib/docs/components"

export const metadata: Metadata = {
  title: "Components",
  description: "Every orza component with a live preview, a Copy prompt button and a one-line install.",
}

export default function ComponentsPage() {
  return (
    <div className="flex flex-col gap-14">
      <header className="flex max-w-2xl flex-col gap-4">
        <p className="font-mono text-eyebrow text-tertiary uppercase">Components</p>
        <h1 className="text-headline-lg text-primary">The library</h1>
        <p className="text-body-lg text-secondary">
          {componentDocs.length} components so far, in six families. Each one installs with a single command, and Copy
          prompt hands it to your coding agent.
        </p>
      </header>

      {docsByFamily().map(({ family, docs }) => (
        <section key={family.slug} aria-labelledby={`family-${family.slug}`} className="flex flex-col gap-6">
          <div className="flex items-baseline gap-3 border-b border-border pb-3">
            <h2 id={`family-${family.slug}`} className="text-headline-sm text-primary">
              {family.name}
            </h2>
            <p className="font-mono text-eyebrow text-tertiary uppercase">
              {family.number} / {family.summary}
            </p>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {docs.map((doc) => (
              <PreviewTile key={doc.slug} doc={doc} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
