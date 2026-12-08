import type { ReactNode } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/orza/ui/tabs"

/** Preview and Code tabs around one demo, on orza's own Tabs. */
export function PreviewTabs({
  label,
  preview,
  code,
  className,
}: {
  label: string
  preview: ReactNode
  code: ReactNode
  className?: string
}) {
  return (
    <Tabs defaultValue="preview" className={className}>
      <TabsList aria-label={`${label} demo`}>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">{preview}</TabsContent>
      <TabsContent value="code">{code}</TabsContent>
    </Tabs>
  )
}
