"use client"

import { motion, type Variants } from "motion/react"
import type { ComponentProps } from "react"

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

type RevealProps = ComponentProps<typeof motion.div> & {
  /** Seconds to wait after the element scrolls into view. */
  delay?: number
}

/**
 * Fades an element in and lifts it 12px as it scrolls into view, once
 * (700ms, reveal curve, a touch of blur). With reduced motion it only fades,
 * in 150ms.
 */
export function Reveal({ delay = 0, className, ...props }: RevealProps) {
  const variants = useRevealVariants()
  return (
    <motion.div
      data-slot="reveal"
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      className={cn(className)}
      {...props}
    />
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

export function RevealItem({ className, ...props }: ComponentProps<typeof motion.div>) {
  const variants = useRevealVariants()
  return <motion.div data-slot="reveal-item" variants={variants} className={cn(className)} {...props} />
}
