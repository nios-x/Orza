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
  float t = u_time * (0.35 + 0.65 * u_hover);

  // Domain warp, twice, for a poured look.
  vec2 q = p;
  q += 0.18 * vec2(sin(q.y * 5.0 + t * 1.1), cos(q.x * 4.0 - t * 0.9));
  q += 0.09 * vec2(sin(q.y * 11.0 - t * 1.7), cos(q.x * 9.0 + t * 1.3));

  float field = sin((q.x * 1.4 + q.y * 2.6) * 5.0 + t * 1.6 + 1.4 * sin(q.x * 2.6 - t));
  float m = 0.5 + 0.5 * field;

  // Chrome tone curve: dark troughs, bright crests, a hot specular line.
  float metal = smoothstep(0.08, 0.95, m);
  metal = pow(metal, 1.4);
  vec3 col = mix(vec3(0.13, 0.13, 0.15), vec3(0.97, 0.97, 0.99), metal);
  col += smoothstep(0.93, 1.0, m) * 0.5;

  // Iridescent dispersion where the bands turn, stronger on hover.
  float edge = smoothstep(0.35, 0.5, m) * (1.0 - smoothstep(0.5, 0.65, m));
  vec3 iris = mix(mix(u_iris1, u_iris2, 0.5 + 0.5 * sin(t + p.x * 3.0)), u_iris3, 0.5 + 0.5 * cos(t * 0.7 + p.y * 4.0));
  col = mix(col, iris, edge * (0.35 + 0.45 * u_hover));

  gl_FragColor = vec4(col, 1.0);
}
`

const sizes = {
  sm: { body: "h-8 px-3 text-label-sm gap-1.5", ring: "rounded-[11px]", inner: "rounded-[9px]" },
  md: { body: "h-10 px-4 text-label-md gap-2", ring: "rounded-[13px]", inner: "rounded-[11px]" },
  lg: { body: "h-12 px-5 text-label-md gap-2", ring: "rounded-[16px]", inner: "rounded-[14px]" },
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
  className,
  children,
  ...props
}: ComponentProps<"button"> & {
  size?: keyof typeof sizes
  /** Ink (dark body) or paper (light body) inside the chrome ring. */
  tone?: "ink" | "paper"
  /** An icon before the label. */
  icon?: ReactNode
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const running = useShader(canvasRef, chrome, { maxPixelRatio: 2 })
  const s = sizes[size]

  return (
    <button
      type="button"
      data-slot="quicksilver-button"
      data-running={running ? "" : undefined}
      className={cn(
        "group/quicksilver relative isolate inline-flex shrink-0 p-[2px] select-none",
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
    </button>
  )
}
