"use client"

import { XIcon } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

export function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

export function SheetTrigger(props: ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

export function SheetClose(props: ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

const sides = {
  right: "inset-y-0 right-0 h-full w-[calc(100%-3rem)] max-w-md [--sheet-x:100%]",
  left: "inset-y-0 left-0 h-full w-[calc(100%-3rem)] max-w-md [--sheet-x:-100%]",
  top: "inset-x-0 top-0 max-h-[85dvh] [--sheet-y:-100%]",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] [--sheet-y:100%]",
} as const

/**
 * A panel that slides over the page from one edge, for work that needs room
 * but not a new page: settings, a filter list, a detail view. Overlay paper
 * with square edges over a blurred scrim. Focus stays inside; Escape, the
 * close button or a click on the scrim closes it. With reduced motion it
 * fades. Give it a SheetTitle.
 */
export function SheetContent({
  side = "right",
  className,
  children,
  showClose = true,
  closeLabel = "Close",
  ...props
}: ComponentProps<typeof SheetPrimitive.Content> & {
  side?: keyof typeof sides
  showClose?: boolean
  closeLabel?: string
}) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay
        data-slot="sheet-overlay"
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out"
      />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col bg-surface-overlay text-primary shadow-overlay outline-none",
          "motion-safe:data-[state=open]:animate-sheet-in motion-safe:data-[state=closed]:animate-sheet-out",
          "motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out",
          sides[side],
          className
        )}
        {...props}
      >
        {children}
        {showClose ? (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            aria-label={closeLabel}
            className={cn(
              "absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-md text-tertiary",
              "transition-colors duration-150 ease-standard hover:bg-surface-raised hover:text-primary",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
            )}
          >
            <XIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </SheetPrimitive.Close>
        ) : null}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5 p-6 pr-14", className)} {...props} />
}

/** The part that scrolls when the content is long. */
export function SheetBody({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-body" className={cn("flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 pb-6", className)} {...props} />
}

/** Actions along the bottom edge, above a hairline. */
export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col-reverse gap-2 p-6 shadow-[inset_0_1px_0_var(--border)] sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn("text-headline-sm text-primary", className)} {...props} />
}

export function SheetDescription({ className, ...props }: ComponentProps<typeof SheetPrimitive.Description>) {
  return <SheetPrimitive.Description data-slot="sheet-description" className={cn("text-body-md text-secondary", className)} {...props} />
}
