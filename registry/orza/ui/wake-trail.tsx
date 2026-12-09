"use client"

import { useRef, type ComponentProps } from "react"

import { usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/** Minimum pointer travel, in px, between two trail dots. */
const SPACING = 8

/**
 * Current's signature piece: a short wake of Flare dots that fade and
 * shrink behind the cursor inside this area. Dots come from a small pool
 * and animate with the Web Animations API on transform and opacity only,
 * so React never re-renders while you move. Mouse and pen only; with
 * reduced motion there is no trail at all.
 */
export function WakeTrail({
  length = 18,
  fade = 600,
  className,
  children,
  onPointerMove,
  ...props
}: ComponentProps<"div"> & {
  /** Dots alive at once. */
  length?: number
  /** Milliseconds a dot takes to fade. */
  fade?: number
}) {
  const reduceMotion = usePrefersReducedMotion()
  const layer = useRef<HTMLDivElement>(null)
  const next = useRef(0)
  const last = useRef<{ x: number; y: number } | null>(null)

  return (
    <div
      data-slot="wake-trail"
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (reduceMotion || event.pointerType === "touch" || !layer.current) return
        const rect = layer.current.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < SPACING) return
        last.current = { x, y }
        const dot = layer.current.children[next.current % layer.current.children.length] as HTMLElement | undefined
        next.current++
        dot?.animate(
          [
            { opacity: 0.7, transform: `translate(${x}px, ${y}px) scale(1)` },
            { opacity: 0, transform: `translate(${x}px, ${y}px) scale(0.25)` },
          ],
          { duration: fade, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        )
      }}
      onPointerLeave={() => {
        last.current = null
      }}
      className={cn("relative isolate overflow-hidden", className)}
      {...props}
    >
      {children}
      <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-10">
        {Array.from({ length }, (_, index) => (
          <span key={index} className="absolute top-0 left-0 -mt-1.5 -ml-1.5 size-3 rounded-full bg-flare opacity-0 shadow-glow" />
        ))}
      </div>
    </div>
  )
}
