import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/**
 * What a list, table or page shows when there is nothing in it yet: an
 * icon, a title that says what is missing, one line on how to fix it, and
 * at most two actions. Dashed hairline by default.
 */
export function EmptyState({
  variant = "dashed",
  className,
  ...props
}: ComponentProps<"div"> & { variant?: "dashed" | "plain" }) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex w-full flex-col items-center justify-center gap-4 rounded-lg px-6 py-12 text-center",
        variant === "dashed" && "border border-dashed border-border-strong",
        className
      )}
      {...props}
    />
  )
}

/** A 48px ink tile in an edge of liquid metal, holding one 24px Lucide icon. */
export function EmptyStateIcon({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="empty-state-icon"
      className={cn(
        "dark relative flex size-12 items-center justify-center rounded-lg bg-background text-sail",
        "[&_svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    >
      <Quicksilver ring={2} heat={0.35} />
      {children}
    </div>
  )
}

export function EmptyStateTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="empty-state-title" className={cn("text-title-md text-primary", className)} {...props} />
}

export function EmptyStateDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-state-description"
      className={cn("-mt-2 max-w-sm text-body-sm text-secondary", className)}
      {...props}
    />
  )
}

export function EmptyStateActions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn("flex flex-wrap items-center justify-center gap-2 pt-2", className)}
      {...props}
    />
  )
}
