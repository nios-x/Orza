"use client"

import { useRef, useState, type ComponentProps } from "react"

import { useShader } from "@/lib/orza-gl"
import { usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/** The most points the shader can hold. */
const MAX = 16

/**
 * A drop of mercury with a tail. The points are joined into one tapering body,
 * lit as a tube around its own centre line: bright above, dark below, and a
 * strip of orange where it turns.
 */
const mercury = `
uniform vec4 u_beads[${MAX}]; // x, y, radius in canvas pixels

void main() {
  vec2 p = gl_FragCoord.xy;
  float nearest = 1e5;
  vec2 n = vec2(0.0);
  for (int i = 0; i < ${MAX - 1}; i++) {
    vec4 a = u_beads[i];
    vec4 b = u_beads[i + 1];
    if (a.z <= 0.5 || b.z <= 0.5) continue;
    vec2 along = b.xy - a.xy;
    float h = clamp(dot(p - a.xy, along) / (dot(along, along) + 1e-3), 0.0, 1.0);
    float radius = mix(a.z, b.z, h);
    vec2 d = p - mix(a.xy, b.xy, h);
    float outside = length(d) - radius;
    if (outside < nearest) {
      nearest = outside;
      n = d / radius;
    }
  }
  float alpha = smoothstep(0.75, -0.75, nearest);
  if (alpha <= 0.0) discard;

  float shine = smoothstep(-0.85, 0.85, n.y * 0.85 - n.x * 0.3);
  vec3 col = mix(vec3(0.08, 0.08, 0.1), vec3(0.95, 0.95, 0.98), pow(shine, 1.4));
  float strip = smoothstep(0.2, 0.42, shine) * (1.0 - smoothstep(0.52, 0.74, shine));
  col = mix(col, u_sail * (0.7 + 0.6 * shine), strip);
  col += smoothstep(0.34, 0.08, length(n - vec2(-0.3, 0.5))) * 0.6;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`

/**
 * Current's signature piece: a drop of mercury that runs after the cursor inside
 * this area, stretches into a tail as it speeds up and pools where it stops. A
 * WebGL shader draws it over the content; it never takes the pointer. Mouse and pen
 * only, and with reduced motion there is no trail at all.
 */
export function WakeTrail({
  length = 10,
  size = 13,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: ComponentProps<"div"> & {
  /** How long the tail is, 2 to 16. */
  length?: number
  /** Radius of the drop, in pixels. The tail tapers from it. */
  size?: number
}) {
  const reduceMotion = usePrefersReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const aim = useRef<{ x: number; y: number } | null>(null)
  const beads = useRef<{ x: number; y: number }[]>([])
  const grown = useRef(0)
  const [wet, setWet] = useState(false)
  const count = Math.min(MAX, Math.max(2, Math.round(length)))

  useShader(canvasRef, mercury, {
    maxPixelRatio: 2,
    // Runs once a frame: each point chases the one in front of it.
    uniforms: () => {
      const packed = new Float32Array(MAX * 4)
      const canvas = canvasRef.current
      if (!canvas) return { "u_beads[0]": packed }
      const ratio = canvas.width / Math.max(1, canvas.clientWidth)
      grown.current += ((aim.current ? 1 : 0) - grown.current) * (aim.current ? 0.2 : 0.08)
      let ahead = aim.current ?? beads.current[0]
      if (ahead && grown.current > 0.01) {
        for (let i = 0; i < count; i++) {
          const bead = (beads.current[i] ??= { ...ahead })
          const pull = i === 0 ? 0.55 : 0.42
          bead.x += (ahead.x - bead.x) * pull
          bead.y += (ahead.y - bead.y) * pull
          packed.set([bead.x * ratio, canvas.height - bead.y * ratio, size * ratio * grown.current * (1 - (i / count) * 0.72), 0], i * 4)
          ahead = bead
        }
      }
      return { "u_beads[0]": packed }
    },
  })

  return (
    <div
      data-slot="wake-trail"
      data-wet={wet && !reduceMotion ? "" : undefined}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (reduceMotion || event.pointerType === "touch") return
        const box = event.currentTarget.getBoundingClientRect()
        const unscale = event.currentTarget.clientWidth / (box.width || 1)
        const at = { x: (event.clientX - box.left) * unscale, y: (event.clientY - box.top) * unscale }
        // Coming in: start from the cursor, not from where the last trail ended.
        if (!aim.current && grown.current < 0.05) beads.current = []
        aim.current = at
        setWet(true)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        aim.current = null
        setWet(false)
      }}
      className={cn("relative isolate overflow-hidden", className)}
      {...props}
    >
      {children}
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-10 size-full motion-reduce:hidden" />
    </div>
  )
}
