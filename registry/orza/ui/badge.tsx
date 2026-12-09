import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

export const badgeVariants = cva(
  [
    "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-label-sm whitespace-nowrap",
    "transition-[color,background-color] duration-150 ease-standard",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        default: "bg-surface-raised text-secondary [a&]:hover:text-primary",
        // Light Flare on its own tint falls just under 4.5:1 on surface, so light
        // text steps down to flare-hover (about 7:1).
        flare: "bg-flare-muted text-flare [.light_&]:text-flare-hover",
        outline: "text-secondary shadow-hairline [a&]:hover:text-primary",
        // Status colours are for state only (deploy ready, build failed).
        info: "bg-info/12 text-info",
        success: "bg-success/12 text-success",
        warning: "bg-warning/12 text-warning",
        danger: "bg-danger/12 text-danger",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    /** Show a 6px status dot in the current colour. */
    dot?: boolean
  }

export function Badge({ className, variant, asChild = false, dot = false, children, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-current" /> : null}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}
