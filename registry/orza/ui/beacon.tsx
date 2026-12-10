import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

type BeaconStatus = "live" | "success" | "warning" | "danger" | "info" | "idle"

const tones: Record<BeaconStatus, string> = {
  live: "--sail",
  success: "--success",
  warning: "--warning",
  danger: "--danger",
  info: "--info",
  idle: "--tertiary",
}

/*
 * Like the marks at sea, each status has its own shape, so it reads without
 * colour: a disc with a tick, a triangle, a diamond, a disc with an i, an
 * empty ring. Live is a bead of liquid metal. Drawn on a 16px grid; `--cut` is
 * whatever is behind.
 */
const cut = { fill: "none", stroke: "var(--cut)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const
const marks: Record<Exclude<BeaconStatus, "live">, ReactNode> = {
  success: (
    <>
      <circle cx="8" cy="8" r="8" />
      <path d="m4.6 8.3 2.3 2.3 4.5-4.9" {...cut} />
    </>
  ),
  warning: (
    <>
      <path d="M8 1.6 15 14.2H1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8 6.2v3.4M8 12v.01" {...cut} />
    </>
  ),
  danger: (
    <>
      <path d="m8 .9 7.1 7.1L8 15.1.9 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m5.9 5.9 4.2 4.2m0-4.2-4.2 4.2" {...cut} />
    </>
  ),
  info: (
    <>
      <circle cx="8" cy="8" r="8" />
      <path d="M8 7.6v3.9M8 4.5v.01" {...cut} />
    </>
  ),
  idle: <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="2.5" />,
}

const sizes = { sm: "size-2.5", md: "size-3.5", lg: "size-5" } as const

/**
 * Signal's signature piece: a status mark. Every status has a shape of its
 * own as well as a colour. A live beacon is a bead of molten metal that sends
 * out rings (transform and opacity), forever, because it shows something
 * happening now; with reduced motion it holds still. `solid` sets it on an ink
 * pill with a metal edge in the status colour, for the one status that matters
 * most. Children become the visible label; without them, pass `label`.
 */
export function Beacon({
  status = "live",
  pulse,
  solid = false,
  label,
  size = "md",
  className,
  children,
  ...props
}: ComponentProps<"span"> & {
  status?: BeaconStatus
  /** Defaults to true only for live. */
  pulse?: boolean
  /** An ink pill with a metal edge in the status colour. */
  solid?: boolean
  /** Screen-reader text when there is no visible label. */
  label?: string
  size?: keyof typeof sizes
}) {
  const pulsing = pulse ?? status === "live"

  return (
    <span
      data-slot="beacon"
      data-status={status}
      className={cn(
        "inline-flex items-center gap-2 text-label-sm whitespace-nowrap text-primary [--cut:var(--background)]",
        // Ink in both themes.
        solid && "dark relative h-7 rounded-full bg-surface-overlay pr-3 pl-2 [--cut:var(--surface-overlay)]",
        size === "lg" && !solid && "gap-2.5 text-label-md",
        className
      )}
      {...props}
    >
      {solid ? <Quicksilver ring={1.5} heat={status === "live" ? 0.8 : status === "idle" ? 0 : 0.45} size={34} color={tones[status]} /> : null}
      <span aria-hidden className={cn("relative inline-flex shrink-0", sizes[size])} style={{ color: `var(${tones[status]})` }}>
        {pulsing ? (
          <>
            <span
              data-slot="beacon-ping"
              className="absolute inset-0 rounded-full border-[1.5px] border-current opacity-0 motion-safe:animate-beacon [[data-orza-paused]_&]:[animation-play-state:paused]"
            />
            <span className="absolute inset-0 rounded-full border-[1.5px] border-current opacity-0 [animation-delay:0.5s] motion-safe:animate-beacon [[data-orza-paused]_&]:[animation-play-state:paused]" />
          </>
        ) : null}
        {status === "live" ? (
          <span data-slot="beacon-bead" className="relative size-full rounded-full shadow-[0_0_0_1.5px_var(--cut)]">
            <Quicksilver heat={0.9} flow={1.6} size={15} />
          </span>
        ) : (
          <svg viewBox="0 0 16 16" fill="currentColor" className="relative size-full overflow-visible">
            {marks[status]}
          </svg>
        )}
      </span>
      {children ?? (label ? <span className="sr-only">{label}</span> : null)}
    </span>
  )
}
