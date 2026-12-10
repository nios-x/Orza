import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"
import { Quicksilver } from "@/registry/orza/ui/quicksilver"

/**
 * Deck's signature piece: a hero over the sea at sunrise. A sun of molten metal
 * comes up over the bottom edge and a small boat sails in across it, once
 * (transform only). After that only the metal moves, slowly. With reduced
 * motion all of it holds still.
 */
export function HorizonHero({
  backdrop,
  className,
  children,
  ...props
}: ComponentProps<"section"> & {
  /** Replaces the sun and the boat, such as a Bioluminescence shader. */
  backdrop?: ReactNode
}) {
  return (
    <section data-slot="horizon-hero" className="relative isolate overflow-hidden border-b border-primary" {...props}>
      {backdrop ?? (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 overflow-hidden sm:h-60">
          <div className="absolute top-0 left-1/2 aspect-square w-[36rem] max-w-[92vw] -translate-x-1/2 sm:w-[44rem]">
            <div data-slot="horizon-sun" className="relative size-full rounded-full motion-safe:animate-rise">
              <Quicksilver heat={0.65} flow={0.5} size={300} />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            <svg
              data-slot="horizon-boat"
              viewBox="0 0 24 20"
              className="h-16 translate-x-24 fill-primary motion-safe:animate-sail-in sm:h-20 sm:translate-x-40"
            >
              <path d="M13 0c4.6 4.2 7.6 9.4 8.5 15.5H13ZM10.75 5v10.5H3c1.4-4.3 4-7.8 7.75-10.5ZM2 17h20.5L20 20H4.5Z" />
            </svg>
          </div>
        </div>
      )}
      <div
        className={cn(
          "relative mx-auto flex max-w-page flex-col items-center gap-6 px-4 pt-20 text-center sm:px-6 sm:pt-28",
          backdrop ? "pb-20 sm:pb-28" : "pb-56 sm:pb-76",
          className
        )}
      >
        {children}
      </div>
    </section>
  )
}

export function HorizonHeroEyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-label-md text-sail-text", className)} {...props} />
}

/** The page's one display-xl headline. */
export function HorizonHeroTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("max-w-4xl font-display text-headline-lg text-primary sm:text-display-lg lg:text-display-xl", className)}
      {...props}
    />
  )
}

export function HorizonHeroDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("max-w-[60ch] text-body-lg text-secondary", className)} {...props} />
}

export function HorizonHeroActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mt-4 flex flex-wrap items-center justify-center gap-3", className)} {...props} />
}
