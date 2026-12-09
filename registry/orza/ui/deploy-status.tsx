"use client"

import { GitBranchIcon, GitCommitHorizontalIcon } from "lucide-react"
import { useSyncExternalStore, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Beacon } from "@/registry/orza/ui/beacon"

export type DeployState = "queued" | "building" | "ready" | "error" | "canceled"

const states: Record<DeployState, { beacon: ComponentProps<typeof Beacon>["status"]; label: string }> = {
  queued: { beacon: "idle", label: "Queued" },
  building: { beacon: "live", label: "Building" },
  ready: { beacon: "success", label: "Ready" },
  error: { beacon: "danger", label: "Error" },
  canceled: { beacon: "idle", label: "Canceled" },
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
      <Beacon status={beacon} className={cn(state === "error" && "text-danger", state === "ready" && "text-primary")}>
        {label}
      </Beacon>
    </span>
  )
}

/**
 * One deployment: its state, commit, branch and timing. While it builds,
 * the Beacon pulses and the elapsed time counts up each second; once it
 * finishes, the duration stays. An error shows its message under the title.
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

  return (
    <article
      data-slot="deploy-status"
      data-state={state}
      className={cn(
        "flex flex-col gap-4 rounded-lg bg-surface p-4 shadow-hairline sm:flex-row sm:items-start sm:justify-between sm:p-5",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex items-center gap-3">
          <DeployStatusBadge state={state} />
          {elapsed !== null ? (
            <span data-slot="deploy-status-time" className="font-mono text-mono-md text-tertiary tabular-nums">
              {formatDuration(elapsed)}
            </span>
          ) : ticking ? (
            <span aria-hidden className="font-mono text-mono-md text-tertiary">
              –
            </span>
          ) : null}
        </div>
        <h3 className="truncate text-title-md text-primary">{title}</h3>
        {state === "error" && error ? <p className="text-body-sm text-danger">{error}</p> : null}
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-mono-md text-secondary">
          {branch ? (
            <span className="inline-flex items-center gap-1.5">
              <GitBranchIcon aria-hidden className="size-4 text-tertiary" strokeWidth={1.5} />
              <span className="sr-only">Branch </span>
              {branch}
            </span>
          ) : null}
          {commit ? (
            <span className="inline-flex items-center gap-1.5">
              <GitCommitHorizontalIcon aria-hidden className="size-4 text-tertiary" strokeWidth={1.5} />
              <span className="sr-only">Commit </span>
              {commit}
            </span>
          ) : null}
          {url && state === "ready" ? (
            <a
              href={url}
              className="truncate rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            >
              {url.replace(/^https?:\/\//, "")}
            </a>
          ) : null}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </article>
  )
}
