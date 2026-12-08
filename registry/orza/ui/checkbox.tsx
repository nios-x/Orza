"use client"

import { CheckIcon, MinusIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * Checkbox with checked, unchecked and indeterminate states. Space toggles it.
 * Pair it with a <label htmlFor>.
 */
export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox inline-flex size-4 shrink-0 items-center justify-center rounded-xs",
        "bg-surface ring-1 ring-border-strong",
        "transition-[background-color,box-shadow,color] duration-200 ease-standard",
        "not-disabled:hover:ring-tertiary",
        "data-[state=checked]:bg-primary data-[state=checked]:text-on-primary data-[state=checked]:ring-primary",
        "data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-on-primary data-[state=indeterminate]:ring-primary",
        "aria-invalid:ring-danger",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center motion-safe:data-[state=checked]:animate-fade-in motion-safe:data-[state=indeterminate]:animate-fade-in"
      >
        <CheckIcon aria-hidden className="size-3 group-data-[state=indeterminate]/checkbox:hidden" strokeWidth={2.5} />
        <MinusIcon aria-hidden className="hidden size-3 group-data-[state=indeterminate]/checkbox:block" strokeWidth={2.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
