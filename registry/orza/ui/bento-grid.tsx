import { Slot } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A 12-column feature grid. Cells share a 1px gap that shows the border
 * colour, so the whole grid reads as one cut sheet with square edges.
 * One column under md.
 */
export function BentoGrid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="bento-grid"
      className={cn("grid w-full grid-cols-1 gap-px bg-border shadow-hairline md:grid-cols-12", className)}
      {...props}
    />
  )
}

const spans = {
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
} as const

/**
 * One cell. Spans 4, 6, 8 or 12 of the 12 columns from md up. Pass
 * `asChild` with a link to make the whole cell clickable.
 */
export function BentoCell({
  span = 4,
  rows = 1,
  asChild,
  className,
  ...props
}: ComponentProps<"div"> & { span?: keyof typeof spans; rows?: 1 | 2; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="bento-cell"
      className={cn(
        "relative flex min-w-0 flex-col gap-3 bg-background p-6",
        spans[span],
        rows === 2 && "md:row-span-2",
        // Link cells: lift to the surface on hover, and draw the ring above neighbours.
        "[a&]:transition-colors [a&]:duration-150 [a&]:ease-standard [a&]:hover:bg-surface",
        "focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
      {...props}
    />
  )
}

/** Room for an illustration or a live component, above the text. */
export function BentoCellVisual({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="bento-cell-visual"
      className={cn("mb-3 flex min-h-32 flex-1 items-center justify-center", className)}
      {...props}
    />
  )
}

export function BentoCellEyebrow({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="bento-cell-eyebrow"
      className={cn("font-mono text-eyebrow text-tertiary uppercase", className)}
      {...props}
    />
  )
}

export function BentoCellTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="bento-cell-title" className={cn("text-title-md text-primary", className)} {...props} />
}

export function BentoCellDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="bento-cell-description"
      className={cn("max-w-prose text-body-sm text-secondary", className)}
      {...props}
    />
  )
}
