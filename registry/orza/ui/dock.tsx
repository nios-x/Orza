"use client"

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react"
import { Slot } from "radix-ui"
import { createContext, useContext, useRef, type ComponentProps } from "react"

import { spring, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/** Distance in px from the pointer at which an icon is back to full size. */
const RANGE = 120

type DockContextValue = { pointerX: MotionValue<number>; magnification: number }
const DockContext = createContext<DockContextValue | null>(null)

function useDock() {
  const context = useContext(DockContext)
  if (!context) throw new Error("DockItem must be used inside <Dock>")
  return context
}

/**
 * A row of 40px icon buttons that magnify around the pointer, like a
 * desktop dock. Only `scale` is animated (transform-only), so the layout
 * never shifts. Keyboard focus magnifies the focused item the same way.
 * With reduced motion nothing scales.
 */
export function Dock({
  className,
  children,
  magnification = 1.35,
  "aria-label": ariaLabel = "Dock",
  ...props
}: ComponentProps<"nav"> & {
  /** Scale of the icon under the pointer. 1 turns magnification off. */
  magnification?: number
}) {
  const pointerX = useMotionValue(Number.POSITIVE_INFINITY)
  const reduceMotion = usePrefersReducedMotion()

  return (
    <DockContext.Provider value={{ pointerX, magnification: reduceMotion ? 1 : magnification }}>
      <nav
        data-slot="dock"
        aria-label={ariaLabel}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") pointerX.set(event.clientX)
        }}
        onPointerLeave={() => pointerX.set(Number.POSITIVE_INFINITY)}
        className={cn("relative inline-flex rounded-xl bg-surface p-2.5 shadow-raised", className)}
        {...props}
      >
        {/* The edge heats under the pointer, along with the icons. */}
        <Quicksilver ring={2} heat={0.12} />
        <ul className="relative flex items-end gap-3">{children}</ul>
      </nav>
    </DockContext.Provider>
  )
}

/**
 * One dock icon. Renders a link when `href` is set, otherwise a button.
 * Pass `asChild` to use your own element, such as a Next.js <Link>.
 * `label` names the item for screen readers and shows above it on hover.
 */
export function DockItem({
  label,
  active,
  asChild,
  className,
  children,
  ...props
}: Omit<ComponentProps<"a"> & ComponentProps<"button">, "ref"> & {
  label: string
  active?: boolean
  asChild?: boolean
}) {
  const { pointerX, magnification } = useDock()
  const ref = useRef<HTMLLIElement>(null)

  const distance = useTransform(pointerX, (x) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || !Number.isFinite(x)) return Number.POSITIVE_INFINITY
    // The horizontal centre does not move while scaling from the bottom centre.
    return x - (rect.left + rect.width / 2)
  })
  const target = useTransform(distance, [-RANGE, 0, RANGE], [1, magnification, 1], { clamp: true })
  const scale = useSpring(target, { stiffness: spring.snappy.stiffness, damping: spring.snappy.damping })

  const Comp = asChild ? Slot.Root : props.href ? "a" : "button"

  return (
    <motion.li
      ref={ref}
      data-slot="dock-item"
      style={{ scale, transformOrigin: "50% 100%" }}
      onFocus={() => {
        const rect = ref.current?.getBoundingClientRect()
        if (rect) pointerX.set(rect.left + rect.width / 2)
      }}
      onBlur={() => pointerX.set(Number.POSITIVE_INFINITY)}
      className="group/dock-item relative"
    >
      <Comp
        aria-label={label}
        aria-current={active ? "page" : undefined}
        {...(!asChild && !props.href ? { type: "button" as const } : {})}
        className={cn(
          "relative flex size-10 items-center justify-center rounded-md bg-surface-raised text-secondary shadow-hairline",
          "transition-colors duration-150 ease-standard hover:text-primary",
          "aria-[current=page]:bg-primary aria-[current=page]:text-sail-inverse aria-[current=page]:shadow-none aria-[current=page]:hover:text-sail-inverse",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
          "disabled:cursor-not-allowed disabled:opacity-40",
          "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5",
          className
        )}
        {...props}
      >
        {children}
      </Comp>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-sm bg-primary px-2 py-1 text-label-sm whitespace-nowrap text-on-primary",
          "opacity-0 transition-opacity duration-150 ease-standard",
          "group-hover/dock-item:opacity-100 group-has-focus-visible/dock-item:opacity-100"
        )}
      >
        {label}
      </span>
    </motion.li>
  )
}

/** A thin vertical rule between groups of dock items. */
export function DockSeparator({ className }: { className?: string }) {
  return (
    <li aria-hidden data-slot="dock-separator" className={cn("mx-0.5 h-10 w-px self-center bg-border", className)} />
  )
}
