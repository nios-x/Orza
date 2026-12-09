import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

const tones = {
  // Live is the one iridescent status: something is happening now.
  live: "bg-iris",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  idle: "bg-tertiary",
} as const

type BeaconStatus = keyof typeof tones

/**
 * Signal's signature piece: a status dot. A live beacon sends out a ring
 * that grows and fades (transform and opacity), forever, because it shows
 * something happening now. With reduced motion the ring is not drawn.
 * Children become the visible label; without them, pass `label`.
 */
export function Beacon({
  status = "live",
  pulse,
  label,
  size = "md",
  className,
  children,
  ...props
}: ComponentProps<"span"> & {
  status?: BeaconStatus
  /** Defaults to true only for live. */
  pulse?: boolean
  /** Screen-reader text when there is no visible label. */
  label?: string
  size?: "sm" | "md"
}) {
  const pulsing = pulse ?? status === "live"
  const tone = tones[status]

  return (
    <span
      data-slot="beacon"
      data-status={status}
      className={cn("inline-flex items-center gap-2 text-label-sm text-secondary", className)}
      {...props}
    >
      <span aria-hidden className={cn("relative inline-flex shrink-0", size === "sm" ? "size-1.5" : "size-2")}>
        {pulsing ? (
          <span data-slot="beacon-ping" className={cn("absolute inset-0 rounded-full opacity-0 motion-safe:animate-beacon [[data-orza-paused]_&]:[animation-play-state:paused]", tone)} />
        ) : null}
        <span className={cn("relative size-full rounded-full", tone, status === "live" && "shadow-glow")} />
      </span>
      {children ?? (label ? <span className="sr-only">{label}</span> : null)}
    </span>
  )
}
