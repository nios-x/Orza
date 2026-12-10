"use client"

import { Switch as SwitchPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/**
 * On/off toggle. Space toggles it. The thumb slides over 200ms; with reduced
 * motion it moves without animating.
 */
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group/switch relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5",
        "bg-surface-overlay ring-1 ring-border-strong",
        "transition-[background-color,box-shadow] duration-200 ease-standard",
        "not-disabled:hover:ring-tertiary",
        "data-[state=checked]:ring-transparent",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      {/* On: the track fills with molten metal. */}
      <Quicksilver
        heat={0.75}
        size={30}
        className="opacity-0 transition-opacity duration-200 group-data-[state=checked]/switch:opacity-100 motion-reduce:transition-none"
      />
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative block size-4 rounded-full bg-secondary shadow-hairline",
          "transition-[translate,background-color] duration-200 ease-standard motion-reduce:transition-none",
          "data-[state=checked]:translate-x-4 data-[state=checked]:bg-background data-[state=checked]:shadow-[inset_0_0_0_2px_var(--primary)]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}
