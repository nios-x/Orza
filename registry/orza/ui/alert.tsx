"use client"

import { XIcon } from "lucide-react"
import type { ComponentProps, CSSProperties, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"

type AlertVariant = "default" | "info" | "success" | "warning" | "danger"

/**
 * A message that stays on the page until its cause is fixed: a failed check,
 * a quota close to its limit, a change that needs a redeploy. Overlay paper
 * with a hairline. A status variant adds the Beacon mark for that status, so
 * it reads without colour, and a 3px edge on the left in the status colour.
 * Warning and danger are announced (role="alert"); the others are not.
 */
export function Alert({
  variant = "default",
  icon,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  style,
  children,
  ...props
}: ComponentProps<"div"> & {
  variant?: AlertVariant
  /** Replaces the status mark, such as a Lucide icon for the default variant. */
  icon?: ReactNode
  /** Shows a close button that calls this. */
  onDismiss?: () => void
  dismissLabel?: string
}) {
  const mark = icon ?? (variant === "default" ? null : <Beacon status={variant} />)

  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : undefined}
      data-slot="alert"
      data-variant={variant}
      style={{ "--alert-tone": variant === "default" ? "transparent" : `var(--${variant})`, ...style } as CSSProperties}
      className={cn(
        "relative flex w-full items-start gap-3 rounded-lg bg-surface-overlay p-4 text-left",
        "shadow-[inset_3px_0_0_var(--alert-tone),0_0_0_1px_var(--border)]",
        onDismiss && "pr-12",
        "[&_[data-slot=alert-icon]>svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {mark ? (
        <span data-slot="alert-icon" className="flex h-5 shrink-0 items-center text-secondary">
          {mark}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      {onDismiss ? (
        <button
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className={cn(
            "absolute top-3 right-3 inline-flex size-7 items-center justify-center rounded-sm text-tertiary",
            "transition-colors duration-150 ease-standard hover:bg-surface-raised hover:text-primary",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          )}
        >
          <XIcon aria-hidden className="size-4" strokeWidth={1.5} />
        </button>
      ) : null}
    </div>
  )
}

export function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="alert-title" className={cn("text-label-md text-primary", className)} {...props} />
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("text-body-sm text-secondary [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4", className)} {...props} />
}

/** One or two actions under the text. */
export function AlertActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-actions" className={cn("flex flex-wrap items-center gap-2 pt-2", className)} {...props} />
}
