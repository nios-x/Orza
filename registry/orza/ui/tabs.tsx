"use client"

import { LayoutGroup, motion } from "motion/react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { createContext, useContext, useId, useState, type ComponentProps } from "react"

import { spring, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

const ActiveTab = createContext<string | undefined>(undefined)

/**
 * Tabs with an underline that slides to the active trigger (Motion layoutId,
 * snappy spring). Arrow keys move between tabs. With reduced motion the
 * underline jumps instead of sliding.
 */
export function Tabs({
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Root>) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue)
  const value = valueProp ?? uncontrolled
  const id = useId()

  return (
    <ActiveTab.Provider value={value}>
      <LayoutGroup id={id}>
        <TabsPrimitive.Root
          data-slot="tabs"
          value={value}
          onValueChange={(next) => {
            setUncontrolled(next)
            onValueChange?.(next)
          }}
          className={cn("flex flex-col gap-4", className)}
          {...props}
        />
      </LayoutGroup>
    </ActiveTab.Provider>
  )
}

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn("relative flex items-center gap-5 shadow-[inset_0_-1px_0_0_var(--border)]", className)}
      {...props}
    />
  )
}

export function TabsTrigger({ className, children, value, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  const active = useContext(ActiveTab) === value
  const reduceMotion = usePrefersReducedMotion()

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "relative inline-flex h-9 items-center gap-2 px-1 text-label-md whitespace-nowrap text-tertiary",
        "transition-colors duration-150 ease-standard hover:text-primary data-[state=active]:text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      {active ? (
        <motion.span
          aria-hidden
          layoutId="tabs-underline"
          transition={reduceMotion ? { duration: 0 } : spring.snappy}
          className="absolute inset-x-0 -bottom-px h-px bg-primary"
        />
      ) : null}
    </TabsPrimitive.Trigger>
  )
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare",
        "motion-safe:data-[state=active]:animate-fade-in",
        className
      )}
      {...props}
    />
  )
}
