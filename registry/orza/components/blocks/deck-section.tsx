import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/** The small `+` where a section line crosses the dashed container edge. */
function Crosshair({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute z-10 size-[9px]", className)}>
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-border-strong" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-border-strong" />
    </span>
  )
}

/**
 * One full-bleed band of the page grid, shared by every Deck block: a
 * hairline across the top, dashed lines down the 1200px container edges and
 * a crosshair where they meet. Square edges, 96px of air (64px on mobile).
 */
export function DeckSection({
  className,
  children,
  bleed,
  ...props
}: ComponentProps<"section"> & {
  /** Content that spans the full band width, behind the container (such as light rays). */
  bleed?: ReactNode
}) {
  return (
    <section data-slot="deck-section" className="relative isolate border-t border-border px-4 sm:px-6" {...props}>
      {bleed}
      <div
        className={cn(
          "relative mx-auto max-w-page border-x border-dashed border-border px-4 py-16 sm:px-12 sm:py-24",
          className
        )}
      >
        <Crosshair className="-top-[5px] -left-[5px]" />
        <Crosshair className="-top-[5px] -right-[5px]" />
        {children}
      </div>
    </section>
  )
}

/** Eyebrow, heading and one line of lead text that open a section. */
export function DeckHeader({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: {
  eyebrow: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: "start" | "center"
  className?: string
}) {
  return (
    <div
      data-slot="deck-header"
      className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}
    >
      <p className="font-mono text-eyebrow text-tertiary uppercase">{eyebrow}</p>
      <h2 className="max-w-3xl font-display text-headline-md font-normal text-primary sm:text-headline-lg">{title}</h2>
      {description ? <p className="max-w-[60ch] text-body-lg text-secondary">{description}</p> : null}
    </div>
  )
}
