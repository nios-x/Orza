"use client"

import { Tabs } from "radix-ui"
import type { ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

const triggerClass = cn(
  "relative inline-flex h-9 items-center px-1 text-label-md text-tertiary transition-colors",
  "hover:text-primary data-[state=active]:text-primary",
  "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-transparent data-[state=active]:after:bg-primary",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
)

/** Preview and Code tabs around one demo. */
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
    <Tabs.Root defaultValue="preview" className={cn("flex flex-col gap-4", className)}>
      <Tabs.List aria-label={`${label} demo`} className="flex gap-5 border-b border-border">
        <Tabs.Trigger value="preview" className={triggerClass}>
          Preview
        </Tabs.Trigger>
        <Tabs.Trigger value="code" className={triggerClass}>
          Code
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="preview" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare">
        {preview}
      </Tabs.Content>
      <Tabs.Content value="code" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare">
        {code}
      </Tabs.Content>
    </Tabs.Root>
  )
}
