"use client"

import {
  ArrowUpRightIcon,
  BanIcon,
  CheckIcon,
  ClockIcon,
  GitBranchIcon,
  GitCommitHorizontalIcon,
  LoaderCircleIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { useSyncExternalStore, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

export type DeployState = "queued" | "building" | "ready" | "error" | "canceled"

const states: Record<
  DeployState,
  {
    beacon: ComponentProps<typeof Beacon>["status"]
    label: string
    icon: LucideIcon
    /** The icon's colour on its ink tile. */
    tone: string
    /** The three legs of the course: queue, build, live. */
    legs: [string, string, string]
  }
> = {
  queued: { beacon: "idle", label: "Queued", icon: ClockIcon, tone: "text-tertiary", legs: ["bg-primary", "bg-border", "bg-border"] },
  building: { beacon: "live", label: "Building", icon: LoaderCircleIcon, tone: "text-sail", legs: ["bg-primary", "bg-border", "bg-border"] },
  ready: { beacon: "success", label: "Ready", icon: CheckIcon, tone: "text-success", legs: ["bg-primary", "bg-primary", "bg-success"] },
  error: { beacon: "danger", label: "Error", icon: XIcon, tone: "text-danger", legs: ["bg-primary", "bg-danger", "bg-border"] },
  canceled: { beacon: "idle", label: "Canceled", icon: BanIcon, tone: "text-tertiary", legs: ["bg-tertiary", "bg-border", "bg-border"] },
}

/**
 * How far it has got, along the bottom edge: queue, build, live. While it
 * builds, molten metal runs through the middle leg.
 */
function Course({ state }: { state: DeployState }) {
  return (
    <div aria-hidden data-slot="deploy-status-course" className="flex h-1 gap-0.5">
      {states[state].legs.map((leg, index) => (
        <span key={index} className={cn("relative overflow-hidden", index === 1 ? "flex-[4]" : "flex-1", leg)}>
          {state === "building" && index === 1 ? <Quicksilver heat={0.85} flow={2.4} size={44} className="rounded-none" /> : null}
        </span>
      ))}
    </div>
  )
}

/* A one-second clock shared by every timer on the page. The server and the
   first client render see 0, so the markup always hydrates cleanly. */
let now = 0
const listeners = new Set<() => void>()
let interval: number | undefined

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) {
    now = Date.now()
    interval = window.setInterval(() => {
      now = Date.now()
      listeners.forEach((notify) => notify())
    }, 1000)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.clearInterval(interval)
  }
}

function useNow(enabled: boolean) {
  return useSyncExternalStore(
    enabled ? subscribe : noop,
    () => (enabled ? now : 0),
    () => 0
  )
}

function noop() {
  return () => {}
}

function toTime(value: Date | number) {
  return typeof value === "number" ? value : value.getTime()
}

/** 41s, 2m 05s or 1h 02m. */
export function formatDuration(ms: number) {
  const seconds = Math.max(0, Math.floor(ms / 1000))
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ${String(seconds % 60).padStart(2, "0")}s`
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`
}

/**
 * The state as a Beacon and a word. It is a live region, so screen readers
 * hear the build move from Queued to Building to Ready.
 */
export function DeployStatusBadge({
  state,
  className,
  ...props
}: ComponentProps<"span"> & { state: DeployState }) {
  const { beacon, label } = states[state]
  return (
    <span role="status" data-slot="deploy-status-badge" data-state={state} className={className} {...props}>
      <Beacon status={beacon}>{label}</Beacon>
    </span>
  )
}

/**
 * One deployment: its state, commit, branch and timing, and a course along the
 * bottom edge that shows how far it has got. While it builds, its edge and its
 * course run with molten metal and the time counts up each second; once it
 * finishes the metal cools and the duration stays. An error shows its message
 * under the title.
 */
export function DeployStatus({
  state,
  title,
  branch,
  commit,
  url,
  startedAt,
  finishedAt,
  error,
  actions,
  className,
  ...props
}: Omit<ComponentProps<"article">, "title"> & {
  state: DeployState
  /** Usually the commit message. */
  title: ReactNode
  branch?: string
  /** A short commit SHA. */
  commit?: string
  /** The deployment URL, linked once it is ready. */
  url?: string
  startedAt?: Date | number
  finishedAt?: Date | number
  /** What went wrong and what to do, for the error state. */
  error?: ReactNode
  /** Buttons on the right, such as View log or Redeploy. */
  actions?: ReactNode
}) {
  const ticking = state === "building" && startedAt !== undefined && finishedAt === undefined
  const clock = useNow(ticking)
  const elapsed =
    startedAt === undefined
      ? null
      : finishedAt !== undefined
        ? toTime(finishedAt) - toTime(startedAt)
        : ticking && clock > 0
          ? clock - toTime(startedAt)
          : null

  const { icon: Icon, tone } = states[state]
  const building = state === "building"

  return (
    <article
      data-slot="deploy-status"
      data-state={state}
      className={cn("@container relative flex flex-col overflow-hidden rounded-lg bg-surface-overlay shadow-hairline", className)}
      {...props}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 p-4 @lg:grid-cols-[auto_minmax(0,1fr)_auto] @lg:p-5">
        <span aria-hidden className={cn("dark relative flex size-11 items-center justify-center rounded-md bg-background", tone)}>
          <Icon className={cn("size-5", building && "motion-safe:animate-spin [[data-orza-paused]_&]:[animation-play-state:paused]")} strokeWidth={2.25} />
        </span>

        <div className="flex min-w-0 flex-col gap-2.5">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="truncate text-title-md text-primary">{title}</h3>
            <div className="flex items-center gap-3">
              <DeployStatusBadge state={state} />
              {elapsed !== null ? (
                <span data-slot="deploy-status-time" className="font-mono text-mono-md text-primary tabular-nums">
                  {formatDuration(elapsed)}
                </span>
              ) : ticking ? (
                <span aria-hidden className="font-mono text-mono-md text-tertiary">
                  –
                </span>
              ) : null}
            </div>
          </div>
          {state === "error" && error ? <p className="text-body-sm text-danger">{error}</p> : null}
          <p className="flex flex-wrap items-center gap-2 font-mono text-mono-md text-primary">
            {branch ? (
              <span className={chip}>
                <GitBranchIcon aria-hidden className="size-3.5 text-tertiary" strokeWidth={2} />
                <span className="sr-only">Branch </span>
                {branch}
              </span>
            ) : null}
            {commit ? (
              <span className={chip}>
                <GitCommitHorizontalIcon aria-hidden className="size-3.5 text-tertiary" strokeWidth={2} />
                <span className="sr-only">Commit </span>
                {commit}
              </span>
            ) : null}
            {url && state === "ready" ? (
              <a
                href={url}
                className="group/url inline-flex min-w-0 items-center gap-1 rounded-sm underline decoration-sail decoration-2 underline-offset-4 hover:text-sail-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
              >
                <span className="truncate">{url.replace(/^https?:\/\//, "")}</span>
                <ArrowUpRightIcon aria-hidden className="size-3.5 shrink-0 text-sail-text" strokeWidth={2.5} />
              </a>
            ) : null}
          </p>
        </div>

        {actions ? <div className="col-start-2 flex flex-wrap items-center gap-2 @lg:col-start-3 @lg:self-start">{actions}</div> : null}
      </div>
      <Course state={state} />
      <Quicksilver ring={2} heat={building ? 0.8 : 0.06} flow={building ? 1.8 : 1} onHover={!building} />
    </article>
  )
}

const chip = "inline-flex h-6.5 items-center gap-1.5 rounded-sm bg-surface-raised px-2"
