import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/orza-utils"

/** Angles of the light rays, fanning out from the top centre. */
const rays = [
  { angle: -32, width: "w-28", delay: "[animation-delay:0ms]", tone: "[--ray:var(--iris-1)]" },
  { angle: -14, width: "w-40", delay: "[animation-delay:120ms]", tone: "[--ray:var(--iris-2)]" },
  { angle: 4, width: "w-24", delay: "[animation-delay:240ms]", tone: "[--ray:var(--iris-4)]" },
  { angle: 18, width: "w-36", delay: "[animation-delay:360ms]", tone: "[--ray:var(--iris-3)]" },
  { angle: 34, width: "w-20", delay: "[animation-delay:480ms]", tone: "[--ray:var(--iris-2)]" },
]

/**
 * Deck's signature piece: a hero on the visible page grid, with slow light
 * rays falling from above and a Flare line on the horizon. The rays rise in
 * once (transform and opacity) and then hold still: nothing here is live, so
 * nothing loops. With reduced motion they are simply there.
 */
export function HorizonHero({
  backdrop,
  className,
  children,
  ...props
}: ComponentProps<"section"> & {
  /** Replaces the light rays, such as a Bioluminescence shader. */
  backdrop?: ReactNode
}) {
  return (
    <section data-slot="horizon-hero" className="relative isolate overflow-hidden px-4 sm:px-6" {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* The grid: 64px squares, fading out from the centre. */}
        <div
          className={cn(
            "absolute inset-0 opacity-60",
            "bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] bg-[position:center_top]",
            "[mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,black,transparent)]"
          )}
        />
        {backdrop}
        {/* The light rays: one iridescent tone each, stronger on the dark page. */}
        {backdrop ? null : (
          <div className="absolute inset-x-0 -top-24 h-[120%] [--ray-mix:14%] [.dark_&]:[--ray-mix:20%]">
            {rays.map((ray) => (
              <span
                key={ray.angle}
                style={{ rotate: `${ray.angle}deg` }}
                className={cn(
                  "absolute top-0 left-1/2 h-full -translate-x-1/2 origin-top blur-xl",
                  "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--ray)_var(--ray-mix),transparent),transparent_75%)]",
                  "motion-safe:animate-ray-in",
                  ray.width,
                  ray.delay,
                  ray.tone
                )}
              />
            ))}
          </div>
        )}
        {/* The horizon: one iridescent line on the water, and its glow. */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(to_right,transparent,var(--iris-1)_25%,var(--iris-2)_50%,var(--iris-3)_75%,transparent)]" />
        <div className="absolute bottom-0 left-1/2 h-24 w-2/3 -translate-x-1/2 translate-y-1/2 rounded-full bg-iris opacity-20 blur-3xl" />
      </div>
      <div
        className={cn(
          "relative mx-auto flex max-w-page flex-col items-center gap-6 border-x border-dashed border-border px-4 pt-24 pb-20 text-center sm:px-12 sm:pt-32 sm:pb-28",
          className
        )}
      >
        {children}
      </div>
    </section>
  )
}

export function HorizonHeroEyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("font-mono text-eyebrow text-tertiary uppercase", className)} {...props} />
}

/** The page's one display-xl headline. */
export function HorizonHeroTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("max-w-4xl font-display text-headline-lg font-normal text-primary sm:text-display-lg lg:text-display-xl", className)}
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
