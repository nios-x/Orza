import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A placeholder block in the shape of content that is still loading. It
 * pulses its opacity gently; with reduced motion it holds still. Hidden
 * from screen readers: mark the loading region with aria-busy instead.
 */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="skeleton"
      className={cn("rounded-md bg-surface-raised motion-safe:animate-skeleton [[data-orza-paused]_&]:[animation-play-state:paused]", className)}
      {...props}
    />
  )
}

/** Lines of body text. The last line is shorter, like a real paragraph. */
export function SkeletonText({
  lines = 3,
  className,
  ...props
}: ComponentProps<"div"> & { lines?: number }) {
  return (
    <div aria-hidden data-slot="skeleton-text" className={cn("flex w-full flex-col gap-2", className)} {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={cn("h-3 rounded-xs", index === lines - 1 && lines > 1 ? "w-3/5" : "w-full")} />
      ))}
    </div>
  )
}
