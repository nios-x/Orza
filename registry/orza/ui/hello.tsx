import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * Throwaway Phase 0 component. It exists to prove the registry pipeline:
 * build, serve, install, and render with orza tokens in a fresh project.
 */
export function Hello({
  name = "orza",
  className,
  ...props
}: ComponentProps<"div"> & { name?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md bg-surface px-3 py-1.5 shadow-hairline",
        className
      )}
      {...props}
    >
      <span aria-hidden className="size-2 rounded-full bg-flare" />
      <span className="font-mono text-mono-md text-secondary">
        hello from <span className="text-primary">{name}</span>
      </span>
    </div>
  )
}
