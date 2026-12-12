"use client"

import { Avatar as AvatarPrimitive } from "radix-ui"
import { Children, type ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

const sizes = {
  sm: "size-6 text-label-sm",
  md: "size-8 text-label-sm",
  lg: "size-10 text-label-md",
} as const

/**
 * A person or a team: their picture, or their initials while it loads or if
 * it fails. A round chip with a hairline. Give the image an alt.
 */
export function Avatar({
  size = "md",
  className,
  ...props
}: ComponentProps<typeof AvatarPrimitive.Root> & { size?: keyof typeof sizes }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn("relative inline-flex shrink-0 overflow-hidden rounded-full bg-surface-raised shadow-hairline select-none", sizes[size], className)}
      {...props}
    />
  )
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full object-cover", className)} {...props} />
}

/** Initials, shown until the image loads, or for good if there is none. */
export function AvatarFallback({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("flex size-full items-center justify-center text-secondary uppercase", className)}
      {...props}
    />
  )
}

/**
 * Avatars that overlap, each cut out of the page with a ring. With `max`, the
 * rest become one "+3" chip. Name the group with aria-label.
 */
export function AvatarGroup({
  max,
  size = "md",
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** How many to show before the rest collapse into a count. */
  max?: number
  /** The size of the count chip. Match it to the avatars. */
  size?: keyof typeof sizes
}) {
  const items = Children.toArray(children)
  const shown = max ? items.slice(0, max) : items
  const rest = items.length - shown.length

  return (
    <div
      role="group"
      data-slot="avatar-group"
      className={cn("flex items-center -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background", className)}
      {...props}
    >
      {shown}
      {rest > 0 ? (
        <span
          data-slot="avatar"
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-full bg-surface-raised text-secondary tabular-nums shadow-hairline",
            sizes[size]
          )}
        >
          +{rest}
          <span className="sr-only"> more</span>
        </span>
      ) : null}
    </div>
  )
}
