import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * One full-bleed band, shared by every Deck block: a hairline across the top
 * and the 1200px container, whose edges line up with Navbar's. Square edges,
 * 96px of air (64px on mobile).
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
    <section data-slot="deck-section" className="relative isolate border-t border-border" {...props}>
      {bleed}
      <div
        className={cn("relative mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-24", className)}
      >
        {children}
      </div>
    </section>
  )
}

/** Heading and one line of lead text that open a section, with an optional eyebrow. */
export function DeckHeader({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: {
  eyebrow?: ReactNode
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
      {eyebrow ? <p className="font-mono text-eyebrow text-tertiary uppercase">{eyebrow}</p> : null}
      <h2 className="max-w-3xl font-display text-headline-md text-primary sm:text-headline-lg">{title}</h2>
      {description ? <p className="max-w-[60ch] text-body-lg text-secondary">{description}</p> : null}
    </div>
  )
}
