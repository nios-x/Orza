import { Slot } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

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

const tones = {
  plain: "bg-background",
  /** The dark theme, whatever the page is in. */
  ink: "dark bg-background text-primary",
  /** Ink, in an edge of liquid metal. One per grid. */
  metal: "dark bg-background text-primary",
} as const

/**
 * One cell. Spans 4, 6, 8 or 12 of the 12 columns from md up. Give one a
 * `tone` to make it the grid's centre. Pass `asChild` with a link to make the
 * whole cell clickable: its edge turns to liquid metal under the pointer.
 */
export function BentoCell({
  span = 4,
  rows = 1,
  tone = "plain",
  asChild,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  span?: keyof typeof spans
  rows?: 1 | 2
  tone?: keyof typeof tones
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="bento-cell"
      className={cn(
        "relative flex min-w-0 flex-col gap-3 p-6",
        tones[tone],
        spans[span],
        rows === 2 && "md:row-span-2",
        // Draw the focus ring above neighbours.
        "focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {tone === "metal" ? <Quicksilver ring={2} heat={0.35} /> : asChild ? <Quicksilver ring={2} heat={0.06} onHover /> : null}
    </Comp>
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
      className={cn("text-label-sm text-sail-text", className)}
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
