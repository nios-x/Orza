"use client"

import { motion, useMotionValue, useSpring } from "motion/react"
import { Slot } from "radix-ui"
import { useRef, type ComponentProps, type PointerEvent } from "react"

import { spring, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/** Diameter of the light, in px: a 400px circle that fades out by 40%. */
const SIZE = 320

/**
 * A card with a soft light that follows the cursor. The light is a radial
 * gradient on its own layer, moved with transform on a float spring, so
 * nothing repaints the card. It fades in on hover and on keyboard focus
 * inside the card. With reduced motion it does not follow: it sits at the
 * top centre and only fades.
 *
 * Use it on gallery tiles and pricing cards, never on forms.
 */
export function SpotlightCard({
  asChild,
  className,
  children,
  onPointerMove,
  ...props
}: ComponentProps<"div"> & { asChild?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const springOptions = { stiffness: spring.float.stiffness, damping: spring.float.damping }
  const x = useSpring(useMotionValue(0), springOptions)
  const y = useSpring(useMotionValue(0), springOptions)
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      ref={ref}
      data-slot="spotlight-card"
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event)
        if (reduceMotion || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        x.set(event.clientX - rect.left - SIZE / 2)
        y.set(event.clientY - rect.top - SIZE / 2)
      }}
      className={cn(
        "group/spotlight relative isolate overflow-hidden rounded-xl bg-surface p-6 shadow-hairline",
        "transition-shadow duration-150 ease-standard hover:shadow-raised",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        className
      )}
      {...props}
    >
      {children}
      <motion.span
        aria-hidden
        data-slot="spotlight"
        style={{ x, y }}
        className={cn(
          "pointer-events-none absolute top-0 left-0 -z-10 size-80 rounded-full opacity-0",
          "bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--iris-2)_14%,transparent),transparent)]",
          "transition-opacity duration-300 ease-standard group-hover/spotlight:opacity-100 group-focus-within/spotlight:opacity-100",
          // Reduced motion: it never follows, so park it at the top centre.
          "motion-reduce:left-1/2 motion-reduce:-translate-x-1/2 motion-reduce:-translate-y-1/2"
        )}
      />
    </Comp>
  )
}
