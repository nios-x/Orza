"use client"

import { motion, type Variants } from "motion/react"
import type { ComponentProps, ReactNode } from "react"

import { duration, ease, reducedFade, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/**
 * The same states either way, so server and client render alike. With
 * reduced motion the lift and blur settle instantly while the element is
 * still invisible, and only the 150ms fade shows.
 */
function useRevealVariants(): Variants {
  const reduceMotion = usePrefersReducedMotion()
  return {
    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
    shown: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: reduceMotion ? { duration: 0, opacity: reducedFade } : { duration: duration.reveal, ease: ease.reveal },
    },
  }
}

type SheetProps = {
  /** Uncover it from under a solid orange sheet that pulls away to the right. */
  sheet?: boolean
}

type RevealProps = Omit<ComponentProps<typeof motion.div>, "children"> &
  SheetProps & {
    children?: ReactNode
    /** Seconds to wait after the element scrolls into view. */
    delay?: number
  }

/** The orange sheet, moved with scaleX only. With reduced motion there is none. */
function Sheet() {
  return (
    <motion.span
      aria-hidden
      data-slot="reveal-sheet"
      variants={{ hidden: { scaleX: 1 }, shown: { scaleX: 0, transition: { duration: duration.reveal, ease: ease.reveal, delay: 0.12 } } }}
      className="pointer-events-none absolute inset-0 z-10 origin-right bg-sail motion-reduce:hidden"
    />
  )
}

/**
 * Fades an element in and lifts it 12px as it scrolls into view, once
 * (700ms, reveal curve, a touch of blur). With reduced motion it only fades,
 * in 150ms.
 */
export function Reveal({ delay = 0, sheet = false, className, children, ...props }: RevealProps) {
  const variants = useRevealVariants()
  return (
    <motion.div
      data-slot="reveal"
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      className={cn(sheet && "relative overflow-hidden", className)}
      {...props}
    >
      {children}
      {sheet ? <Sheet /> : null}
    </motion.div>
  )
}

/** Reveals its RevealItem children one after another, 60ms apart. */
export function RevealGroup({ className, ...props }: ComponentProps<typeof motion.div>) {
  const reduceMotion = usePrefersReducedMotion()
  return (
    <motion.div
      data-slot="reveal-group"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: reduceMotion ? 0 : duration.revealStagger } } }}
      className={cn(className)}
      {...props}
    />
  )
}

export function RevealItem({
  sheet = false,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof motion.div>, "children"> & SheetProps & { children?: ReactNode }) {
  const variants = useRevealVariants()
  return (
    <motion.div
      data-slot="reveal-item"
      variants={variants}
      className={cn(sheet && "relative overflow-hidden", className)}
      {...props}
    >
      {children}
      {sheet ? <Sheet /> : null}
    </motion.div>
  )
}
