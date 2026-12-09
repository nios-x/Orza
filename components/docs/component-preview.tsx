import type { ReactNode } from "react"

import { ArrowUpRightIcon } from "lucide-react"

import { BlockFrame } from "@/components/docs/block-frame"
import { CodeBlock } from "@/components/docs/code-block"
import { PreviewTabs } from "@/components/docs/preview-tabs"
import { DemoView } from "@/components/docs/demo-view"
import { readDemoSource } from "@/lib/docs/source"
import type { ComponentDoc, DemoDoc } from "@/lib/docs/types"
import { cn } from "@/lib/orza-utils"

/** The 280px stage a demo sits on, centred. */
export function PreviewStage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-slot="preview-stage"
      className={cn(
        "relative flex min-h-70 items-center justify-center overflow-hidden rounded-xl bg-background p-6 shadow-hairline sm:p-10",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Preview and Code tabs for one demo of a component. */
export async function ComponentPreview({ doc, demo }: { doc: ComponentDoc; demo: DemoDoc }) {
  const code = readDemoSource(doc.slug, demo.slug)

  if (doc.kind === "block") {
    const src = `/preview/${doc.slug}/${demo.slug}`
    return (
      <div className="flex flex-col gap-3">
        <PreviewTabs
          label={`${doc.name}: ${demo.title}`}
          preview={
            <div data-slot="preview-stage" className="overflow-hidden rounded-xl bg-background shadow-hairline">
              <BlockFrame src={src} title={`${doc.name}: ${demo.title}, shown at 1280px wide`} />
            </div>
          }
          code={<CodeBlock code={code} />}
        />
        <a
          href={src}
          target="_blank"
          className="inline-flex items-center gap-1 self-end rounded-sm text-label-md text-secondary transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
        >
          Open full size
          <ArrowUpRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
        </a>
      </div>
    )
  }

  return (
    <PreviewTabs
      label={`${doc.name}: ${demo.title}`}
      preview={
        <PreviewStage>
          <DemoView component={doc.slug} demo={demo.slug} />
        </PreviewStage>
      }
      code={<CodeBlock code={code} />}
    />
  )
}
