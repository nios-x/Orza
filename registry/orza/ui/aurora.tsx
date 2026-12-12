"use client"

import { useRef, type ComponentProps } from "react"

import { useBackdropTarget, useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * Northern lights: one noise field bends a second one into curtains that
 * hang from the top and fade out below. Recipe from the 21st.dev Shader
 * Builder ("Aurora"), with three octaves in place of five and a blur: the
 * blur only removed what the last two octaves added, at five times the cost.
 */
const aurora = `
uniform float u_scale;
uniform float u_intensity;
uniform float u_grain;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.53;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.27;
  p *= u_scale;

  // Hang the curtains a little off the vertical, and let them drift.
  p = mat2(0.974, 0.225, -0.225, 0.974) * p;
  p += 0.4 * vec2(sin(t * 0.31), cos(t * 0.23) - 1.0);
  p.x += (u_pointer.x - 0.5) * 0.22 * u_hover;

  float curtain = fbm(vec2(p.x * 2.0 + t * 0.15, p.y * 0.6 - t * 0.05) + 4.984);
  float band = fbm(vec2(p.x * 3.5 - t * 0.1, curtain * (2.0 + u_intensity * 3.0)) + 2.7);
  float height = gl_FragCoord.y / u_resolution.y;
  float glow = smoothstep(0.14, 0.74, band) * mix(0.5, 1.2, smoothstep(0.0, 0.9, height));

  vec3 col = palette(glow);
  // Grain sits in the light, so the night behind it stays clean.
  col += grain(gl_FragCoord.xy) * u_grain * (0.25 + glow);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

const auroraColors = ["--aurora-1", "--aurora-2", "--aurora-3", "--aurora-4"]

/**
 * Current's shader backdrop of northern lights. Place it inside a
 * `relative isolate` container; it fills it and sits behind the content.
 * Decorative only (aria-hidden). It pauses off screen; with reduced motion it
 * is one still frame, and without WebGL a still gradient.
 */
export function Aurora({
  colors = auroraColors,
  scale = 1.3,
  intensity = 0.5,
  speed = 1,
  grain = 0.16,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Two to six colours, night to light: CSS colours or token names. */
  colors?: readonly string[]
  /** Zoom. Higher shows more, narrower curtains. */
  scale?: number
  /** How much the curtains fold, 0 to 1. */
  intensity?: number
  /** Multiplies time. Changes ease in; 0 holds it still. */
  speed?: number
  /** Film grain, 0 to 1. */
  grain?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTarget = useBackdropTarget(wrapRef)
  const running = useShader(canvasRef, aurora, {
    colors,
    speed,
    hoverTarget,
    maxPixelRatio: 1,
    uniforms: { u_scale: scale, u_intensity: intensity, u_grain: grain },
  })

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-slot="aurora"
      data-running={running ? "" : undefined}
      className={cn("group/aurora pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      {...props}
    >
      {/* Still lights, for no WebGL. */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,var(--aurora-1),var(--aurora-2)_20%,var(--aurora-3)_32%,var(--aurora-1)_48%,var(--aurora-2)_62%,var(--aurora-3)_76%,var(--aurora-1))]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 group-data-running/aurora:opacity-100"
      />
    </div>
  )
}
