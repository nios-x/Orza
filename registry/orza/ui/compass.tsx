"use client"

import { Command } from "cmdk"
import { SearchIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type ReactNode,
} from "react"

import { cn } from "@/lib/orza-utils"
import { Kbd, KbdGroup } from "@/registry/orza/ui/kbd"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

type CompassContextValue = { setOpen: (open: boolean) => void }
const CompassContext = createContext<CompassContextValue | null>(null)

function useCompass() {
  const context = useContext(CompassContext)
  if (!context) throw new Error("Compass parts must be used inside <Compass>")
  return context
}

/**
 * Rigging's signature piece: the ⌘K command palette. A Radix Dialog holding
 * a cmdk list, 640px wide on the overlay surface. ⌘K or Ctrl K toggles it
 * from anywhere on the page unless `hotkey` is false.
 */
export function Compass({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  hotkey = true,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Listen for ⌘K / Ctrl K on the window. Turn off when a page has two palettes. */
  hotkey?: boolean
  children: ReactNode
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen)
  const open = openProp ?? uncontrolled

  const setOpen = (next: boolean) => {
    setUncontrolled(next)
    onOpenChange?.(next)
  }

  useEffect(() => {
    if (!hotkey) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return
      event.preventDefault()
      setUncontrolled(!open)
      onOpenChange?.(!open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [hotkey, open, onOpenChange])

  return (
    <CompassContext.Provider value={{ setOpen }}>
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        {children}
      </DialogPrimitive.Root>
    </CompassContext.Provider>
  )
}

const subscribeNever = () => () => {}

/** "⌘" on Apple platforms, "Ctrl" elsewhere. */
function useModifierKey() {
  return useSyncExternalStore(
    subscribeNever,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
    () => "⌘"
  )
}

/** A search-field-shaped button that opens the palette and shows its shortcut. */
export function CompassTrigger({
  className,
  children = "Search",
  ...props
}: ComponentProps<typeof DialogPrimitive.Trigger>) {
  const modifier = useModifierKey()
  return (
    <DialogPrimitive.Trigger
      data-slot="compass-trigger"
      className={cn(
        "inline-flex h-9 w-60 items-center gap-2 rounded-md bg-surface pr-2 pl-3 text-body-sm text-tertiary shadow-hairline",
        "transition-[color,background-color,box-shadow] duration-150 ease-standard hover:bg-surface-raised hover:text-secondary hover:shadow-raised",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <SearchIcon aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
      <span className="flex-1 truncate text-left">{children}</span>
      <KbdGroup aria-hidden>
        <Kbd>{modifier}</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </DialogPrimitive.Trigger>
  )
}

/**
 * The palette itself: scrim, panel and cmdk root. `label` names the dialog
 * for screen readers. Other props go to cmdk's Command, such as `filter`
 * or `shouldFilter`.
 */
export function CompassContent({
  label = "Command palette",
  className,
  children,
  ...props
}: ComponentProps<typeof Command> & { label?: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="compass-overlay"
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in"
      />
      <DialogPrimitive.Content
        data-slot="compass-content"
        aria-describedby={undefined}
        className={cn(
          "fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-160 -translate-x-1/2 overflow-hidden rounded-xl bg-surface-overlay shadow-overlay outline-none",
          "motion-safe:data-[state=open]:animate-enter motion-safe:data-[state=closed]:animate-exit",
          "motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out",
          className
        )}
      >
        <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
        <Command label={label} loop className="flex flex-col" {...props}>
          {children}
        </Command>
        <Quicksilver ring={2} heat={0.15} />
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function CompassInput({ className, ...props }: ComponentProps<typeof Command.Input>) {
  return (
    <div
      data-slot="compass-input"
      className="flex h-12 items-center gap-3 px-4 shadow-[inset_0_-1px_0_0_var(--border)]"
    >
      <SearchIcon aria-hidden className="size-4 shrink-0 text-tertiary" strokeWidth={1.5} />
      {/* The input holds focus for the palette's whole life; its caret is orange. */}
      <Command.Input
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-body-md text-primary caret-sail-text outline-none placeholder:text-tertiary",
          className
        )}
        {...props}
      />
      <Kbd aria-hidden>esc</Kbd>
    </div>
  )
}

export function CompassList({ className, ...props }: ComponentProps<typeof Command.List>) {
  return (
    <Command.List
      data-slot="compass-list"
      className={cn("max-h-[min(400px,55vh)] scroll-py-2 overflow-y-auto overscroll-contain p-2", className)}
      {...props}
    />
  )
}

export function CompassEmpty({ className, ...props }: ComponentProps<typeof Command.Empty>) {
  return (
    <Command.Empty
      data-slot="compass-empty"
      className={cn("py-10 text-center text-body-sm text-tertiary", className)}
      {...props}
    />
  )
}

/** Results under a small heading, such as "Pages". */
export function CompassGroup({ className, ...props }: ComponentProps<typeof Command.Group>) {
  return (
    <Command.Group
      data-slot="compass-group"
      className={cn(
        "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5",
        "[&_[cmdk-group-heading]]:text-label-sm [&_[cmdk-group-heading]]:text-tertiary",
        className
      )}
      {...props}
    />
  )
}

/**
 * One result. The arrow keys move the selection and ↵ runs `onSelect`.
 * The palette closes after selecting unless `closeOnSelect` is false.
 */
export function CompassItem({
  className,
  onSelect,
  closeOnSelect = true,
  ...props
}: ComponentProps<typeof Command.Item> & { closeOnSelect?: boolean }) {
  const { setOpen } = useCompass()
  return (
    <Command.Item
      data-slot="compass-item"
      onSelect={(value) => {
        onSelect?.(value)
        if (closeOnSelect) setOpen(false)
      }}
      className={cn(
        "flex h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-label-md text-secondary select-none",
        "data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:[--tertiary:var(--on-primary)] data-[selected=true]:[&_svg]:text-sail-inverse",
        "data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-40",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** Trailing hint inside an item, such as a family name or shortcut. */
export function CompassItemHint({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="compass-item-hint"
      className={cn("ml-auto text-label-sm text-tertiary", className)}
      {...props}
    />
  )
}

/** Key hints along the bottom edge. */
export function CompassFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="compass-footer"
      className={cn(
        "flex h-10 items-center gap-4 px-4 text-body-sm text-tertiary shadow-[inset_0_1px_0_0_var(--border)]",
        "[&_kbd]:mr-1.5",
        className
      )}
      {...props}
    />
  )
}
