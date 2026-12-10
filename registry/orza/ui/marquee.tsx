import { Children, Fragment, type ComponentProps, type CSSProperties, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

function Pennant() {
  return (
    <svg aria-hidden viewBox="0 0 12 14" fill="currentColor" className="h-3.5 w-3 shrink-0 text-sail">
      <path d="M0 0 12 7 0 14Z" />
    </svg>
  )
}

/**
 * A rail that scrolls forever: logos, testimonials, status. Two copies of
 * the content slide with one CSS transform, 40 seconds per loop by default,
 * and pause on hover or focus. The second copy is hidden from assistive
 * tech and the keyboard. With reduced motion the rail stops and scrolls by
 * hand instead.
 */
export function Marquee({
  children,
  direction = "left",
  duration = 40,
  gap = "2rem",
  pauseOnHover = true,
  fade = true,
  mark = false,
  className,
  style,
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode
  direction?: "left" | "right"
  /** Seconds per loop. */
  duration?: number
  /** Space between items, and between the two copies. Any CSS length. */
  gap?: string
  pauseOnHover?: boolean
  /** Fade the rail out at both edges. */
  fade?: boolean
  /** Put an orange pennant after every item. */
  mark?: boolean
}) {
  const items = mark
    ? Children.toArray(children).map((child, index) => (
        <Fragment key={index}>
          {child}
          <Pennant />
        </Fragment>
      ))
    : children
  const track = cn(
    "flex min-w-full shrink-0 items-center justify-around gap-(--marquee-gap)",
    "motion-safe:animate-marquee [[data-orza-paused]_&]:[animation-play-state:paused]",
    direction === "right" && "[animation-direction:reverse]",
    pauseOnHover && "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
  )

  return (
    <div
      data-slot="marquee"
      style={{ "--marquee-gap": gap, "--marquee-duration": `${duration}s`, ...style } as CSSProperties}
      className={cn(
        "group/marquee flex w-full gap-(--marquee-gap) overflow-hidden",
        "motion-reduce:overflow-x-auto",
        fade && "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
      {...props}
    >
      <div data-slot="marquee-track" className={track}>
        {items}
      </div>
      <div data-slot="marquee-track" aria-hidden inert className={cn(track, "motion-reduce:hidden")}>
        {items}
      </div>
    </div>
  )
}
