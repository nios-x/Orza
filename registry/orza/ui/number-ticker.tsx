"use client"

import { motion, useInView } from "motion/react"
import { useRef, type ComponentProps } from "react"

import { ease, spring, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

/** One odometer wheel: the ten digits stacked, moved with translateY only. */
function Wheel({ digit, delay, instant }: { digit: number; delay: number; instant: boolean }) {
  return (
    <span className="relative inline-block h-[1lh] overflow-hidden">
      <span className="invisible">0</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={instant ? { duration: 0 } : { ...spring.soft, delay }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1lh]">
            {d}
          </span>
        ))}
      </motion.span>
      {/* An orange mark under each digit that changed, gone once it has settled. */}
      {instant ? null : (
        <motion.span
          key={digit}
          className="absolute inset-x-[0.04em] bottom-0 h-[0.08em] origin-left bg-sail"
          initial={{ scaleX: 1, opacity: 1 }}
          animate={{ scaleX: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.35, ease: ease.reveal }}
        />
      )}
    </span>
  )
}

/**
 * A number that rolls into place like an odometer when it scrolls into
 * view, and rolls again whenever `value` changes. Each digit is a wheel
 * moved with transform only, and the ones that turned are marked in orange
 * until they settle; the formatted number is what screen readers
 * get. With reduced motion it shows the value straight away.
 */
export function NumberTicker({
  value,
  locale,
  format,
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  value: number
  locale?: string
  /** Intl.NumberFormat options, such as { style: "percent" } or { maximumFractionDigits: 2 }. */
  format?: Intl.NumberFormatOptions
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduceMotion = usePrefersReducedMotion()
  const text = new Intl.NumberFormat(locale, format).format(value)
  const chars = [...text]

  return (
    <span ref={ref} data-slot="number-ticker" className={cn("inline-flex tabular-nums", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex">
        {chars.map((char, index) => {
          // Key from the right so units keep their wheel when the length changes.
          const key = chars.length - index
          return /\d/.test(char) ? (
            <Wheel
              key={key}
              digit={inView || reduceMotion ? Number(char) : 0}
              delay={(chars.length - index) * 0.04}
              instant={reduceMotion}
            />
          ) : (
            <span key={key}>{char}</span>
          )
        })}
      </span>
    </span>
  )
}
