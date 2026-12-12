"use client"

import { ChevronDownIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * Sections that open and close under their headings, divided by hairlines.
 * type="single" keeps one open at a time (add `collapsible` to allow none);
 * type="multiple" lets any number open. The panel fades in rather than
 * growing, since orza never animates height; with reduced motion it simply
 * appears.
 */
export function Accordion({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("w-full shadow-[inset_0_1px_0_var(--border)]", className)}
      {...props}
    />
  )
}

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item data-slot="accordion-item" className={cn("border-b border-border", className)} {...props} />
}

/** The heading row: an <h3> holding the button that opens its panel. */
export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion flex min-h-12 flex-1 items-center justify-between gap-4 rounded-sm py-3 text-left text-label-md text-primary",
          "transition-colors duration-150 ease-standard hover:text-primary",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
          "disabled:cursor-not-allowed disabled:opacity-40",
          "[&>svg:not([data-slot=accordion-chevron])]:size-4 [&>svg:not([data-slot=accordion-chevron])]:shrink-0",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden
          data-slot="accordion-chevron"
          strokeWidth={1.5}
          className={cn(
            "size-4 shrink-0 text-tertiary transition-[rotate,color] duration-200 ease-standard motion-reduce:transition-none",
            "group-hover/accordion:text-secondary group-data-[state=open]/accordion:rotate-180 group-data-[state=open]/accordion:text-sail-text"
          )}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="motion-safe:data-[state=open]:animate-fade-in"
      {...props}
    >
      <div className={cn("max-w-prose pb-4 text-body-md text-secondary", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}
