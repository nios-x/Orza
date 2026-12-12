"use client"

import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

const sizes = {
  sm: { body: "h-8 px-3 text-label-sm gap-1.5", ring: "rounded-[12px]", inner: "rounded-[9px]" },
  md: { body: "h-10 px-4 text-label-md gap-2", ring: "rounded-[14px]", inner: "rounded-[11px]" },
  lg: { body: "h-12 px-5 text-label-md gap-2", ring: "rounded-[17px]", inner: "rounded-[14px]" },
} as const

/**
 * Hull's liquid-metal button: a ring of Quicksilver around an ink or paper
 * body. It flows slowly on its own; the pointer, or focus, heats it and it
 * runs faster and more orange. With reduced motion the metal holds still, and
 * without WebGL the ring is plain orange.
 */
export function QuicksilverButton({
  size = "md",
  tone = "ink",
  icon,
  href,
  className,
  children,
  ...props
}: ComponentProps<"button"> & {
  /** Renders a link instead of a button. */
  href?: string
  size?: keyof typeof sizes
  /** Ink (dark body) or paper (light body) inside the chrome ring. */
  tone?: "ink" | "paper"
  /** An icon before the label. */
  icon?: ReactNode
}) {
  const s = sizes[size]
  // A link when it navigates, a button when it acts.
  const Root = (href ? "a" : "button") as "button"

  return (
    <Root
      {...(href ? { href } : { type: "button" as const })}
      data-slot="quicksilver-button"
      className={cn(
        "group/quicksilver relative isolate inline-flex shrink-0 p-[3px] select-none",
        "shadow-[0_1px_2px_var(--shadow-ambient),0_10px_28px_-10px_var(--shadow-ambient)]",
        "transition-[scale,box-shadow] duration-150 ease-standard motion-safe:not-disabled:active:scale-[0.98]",
        "not-disabled:hover:shadow-glow",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        s.ring,
        className
      )}
      {...props}
    >
      <Quicksilver heat={0.22} className="-z-10" />
      <span
        className={cn(
          "relative inline-flex w-full items-center justify-center whitespace-nowrap",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          tone === "ink"
            ? "bg-primary text-on-primary shadow-[inset_0_1px_0_color-mix(in_oklab,var(--on-primary)_18%,transparent)]"
            : "bg-surface-overlay text-primary shadow-[inset_0_1px_0_var(--highlight)]",
          s.body,
          s.inner
        )}
      >
        {icon}
        {children}
      </span>
    </Root>
  )
}
