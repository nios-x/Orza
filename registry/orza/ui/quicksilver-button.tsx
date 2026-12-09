"use client"

import { useRef, type ComponentProps, type ReactNode } from "react"

import { useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * Liquid chrome: warped bands with sharp highlights, like quicksilver poured
 * over a sphere. On hover the metal flows faster and splits into the iris
 * colours at its edges. Cheap: a few sines per pixel, no textures.
 */
const chrome = `
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;
  float t = u_time * (0.3 + 0.7 * u_hover);

  // Long, slow bands along the button, warped so they pour.
  vec2 q = vec2(p.x * 0.45, p.y);
  q += 0.22 * vec2(sin(q.y * 3.0 + t * 1.1), cos(q.x * 3.5 - t * 0.9));
  float field = sin(q.x * 5.0 + q.y * 3.0 + t * 1.4 + 1.2 * sin(q.y * 4.0 - t));
  float m = 0.5 + 0.5 * field;

  // Chrome reflects a bright sky above and a dark floor below.
  float sky = smoothstep(-0.55, 0.55, p.y);
  float metal = smoothstep(0.05, 0.95, mix(m, sky, 0.5));
  vec3 col = mix(vec3(0.11, 0.11, 0.13), vec3(0.98, 0.98, 1.0), pow(metal, 1.25));
  col += smoothstep(0.9, 1.0, m) * sky * 0.35;

  // Iridescent dispersion where the bands turn, stronger on hover.
  float edge = smoothstep(0.35, 0.5, m) * (1.0 - smoothstep(0.5, 0.65, m));
  vec3 iris = mix(mix(u_iris1, u_iris2, 0.5 + 0.5 * sin(t + p.x * 3.0)), u_iris3, 0.5 + 0.5 * cos(t * 0.7 + p.y * 4.0));
  col = mix(col, iris, edge * (0.35 + 0.45 * u_hover));

  gl_FragColor = vec4(col, 1.0);
}
`

const sizes = {
  sm: { body: "h-8 px-3 text-label-sm gap-1.5", ring: "rounded-[12px]", inner: "rounded-[9px]" },
  md: { body: "h-10 px-4 text-label-md gap-2", ring: "rounded-[14px]", inner: "rounded-[11px]" },
  lg: { body: "h-12 px-5 text-label-md gap-2", ring: "rounded-[17px]", inner: "rounded-[14px]" },
} as const

/**
 * Hull's liquid-metal button: a ring of flowing chrome around an ink or
 * paper body. The chrome is a WebGL shader that runs only while the button is
 * on screen; it speeds up and turns iridescent on hover and focus. Without
 * WebGL, and with reduced motion, the ring is a still metal gradient.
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
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const running = useShader(canvasRef, chrome, { maxPixelRatio: 2 })
  const s = sizes[size]
  // A link when it navigates, a button when it acts.
  const Root = (href ? "a" : "button") as "button"

  return (
    <Root
      {...(href ? { href } : { type: "button" as const })}
      data-slot="quicksilver-button"
      data-running={running ? "" : undefined}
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
      {/* Still metal: shows until WebGL runs, and stays without it. */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-[conic-gradient(from_210deg,var(--surface-overlay),var(--tertiary),var(--surface-overlay),var(--border-strong),var(--primary),var(--surface-overlay))]",
          s.ring
        )}
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-300 group-data-running/quicksilver:opacity-100",
          s.ring
        )}
      />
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
