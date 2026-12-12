"use client"

import { Popover as PopoverPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

export function Popover(props: ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

export function PopoverTrigger(props: ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

/** Positions the panel against something other than the trigger. */
export function PopoverAnchor(props: ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export function PopoverClose(props: ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

/**
 * A small panel of controls next to its trigger, on the overlay surface. It
 * takes focus when it opens; Escape or a click outside closes it and gives
 * focus back to the trigger. For a label on hover use Tooltip, and for a list
 * of actions use Dropdown Menu.
 */
export function PopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 rounded-lg bg-surface-overlay p-4 text-primary shadow-overlay outline-none",
          "origin-(--radix-popover-content-transform-origin)",
          "motion-safe:data-[state=open]:animate-enter motion-safe:data-[state=closed]:animate-exit",
          "motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out",
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

/** A title line at the top of a popover. */
export function PopoverTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="popover-title" className={cn("text-label-md text-primary", className)} {...props} />
}

export function PopoverDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="popover-description" className={cn("text-body-sm text-secondary", className)} {...props} />
}
