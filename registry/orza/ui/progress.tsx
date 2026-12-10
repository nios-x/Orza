"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Progress as ProgressPrimitive } from "radix-ui"
import { useId, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

const indicatorVariants = cva("h-full rounded-full", {
  variants: {
    variant: {
      // Liquid metal, hotter and faster for the one that is live.
      default: "relative",
      flare: "relative",
      success: "bg-success",
      danger: "bg-danger",
    },
  },
  defaultVariants: { variant: "default" },
})

/**
 * A 6px bar (3px at size sm). With a value it fills by moving the
 * indicator (transform only). Without one it is indeterminate: a segment
 * slides across, or, with reduced motion, the whole track shows dimmed.
 * The bar is liquid metal; the flare variant is thicker and molten, for work
 * that is running now.
 */
export function Progress({
  value,
  max = 100,
  variant,
  size = "md",
  label,
  showValue = false,
  className,
  ...props
}: Omit<ComponentProps<typeof ProgressPrimitive.Root>, "value"> &
  VariantProps<typeof indicatorVariants> & {
    /** 0 to max. Leave out or pass null while the amount is unknown. */
    value?: number | null
    size?: "sm" | "md"
    /** Visible label above the bar. Without one, pass aria-label. */
    label?: ReactNode
    /** Shows the percentage at the end of the label row. */
    showValue?: boolean
  }) {
  const labelId = useId()
  const determinate = typeof value === "number"
  const percent = determinate ? Math.min(100, Math.max(0, (value / max) * 100)) : 0
  const wrapped = Boolean(label) || showValue

  const bar = (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={determinate ? value : null}
      max={max}
      aria-labelledby={label ? labelId : undefined}
      className={cn(
        "relative w-full overflow-hidden rounded-full bg-border",
        size === "sm" ? "h-[3px]" : variant === "flare" ? "h-2.5" : "h-1.5",
        !wrapped && className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          indicatorVariants({ variant }),
          determinate
            ? "w-full transition-[translate] duration-200 ease-standard motion-reduce:transition-none"
            : "w-2/5 motion-safe:animate-progress motion-reduce:w-full motion-reduce:opacity-40 [[data-orza-paused]_&]:[animation-play-state:paused]"
        )}
        style={determinate ? { translate: `${percent - 100}% 0` } : undefined}
      >
        {variant === "success" || variant === "danger" ? null : variant === "flare" ? (
          <Quicksilver heat={0.9} flow={2.2} size={56} />
        ) : (
          <Quicksilver heat={0.7} size={56} />
        )}
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  )

  if (!wrapped) return bar

  return (
    <div data-slot="progress-field" className={cn("flex w-full flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span id={labelId} className="text-label-sm text-secondary">
          {label}
        </span>
        {showValue && determinate ? (
          <span aria-hidden className="font-mono text-mono-md text-primary tabular-nums">
            {Math.round(percent)}%
          </span>
        ) : null}
      </div>
      {bar}
    </div>
  )
}
