import type { ComponentProps } from "react";

import { cn } from "@/lib/orza-utils";

/** The small `+` where a section line crosses the dashed container edge. */
function Crosshair({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute z-10 size-[9px]", className)}
    >
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-border-strong" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-border-strong" />
    </span>
  );
}

/**
 * One full-bleed band of the page grid: a hairline across the top, dashed
 * lines down the 1200px container edges, and a crosshair where they meet.
 */
export function GridRow({
  className,
  children,
  ...props
}: ComponentProps<"section">) {
  return (
    <section className="border-t border-border px-4 sm:px-6" {...props}>
      <div
        className={cn(
          "relative mx-auto max-w-page border-x border-dashed border-border",
          className
        )}
      >
        <Crosshair className="-top-[5px] -left-[5px]" />
        <Crosshair className="-top-[5px] -right-[5px]" />
        {children}
      </div>
    </section>
  );
}
