import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A multi-line text field that looks like Input: surface fill, hairline, and
 * on focus the fill rises and the Flare ring appears. It grows with what is
 * written (CSS field-sizing, no script) up to 320px, then scrolls. Set
 * aria-invalid for the error state.
 */
export function Textarea({
  className,
  autoResize = true,
  ...props
}: ComponentProps<"textarea"> & {
  /** Grow with the text, from 80px up to 320px. Off, it is a fixed box the user can resize. */
  autoResize?: boolean
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full min-w-0 rounded-md bg-surface px-3 py-2 text-body-md text-primary",
        "ring-1 ring-border transition-[background-color,box-shadow] duration-150 ease-standard",
        "caret-sail-text placeholder:text-tertiary selection:bg-sail selection:text-on-sail",
        "not-disabled:hover:ring-border-strong",
        "focus-visible:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "aria-invalid:ring-danger aria-invalid:not-disabled:hover:ring-danger",
        "read-only:bg-transparent",
        autoResize ? "max-h-80 resize-none field-sizing-content" : "resize-y",
        className
      )}
      {...props}
    />
  )
}
