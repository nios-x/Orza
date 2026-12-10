"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useRef, useState, type ComponentProps } from "react"

import { ease, isPaused, reducedFade, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/**
 * Current's rotating word: the active word rises out of a soft blur while
 * the last one drifts up and away (transform, opacity and blur only). The
 * slot is as wide as the longest word, so the line never reflows.
 *
 * It plays through the list once and settles on the last word; pass `loop`
 * to keep turning, since endless loops are for things that are live. With
 * reduced motion the words cross-fade in 150ms.
 */
export function TideText({
  words,
  interval = 2400,
  loop = false,
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  words: string[]
  /** Milliseconds each word stays. */
  interval?: number
  loop?: boolean
}) {
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (words.length < 2) return
    const timer = window.setInterval(() => {
      if (isPaused(ref.current)) return
      setIndex((current) => (current + 1 < words.length ? current + 1 : loop ? 0 : current))
    }, interval)
    return () => window.clearInterval(timer)
  }, [words.length, interval, loop])

  const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, y: "0.5em", filter: "blur(6px)" }
  const gone = reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-0.5em", filter: "blur(6px)" }
  const shown = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }

  return (
    <span ref={ref} data-slot="tide-text" className={cn("inline-grid text-left", className)} {...props}>
      {/* Screen readers get one stable word instead of a changing one. */}
      <span className="sr-only">{words[0]}</span>
      {words.map((word) => (
        <span key={word} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          aria-hidden
          initial={hidden}
          animate={shown}
          exit={gone}
          transition={reduceMotion ? reducedFade : { duration: 0.6, ease: ease.reveal }}
          // Each word repaints the parent's background itself, so a gradient
          // fill such as a gradient follows the word through its transform.
          className="col-start-1 row-start-1 whitespace-nowrap [background-image:inherit] [-webkit-background-clip:inherit] [background-clip:inherit]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
