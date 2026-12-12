"use client"

import { motion, useInView } from "motion/react"
import { Fragment, useRef, useState, type ComponentProps, type CSSProperties } from "react"

import { reducedFade, spring, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/**
 * Letters flip up into place one after another, like a split-flap board
 * (rotateX and opacity only). Each lands orange, then dries to ink. Plays when scrolled into view; with
 * `trigger="hover"` it also replays on hover. With reduced motion the
 * letters do not turn: the text fades in once, in 150ms.
 */
export function FlipText({
  children,
  stagger = 0.03,
  trigger = "view",
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  children: string
  /** Seconds between letters. */
  stagger?: number
  trigger?: "view" | "hover"
}) {
  const reduceMotion = usePrefersReducedMotion()
  const [run, setRun] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const words = children.split(" ")
  let letter = 0

  return (
    <span
      ref={ref}
      data-slot="flip-text"
      onPointerEnter={trigger === "hover" && !reduceMotion ? () => setRun((value) => value + 1) : undefined}
      className={cn("inline-block [perspective:600px]", className)}
      {...props}
    >
      <span className="sr-only">{children}</span>
      <span key={run} aria-hidden>
        {words.map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            {/* The space sits between word boxes: inside one, it would collapse. */}
            {wordIndex > 0 ? " " : null}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char) => {
                const index = letter++
                const delay = index * stagger
                return (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, rotateX: 90 }}
                    whileInView={{ opacity: 1, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={
                      reduceMotion
                        ? { duration: 0, opacity: reducedFade }
                        : { ...spring.soft, delay, opacity: { duration: 0.2, delay } }
                    }
                    data-letter={char}
                    style={{ "--dry": `${delay + 0.45}s` } as CSSProperties}
                    className={cn(
                      "relative inline-block origin-[50%_70%] [backface-visibility:hidden]",
                      // The orange is a copy of the letter that fades off the top.
                      "after:absolute after:inset-0 after:text-sail after:content-[attr(data-letter)] motion-reduce:after:hidden",
                      inView && "after:[animation:orza-fade-out_500ms_ease-in_var(--dry)_forwards]"
                    )}
                  >
                    {char}
                  </motion.span>
                )
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}
