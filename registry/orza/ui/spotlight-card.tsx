import { Slot } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/**
 * A card whose edge turns to liquid metal under the pointer: chrome all the way
 * round, and molten orange at the part nearest the cursor. It fades in on hover
 * and on keyboard focus inside the card. `lit` keeps it on, for the one card
 * that matters. With reduced motion the metal holds still and only fades.
 *
 * Use it on gallery tiles and pricing cards, never on forms.
 */
export function SpotlightCard({
  asChild,
  lit = false,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  asChild?: boolean
  /** Keep the edge on, not only under the pointer. */
  lit?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="spotlight-card"
      className={cn(
        "relative overflow-hidden rounded-xl bg-surface-overlay p-6 shadow-hairline",
        "transition-shadow duration-150 ease-standard hover:shadow-raised",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      <Quicksilver data-slot="spotlight" ring={2} heat={lit ? 0.45 : 0.06} onHover={!lit} />
    </Comp>
  )
}
