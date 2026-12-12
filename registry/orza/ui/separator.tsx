import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A 1px hairline between groups of content, across or down. With children
 * it carries a short label in the middle, such as "or". Decorative by
 * default, so screen readers skip it; set `decorative={false}` when it
 * separates sections that matter on their own.
 */
export function Separator({
  orientation = "horizontal",
  decorative = true,
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  orientation?: "horizontal" | "vertical"
  /** Hidden from assistive tech. Turn off to announce it as a separator. */
  decorative?: boolean
  /** A short label in the middle of a horizontal rule. */
  children?: ReactNode
}) {
  const semantics = decorative
    ? { role: "none" as const }
    : { role: "separator" as const, "aria-orientation": orientation === "vertical" ? ("vertical" as const) : undefined }

  if (children && orientation === "horizontal") {
    return (
      <div
        data-slot="separator"
        data-orientation={orientation}
        className={cn("flex w-full items-center gap-3 text-label-sm text-tertiary", className)}
        {...props}
      >
        <span aria-hidden className="h-px flex-1 bg-border" />
        <span data-slot="separator-label" className="shrink-0">
          {children}
        </span>
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
    )
  }

  return (
    <div
      data-slot="separator"
      data-orientation={orientation}
      {...semantics}
      className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch", className)}
      {...props}
    />
  )
}
