import { Slot } from "radix-ui"
import { useId, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * App and docs sidebar: a 240px column on the surface, separated from the
 * page by a hairline. Header, scrolling content and a footer.
 */
export function Sidebar({ className, ...props }: ComponentProps<"aside">) {
  return (
    <aside
      data-slot="sidebar"
      className={cn(
        "flex h-full w-60 shrink-0 flex-col bg-surface shadow-[inset_-1px_0_0_0_var(--border)]",
        className
      )}
      {...props}
    />
  )
}

export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex h-14 shrink-0 items-center gap-2 px-4", className)}
      {...props}
    />
  )
}

/** The scrolling navigation. Give it an aria-label when the page has other navs. */
export function SidebarContent({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-2 py-4", className)}
      {...props}
    />
  )
}

/** A labelled list of items. */
export function SidebarGroup({
  label,
  className,
  children,
  ...props
}: Omit<ComponentProps<"div">, "children"> & { label?: ReactNode; children: ReactNode }) {
  const id = useId()
  return (
    <div
      data-slot="sidebar-group"
      role={label ? "group" : undefined}
      aria-labelledby={label ? id : undefined}
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      {label ? (
        <p id={id} className="px-2 pb-1 text-label-sm text-tertiary">
          {label}
        </p>
      ) : null}
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </div>
  )
}

/**
 * One navigation row. Renders a link; pass `asChild` to use your router's
 * <Link>. `active` marks the current page with aria-current.
 */
export function SidebarItem({
  active,
  asChild,
  className,
  ...props
}: ComponentProps<"a"> & { active?: boolean; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <li data-slot="sidebar-item" className="flex">
      <Comp
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-8 w-full min-w-0 items-center gap-2 rounded-md px-2 text-label-md text-secondary",
          "transition-colors duration-150 ease-standard hover:bg-surface-raised hover:text-primary",
          "aria-[current=page]:bg-primary aria-[current=page]:text-on-primary aria-[current=page]:[--tertiary:var(--on-primary)] aria-[current=page]:[&_svg]:text-sail-inverse",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
          "aria-disabled:pointer-events-none aria-disabled:opacity-40",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
        {...props}
      />
    </li>
  )
}

/** A count or tag at the end of an item, in tabular mono. */
export function SidebarItemBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-item-badge"
      className={cn("ml-auto font-mono text-mono-md text-tertiary tabular-nums", className)}
      {...props}
    />
  )
}

export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("flex shrink-0 items-center gap-2 px-4 py-3 shadow-[inset_0_1px_0_0_var(--border)]", className)}
      {...props}
    />
  )
}
