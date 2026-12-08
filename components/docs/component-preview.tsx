import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { PreviewTabs } from "@/components/docs/preview-tabs"
import { demoPath, demos } from "@/components/demos"
import { readSource } from "@/lib/docs/source"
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

export function getDemo(component: string, demo: string) {
  const Demo = demos[component]?.[demo]
  if (!Demo) notFound()
  return Demo
}

/** Preview and Code tabs for one demo of a component. */
export async function ComponentPreview({ doc, demo }: { doc: ComponentDoc; demo: DemoDoc }) {
  const Demo = getDemo(doc.slug, demo.slug)
  const code = readSource(demoPath(doc.slug, demo.slug))

  return (
    <PreviewTabs
      label={`${doc.name}: ${demo.title}`}
      preview={
        <PreviewStage>
          <Demo />
        </PreviewStage>
      }
      code={<CodeBlock code={code} />}
    />
  )
}
