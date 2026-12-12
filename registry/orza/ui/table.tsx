import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A data table in hairlines: no zebra stripes, no fills, rows that lift to
 * the surface under the pointer and turn to a soft ink tint when selected
 * (data-state="selected"). Wide tables scroll sideways inside a hairline box;
 * give those a `label` so keyboard users can reach and scroll them.
 */
export function Table({
  label,
  className,
  ...props
}: ComponentProps<"table"> & {
  /** Names the scroll area and puts it in the tab order. Set it when the table can be wider than its container. */
  label?: string
}) {
  return (
    <div
      data-slot="table-container"
      role={label ? "region" : undefined}
      aria-label={label}
      tabIndex={label ? 0 : undefined}
      className="relative w-full overflow-x-auto rounded-lg shadow-hairline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
    >
      <table data-slot="table" className={cn("w-full caption-bottom border-collapse text-left text-body-sm", className)} {...props} />
    </div>
  )
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-border [&_tr]:hover:bg-transparent", className)} {...props} />
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />
}

export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t border-border bg-surface text-primary [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors duration-150 ease-standard hover:bg-surface",
        "data-[state=selected]:bg-flare-muted",
        className
      )}
      {...props}
    />
  )
}

export function TableHead({ className, numeric = false, ...props }: ComponentProps<"th"> & { numeric?: boolean }) {
  return (
    <th
      data-slot="table-head"
      scope="col"
      className={cn(
        "h-10 px-4 align-middle text-label-sm whitespace-nowrap text-tertiary",
        "[&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0",
        numeric && "text-right",
        className
      )}
      {...props}
    />
  )
}

/** A cell. `numeric` right-aligns it in tabular mono, so figures line up. */
export function TableCell({ className, numeric = false, ...props }: ComponentProps<"td"> & { numeric?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-4 py-3 align-middle text-secondary",
        "[&:has([role=checkbox])]:pr-0",
        numeric && "text-right font-mono text-mono-md tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("px-4 py-3 text-left text-body-sm text-tertiary", className)} {...props} />
}
