"use client"

import { useRef, type ComponentProps } from "react"

import { useBackdropTarget, useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * The swell as a chart draws it: one fine line for every step in height. The
 * lines are threads of light. Most of each is faint; a glint runs along it, and
 * where the pointer stirs the water the threads bend and burn orange. A few
 * sines per pixel, so it is cheap at any size.
 */
const threads = `
uniform float u_px;
uniform float u_gap;

float swell(vec2 p) {
  float t = u_time * 0.22;
  vec2 q = p + 0.18 * vec2(sin(p.y * 2.1 + t), cos(p.x * 1.7 - t * 0.8));
  float h = 0.55 * sin(q.x * 1.5 + q.y * 2.2 - t * 1.3) + 0.35 * sin(q.x * -2.3 + q.y * 1.6 + t) + 0.14 * sin(q.x * 4.6 + q.y * 3.1 - t * 1.9);
  vec2 d = p - u_pointer * u_resolution / u_resolution.y;
  return h + u_hover * 0.75 * exp(-dot(d, d) * 9.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution.y;
  float e = 1.0 / u_resolution.y;
  float h = swell(p);
  float slope = length(vec2(swell(p + vec2(e, 0.0)) - h, swell(p + vec2(0.0, e)) - h));

  // How far this pixel is from the nearest line, in pixels.
  float steps = u_resolution.y / (u_px * u_gap) * 0.42;
  float off = abs(fract(h * steps) - 0.5) / max(slope * steps, 1e-5);
  float line = 1.0 - smoothstep(0.35 * u_px, 1.15 * u_px, off);

  float glint = pow(0.5 + 0.5 * sin(p.x * 5.0 - p.y * 3.0 + h * 4.0 - u_time * 0.9), 6.0);
  vec2 d = p - u_pointer * u_resolution / u_resolution.y;
  float warm = u_hover * exp(-dot(d, d) * 11.0);
  float crest = smoothstep(0.35, 0.7, h);

  vec3 col = mix(u_colors[0], u_colors[1], glint);
  col = mix(col, u_colors[2], clamp(max(warm * 1.3, crest), 0.0, 1.0));
  gl_FragColor = vec4(col * line, line);
}
`

const threadColors = ["--border-strong", "--primary", "--sail"]

/**
 * Current's shader backdrop: the sea at night drawn in fine threads of light,
 * like the lines on a chart, that bend and burn orange where the pointer stirs
 * them. Place it inside a `relative isolate` container; it fills it and sits
 * behind the content, and the container's own background shows between the
 * threads. Decorative only (aria-hidden). It pauses off screen; with reduced
 * motion it is one still frame, and without WebGL there are no lines.
 */
export function Bioluminescence({
  colors = threadColors,
  gap = 16,
  speed = 1,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Three colours: a thread at rest, its glint, and where it burns. CSS colours or token names. */
  colors?: readonly string[]
  /** Roughly how many pixels lie between two threads. */
  gap?: number
  /** Multiplies time. Changes ease in; 0 holds it still. */
  speed?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTarget = useBackdropTarget(wrapRef)
  const running = useShader(canvasRef, threads, {
    colors,
    speed,
    hoverTarget,
    // Fine lines need the screen's own pixels.
    maxPixelRatio: 2,
    uniforms: () => ({ u_gap: gap, u_px: (canvasRef.current?.width ?? 1) / Math.max(1, canvasRef.current?.clientWidth ?? 1) }),
  })

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-slot="bioluminescence"
      data-running={running ? "" : undefined}
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      {...props}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  )
}
