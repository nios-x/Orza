import type { ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/** The grey stage with a faint 24px grid that previews sit on. */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate flex items-center justify-center overflow-hidden rounded-xl bg-surface shadow-hairline",
        "bg-[linear-gradient(to_right,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px)] bg-[size:24px_24px] bg-[position:center]",
        className
      )}
    >
      {/* Light falls off towards the edges of the stage. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_50%_45%,transparent,var(--surface))]" />
      {children}
    </div>
  )
}

/**
 * A soft device frame for a live composition: paper card, generous radius,
 * a lifted shadow and crossing guide lines, like a product shot.
 */
export function Device({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      inert
      className={cn(
        "relative isolate flex flex-col gap-4 overflow-hidden rounded-[28px] bg-surface-overlay p-5 shadow-[0_0_0_1px_var(--border),0_2px_4px_var(--shadow-ambient),0_24px_48px_-24px_var(--shadow-deep)]",
        className
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-px bg-border" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-px bg-border" />
      {children}
    </div>
  )
}
