"use client"

import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

const sizes = {
  sm: { body: "h-8 px-3 text-label-sm gap-1.5", ring: "rounded-[12px]", inner: "rounded-[9px]" },
  md: { body: "h-10 px-4 text-label-md gap-2", ring: "rounded-[14px]", inner: "rounded-[11px]" },
  lg: { body: "h-12 px-5 text-label-md gap-2", ring: "rounded-[17px]", inner: "rounded-[14px]" },
} as const

type QuicksilverButtonOwnProps = {
  size?: keyof typeof sizes
  /** Ink (dark body) or paper (light body) inside the chrome ring. */
  tone?: "ink" | "paper"
  /** An icon before the label. */
  icon?: ReactNode
}

/** A button when it acts. */
type AsButton = QuicksilverButtonOwnProps & ComponentProps<"button"> & { href?: undefined }

/** A link when it navigates. `disabled` takes it out of the tab order and stops it navigating. */
type AsLink = QuicksilverButtonOwnProps & ComponentProps<"a"> & { href: string; disabled?: boolean }

export type QuicksilverButtonProps = AsButton | AsLink

/**
 * Hull's liquid-metal button: a ring of Quicksilver around an ink or paper
 * body. It flows slowly on its own; the pointer, or focus, heats it and it
 * runs faster and more orange. With reduced motion the metal holds still, and
 * without WebGL the ring is plain orange. Pass `href` for a link.
 */
export function QuicksilverButton(props: QuicksilverButtonProps) {
  const { size = "md", tone = "ink", icon, className, children } = props
  const s = sizes[size]

  const rootClass = cn(
    "group/quicksilver relative isolate inline-flex shrink-0 p-[3px] select-none",
    "shadow-[0_1px_2px_var(--shadow-ambient),0_10px_28px_-10px_var(--shadow-ambient)]",
    "transition-[scale,box-shadow] duration-150 ease-standard",
    "motion-safe:not-disabled:not-aria-disabled:active:scale-[0.98] not-disabled:not-aria-disabled:hover:shadow-glow",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
    "disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40",
    s.ring,
    className
  )

  const body = (
    <>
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
    </>
  )

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { size: _size, tone: _tone, icon: _icon, className: _className, children: _children, href, disabled, onClick, ...link } = props
    return (
      <a
        data-slot="quicksilver-button"
        {...link}
        // A disabled link has no href, so it cannot navigate, and leaves the tab order.
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : link.tabIndex}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        className={rootClass}
      >
        {body}
      </a>
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { size: _size, tone: _tone, icon: _icon, className: _className, children: _children, href: _href, type = "button", ...button } = props
  return (
    <button data-slot="quicksilver-button" type={type} {...button} className={rootClass}>
      {body}
    </button>
  )
}
