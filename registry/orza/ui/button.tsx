"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import type { ComponentProps, MouseEvent } from "react"

import { cn } from "@/lib/orza-utils"

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap select-none",
    "transition-[color,background-color,box-shadow,scale] duration-150 ease-standard",
    "motion-safe:not-disabled:active:scale-[0.98] active:duration-100 active:ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
    "disabled:cursor-not-allowed disabled:opacity-40",
    "aria-disabled:pointer-events-none aria-disabled:opacity-40",
    "data-loading:pointer-events-none",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        // Ink with a lit top edge and a soft lift.
        primary:
          "bg-primary text-on-primary shadow-[inset_0_1px_0_color-mix(in_oklab,var(--on-primary)_18%,transparent),0_1px_2px_var(--shadow-ambient),0_6px_16px_-6px_var(--shadow-ambient)] not-disabled:hover:bg-primary-hover",
        // A white key cap on a hairline.
        secondary:
          "bg-surface-overlay text-primary shadow-[0_0_0_1px_var(--border),0_1px_2px_var(--shadow-ambient)] not-disabled:hover:bg-surface not-disabled:hover:shadow-[0_0_0_1px_var(--border-strong),0_1px_2px_var(--shadow-ambient)]",
        ghost:
          "bg-transparent text-secondary not-disabled:hover:bg-surface-raised not-disabled:hover:text-primary",
        // The page's one signal: ink inside a 1.5px iridescent edge. On hover
        // the edge turns (transform only) and the glow comes up.
        flare: [
          "isolate overflow-hidden bg-flare text-on-flare shadow-[0_1px_2px_var(--shadow-ambient)] not-disabled:hover:shadow-glow",
          "before:absolute before:-inset-[200%] before:-z-20 before:bg-[conic-gradient(from_180deg,var(--iris-1),var(--iris-2),var(--iris-3),var(--iris-4),var(--iris-1))]",
          "motion-safe:not-disabled:hover:before:animate-iris-spin",
          "after:absolute after:inset-[1.5px] after:-z-10 after:rounded-[inherit] after:bg-flare after:transition-colors after:duration-150 not-disabled:hover:after:bg-flare-hover",
        ],
      },
      size: {
        sm: "h-8 rounded-md px-3 text-label-sm",
        md: "h-9 rounded-md px-4 text-label-md",
        lg: "h-11 rounded-lg px-5 text-label-md",
        "icon-sm": "size-8 rounded-md",
        icon: "size-9 rounded-md",
        "icon-lg": "size-11 rounded-lg",
      },
    },
    compoundVariants: [{ variant: "ghost", size: ["sm", "md"], class: "px-3" }],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (a link, say) with button styles. */
    asChild?: boolean
    /** Swap the label for a spinner, keep the width, set aria-busy. */
    loading?: boolean
  }

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "primary"}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={handleClick}
      {...(asChild ? {} : { type: "button" })}
      {...props}
    >
      {loading ? <Spinner /> : null}
      <Slot.Slottable>
        {loading && !asChild ? (
          <span className="inline-flex items-center gap-2 opacity-0">{children}</span>
        ) : (
          children
        )}
      </Slot.Slottable>
    </Comp>
  )
}

/** 14px spinner. Rotates; with reduced motion it pulses opacity instead. */
export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute inset-0 flex items-center justify-center", className)}
    >
      <svg
        viewBox="0 0 14 14"
        fill="none"
        className="size-3.5 motion-safe:animate-spin motion-reduce:animate-pulse"
      >
        <circle cx="7" cy="7" r="5.75" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M12.75 7A5.75 5.75 0 0 0 7 1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  )
}
