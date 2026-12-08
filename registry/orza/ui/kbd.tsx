import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/** A keyboard key, such as ⌘ or K. Group keys with KbdGroup. */
export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-xs bg-surface-raised px-1.5",
        "font-mono text-mono-md text-secondary shadow-hairline select-none",
        "[&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  )
}

/** Keys pressed together, such as ⌘ K. */
export function KbdGroup({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}
