import type { ComponentProps } from "react"

import { cn } from "@/lib/orza-utils"

/** Angles of the light rays, fanning out from the top centre. */
const rays = [
  { angle: -32, width: "w-28", delay: "[animation-delay:0ms]" },
  { angle: -14, width: "w-40", delay: "[animation-delay:120ms]" },
  { angle: 4, width: "w-24", delay: "[animation-delay:240ms]" },
  { angle: 18, width: "w-36", delay: "[animation-delay:360ms]" },
  { angle: 34, width: "w-20", delay: "[animation-delay:480ms]" },
]

/**
 * Deck's signature piece: a hero on the visible page grid, with slow light
 * rays falling from above and a Flare line on the horizon. The rays rise in
 * once (transform and opacity); `drift` adds an 18-second sway for pages
 * that want it. With reduced motion everything is still.
 */
export function HorizonHero({
  drift = false,
  className,
  children,
  ...props
}: ComponentProps<"section"> & { drift?: boolean }) {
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
        {/* The light rays: primary light, softer on a light page where it reads as shade. */}
        <div
          className={cn(
            "absolute inset-x-0 -top-24 h-[120%] [--ray-mix:12%] [.light_&]:[--ray-mix:5%]",
            drift && "motion-safe:animate-ray-drift"
          )}
        >
          {rays.map((ray) => (
            <span
              key={ray.angle}
              style={{ rotate: `${ray.angle}deg` }}
              className={cn(
                "absolute top-0 left-1/2 h-full -translate-x-1/2 origin-top blur-xl",
                "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_var(--ray-mix),transparent),transparent_75%)]",
                "motion-safe:animate-ray-in",
                ray.width,
                ray.delay
              )}
            />
          ))}
        </div>
        {/* The horizon: one Flare line on the water. */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(to_right,transparent,var(--flare)_50%,transparent)] opacity-70" />
        <div className="absolute bottom-0 left-1/2 h-24 w-2/3 -translate-x-1/2 translate-y-1/2 rounded-full bg-flare-muted blur-3xl" />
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
      className={cn("max-w-4xl text-headline-lg text-primary sm:text-display-lg lg:text-display-xl", className)}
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
