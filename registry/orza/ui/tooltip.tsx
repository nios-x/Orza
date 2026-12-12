"use client"

import { Tooltip as TooltipPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/** Wrap the app (or a section) once. Shares the open delay between tooltips. */
export function TooltipProvider({
  delayDuration = 300,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
}

export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

export function TooltipTrigger(props: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/**
 * An ink label on paper, and off-white in the dark theme. Opens on hover and
 * on keyboard focus; Escape closes it.
 */
export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 inline-flex w-fit max-w-xs items-center gap-2 rounded-sm bg-primary px-2 py-1",
          "text-label-sm text-balance text-on-primary",
          "origin-(--radix-tooltip-content-transform-origin)",
          "motion-safe:data-[state=delayed-open]:animate-enter motion-safe:data-[state=instant-open]:animate-enter motion-safe:data-[state=closed]:animate-exit",
          "motion-reduce:data-[state=delayed-open]:animate-fade-in motion-reduce:data-[state=instant-open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out",
          "[&_[data-slot=kbd]]:bg-on-primary/12 [&_[data-slot=kbd]]:text-sail-inverse [&_[data-slot=kbd]]:shadow-none",
          className
        )}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}
