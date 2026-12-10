"use client"

import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { Toast as ToastPrimitive } from "radix-ui"
import { useEffect, useId, useSyncExternalStore, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

type ToastVariant = "default" | "info" | "success" | "warning" | "danger"

export type ToastOptions = {
  /** Reuse an id to replace a toast in place, for example "deploy". */
  id?: string
  description?: ReactNode
  variant?: ToastVariant
  /** One action, such as Retry or Undo. altText says how to do it without the toast. */
  action?: { label: string; altText?: string; onClick: () => void }
  /** Milliseconds before it closes. Defaults to the Toaster's duration. */
  duration?: number
}

type ToastItem = ToastOptions & { id: string; title: ReactNode; open: boolean }

// A tiny external store, so toast() works from anywhere, including outside React.
let items: ToastItem[] = []
const listeners = new Set<() => void>()
let counter = 0
const MAX_VISIBLE = 3
const EXIT_MS = 200

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Drops a closed toast once its exit animation is over. A toast re-shown under the same id stays. */
function remove(id: string) {
  if (!items.some((item) => item.id === id && !item.open)) return
  items = items.filter((item) => item.id !== id || item.open)
  emit()
}

/** Shows a toast and returns its id. */
export function toast(title: ReactNode, options: ToastOptions = {}) {
  const id = options.id ?? `orza-toast-${++counter}`
  const next = { ...options, id, title, open: true }
  const exists = items.some((item) => item.id === id)
  items = exists ? items.map((item) => (item.id === id ? next : item)) : [...items, next]
  // Close the oldest beyond the visible limit.
  const open = items.filter((item) => item.open)
  for (const old of open.slice(0, Math.max(0, open.length - MAX_VISIBLE))) dismiss(old.id)
  emit()
  return id
}

toast.info = (title: ReactNode, options?: Omit<ToastOptions, "variant">) => toast(title, { ...options, variant: "info" })
toast.success = (title: ReactNode, options?: Omit<ToastOptions, "variant">) => toast(title, { ...options, variant: "success" })
toast.warning = (title: ReactNode, options?: Omit<ToastOptions, "variant">) => toast(title, { ...options, variant: "warning" })
toast.danger = (title: ReactNode, options?: Omit<ToastOptions, "variant">) => toast(title, { ...options, variant: "danger" })

/** Closes one toast, or all of them without an id. */
export function dismiss(id?: string) {
  items = items.map((item) => (id === undefined || item.id === id ? { ...item, open: false } : item))
  emit()
  for (const item of items) if (!item.open) setTimeout(() => remove(item.id), EXIT_MS)
}

// Only the first mounted Toaster renders, so a second one is harmless.
let owners: string[] = []
const ownerListeners = new Set<() => void>()
function subscribeOwners(listener: () => void) {
  ownerListeners.add(listener)
  return () => ownerListeners.delete(listener)
}
function setOwners(next: string[]) {
  owners = next
  for (const listener of ownerListeners) listener()
}

const icons = {
  info: <InfoIcon aria-hidden className="text-info" />,
  success: <CircleCheckIcon aria-hidden className="text-success" />,
  warning: <TriangleAlertIcon aria-hidden className="text-warning" />,
  danger: <CircleAlertIcon aria-hidden className="text-danger" />,
}

const emptyItems: ToastItem[] = []

/**
 * Renders toasts in the bottom-right corner. Mount one near the root of
 * your app, then call toast() anywhere. F8 moves focus to the toasts.
 */
export function Toaster({
  duration = 5000,
  label = "Notifications",
  className,
}: {
  duration?: number
  label?: string
  className?: string
}) {
  const id = useId()
  const toasts = useSyncExternalStore(subscribe, () => items, () => emptyItems)
  const isOwner = useSyncExternalStore(subscribeOwners, () => owners[0] === id, () => false)

  useEffect(() => {
    setOwners([...owners, id])
    return () => setOwners(owners.filter((owner) => owner !== id))
  }, [id])

  if (!isOwner) return null

  return (
    <ToastPrimitive.Provider duration={duration} label={label} swipeDirection="right">
      {toasts.map((item) => (
        <ToastPrimitive.Root
          key={item.id}
          data-slot="toast"
          open={item.open}
          duration={item.duration}
          type={item.variant === "danger" ? "foreground" : "background"}
          onOpenChange={(open) => {
            if (!open) dismiss(item.id)
          }}
          className={cn(
            "pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg bg-surface-overlay p-4 pr-11 shadow-overlay",
            "motion-safe:data-[state=open]:animate-enter motion-safe:data-[state=closed]:animate-exit",
            "motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out",
            // Swipe right to dismiss: follow the finger, spring back, or slide out.
            "data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x)",
            "data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-[translate] data-[swipe=cancel]:duration-200",
            "motion-safe:data-[state=closed]:data-[swipe=end]:animate-swipe-out",
            "[&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          )}
        >
          {item.variant && item.variant !== "default" ? icons[item.variant] : null}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastPrimitive.Title className="text-label-md text-primary">{item.title}</ToastPrimitive.Title>
            {item.description ? (
              <ToastPrimitive.Description className="text-body-sm text-secondary">{item.description}</ToastPrimitive.Description>
            ) : null}
            {item.action ? (
              <ToastPrimitive.Action
                altText={item.action.altText ?? item.action.label}
                onClick={item.action.onClick}
                className={cn(
                  "mt-2 inline-flex h-8 w-fit items-center rounded-md bg-surface-raised px-3 text-label-sm text-primary shadow-hairline",
                  "transition-[background-color,box-shadow] duration-150 ease-standard hover:shadow-raised",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
                )}
              >
                {item.action.label}
              </ToastPrimitive.Action>
            ) : null}
          </div>
          <ToastPrimitive.Close
            aria-label="Close"
            className={cn(
              "absolute top-3 right-3 inline-flex size-6 items-center justify-center rounded-sm text-tertiary",
              "transition-colors duration-150 ease-standard hover:bg-surface-raised hover:text-primary",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            )}
          >
            <XIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </ToastPrimitive.Close>
          {/* The time left. It waits while the toasts are hovered or focused, as the timer does. */}
          {Number.isFinite(item.duration ?? duration) ? (
            <span
              aria-hidden
              data-slot="toast-fuse"
              style={{ animationDuration: `${item.duration ?? duration}ms` }}
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-sail motion-safe:animate-fuse motion-reduce:hidden group-focus-within/toasts:[animation-play-state:paused] group-hover/toasts:[animation-play-state:paused]"
            />
          ) : null}
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className={cn(
          "group/toasts fixed right-0 bottom-0 z-[100] flex max-h-dvh w-full flex-col gap-2 p-4 outline-none sm:max-w-sm sm:p-6",
          className
        )}
      />
    </ToastPrimitive.Provider>
  )
}
