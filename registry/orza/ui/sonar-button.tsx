"use client"

import { motion } from "motion/react"
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"

import { usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"
import { Button, type ButtonProps } from "@/registry/orza/ui/button"

type Ping = { id: number; x: number; y: number; radius: number }

export type SonarButtonProps = Omit<ButtonProps, "asChild">

/**
 * Button whose press sends a sonar ring out from the click point. Keyboard
 * presses ping from the centre. With reduced motion there is no ring.
 * Animates transform and opacity only.
 */
export function SonarButton({
  className,
  children,
  onPointerDown,
  onKeyDown,
  disabled,
  loading,
  ...props
}: SonarButtonProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [pings, setPings] = useState<Ping[]>([])
  const nextId = useRef(0)

  function ping(element: HTMLElement, clientX?: number, clientY?: number) {
    if (reduceMotion || disabled || loading) return
    const rect = element.getBoundingClientRect()
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top
    // Reach the farthest corner so the ring sweeps the whole button.
    const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))
    const id = nextId.current++
    setPings((current) => [...current.slice(-2), { id, x, y, radius }])
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    onPointerDown?.(event)
    if (event.button === 0) ping(event.currentTarget, event.clientX, event.clientY)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event)
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) ping(event.currentTarget)
  }

  return (
    <Button
      data-slot="sonar-button"
      className={cn("isolate overflow-hidden", className)}
      disabled={disabled}
      loading={loading}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {/* Two orange rings per press, the second chasing the first. */}
      {pings.map((p) =>
        [0, 0.14].map((delay) => (
          <motion.span
            key={`${p.id}-${delay}`}
            aria-hidden
            className="pointer-events-none absolute -z-10 rounded-full border-2 border-sail"
            style={{ left: p.x - p.radius, top: p.y - p.radius, width: p.radius * 2, height: p.radius * 2 }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={delay ? () => setPings((current) => current.filter((item) => item.id !== p.id)) : undefined}
          />
        ))
      )}
      {children}
    </Button>
  )
}
