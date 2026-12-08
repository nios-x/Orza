"use client"

import { Switch as SwitchPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * On/off toggle. Space toggles it. The thumb slides over 200ms; with reduced
 * motion it moves without animating.
 */
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group/switch inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5",
        "bg-surface-overlay ring-1 ring-border-strong",
        "transition-[background-color,box-shadow] duration-200 ease-standard",
        "not-disabled:hover:ring-tertiary",
        "data-[state=checked]:bg-primary data-[state=checked]:ring-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-secondary shadow-hairline",
          "transition-[translate,background-color] duration-200 ease-standard motion-reduce:transition-none",
          "data-[state=checked]:translate-x-4 data-[state=checked]:bg-on-primary data-[state=checked]:shadow-none"
        )}
      />
    </SwitchPrimitive.Root>
  )
}
