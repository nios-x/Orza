import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * Text input. Surface fill with a hairline; on focus the fill rises and the
 * Flare ring appears. Set aria-invalid for the error state.
 */
export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        "flex h-9 w-full min-w-0 rounded-md bg-surface px-3 text-body-md text-primary",
        "ring-1 ring-border transition-[background-color,box-shadow] duration-150 ease-standard",
        "caret-sail-text placeholder:text-tertiary selection:bg-sail selection:text-on-sail",
        "not-disabled:hover:ring-border-strong",
        "focus-visible:bg-surface-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "aria-invalid:ring-danger aria-invalid:not-disabled:hover:ring-danger",
        "read-only:bg-transparent",
        "file:mr-3 file:h-full file:border-0 file:bg-transparent file:text-label-md file:text-primary",
        className
      )}
      {...props}
    />
  )
}
