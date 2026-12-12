"use client"

import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { useId, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * One choice from a short list. The arrow keys move the choice, and Tab
 * leaves the group. Name it with aria-label or aria-labelledby.
 */
export function RadioGroup({ className, ...props }: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />
}

/** The 18px dot, chosen in orange like Checkbox. Pair it with a <label htmlFor>. */
export function RadioGroupItem({ className, ...props }: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer inline-flex size-4.5 shrink-0 items-center justify-center rounded-full",
        "bg-surface-overlay ring-1 ring-border-strong",
        "transition-[background-color,box-shadow] duration-200 ease-standard",
        "not-disabled:hover:ring-tertiary",
        "data-[state=checked]:bg-sail data-[state=checked]:ring-sail",
        "aria-invalid:ring-danger",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-1.5 rounded-full bg-on-sail motion-safe:data-[state=checked]:animate-fade-in"
      />
    </RadioGroupPrimitive.Item>
  )
}

/**
 * A whole option as a card: title, a line of description, and the dot. The
 * chosen card is outlined in ink. Use it for a few options that need words,
 * such as plans or regions.
 */
export function RadioGroupCard({
  title,
  description,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof RadioGroupPrimitive.Item>, "title"> & {
  title: ReactNode
  description?: ReactNode
}) {
  const id = useId()
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-card"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      className={cn(
        "group/radio-card relative flex w-full items-start gap-3 rounded-lg bg-surface-overlay p-4 text-left shadow-hairline",
        "transition-shadow duration-150 ease-standard not-disabled:hover:shadow-[0_0_0_1px_var(--border-strong)]",
        "data-[state=checked]:shadow-[0_0_0_1.5px_var(--primary)] data-[state=checked]:hover:shadow-[0_0_0_1.5px_var(--primary)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "mt-px inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-surface-overlay ring-1 ring-border-strong",
          "transition-[background-color,box-shadow] duration-200 ease-standard",
          "group-data-[state=checked]/radio-card:bg-sail group-data-[state=checked]/radio-card:ring-sail"
        )}
      >
        <span className="size-1.5 rounded-full bg-on-sail opacity-0 group-data-[state=checked]/radio-card:opacity-100" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span id={`${id}-title`} className="text-label-md text-primary">
          {title}
        </span>
        {description ? (
          <span id={`${id}-description`} className="text-body-sm text-secondary">
            {description}
          </span>
        ) : null}
      </span>
      {children}
    </RadioGroupPrimitive.Item>
  )
}
