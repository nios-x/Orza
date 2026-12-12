"use client"

import { useRef, type ComponentProps } from "react"

import { useBackdropTarget, useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * Folded silk: a plane bent by four nested cosines, then read through the
 * palette, so the folds never repeat and never tear. The pointer twists the
 * cloth around itself. Recipe from the 21st.dev Shader Builder ("Silk").
 */
const silk = `
uniform float u_scale;
uniform float u_intensity;
uniform float u_grain;
uniform float u_twist;

void main() {
  float side = min(u_resolution.x, u_resolution.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / side;

  vec2 cursor = (u_pointer - 0.5) * u_resolution / side;
  vec2 d = p - cursor;
  float angle = u_hover * u_twist * 2.2 * (1.0 - smoothstep(0.0, 0.46, length(d)));
  p = cursor + mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * d;

  vec2 q = p * u_scale * 1.6;
  float amp = 0.25 + u_intensity * 0.85;
  for (float i = 1.0; i < 5.0; i += 1.0) {
    q.x += amp / i * cos(i * 2.4 * q.y + u_time * 0.69 + 1.0);
    q.y += amp / i * cos(i * 1.7 * q.x + u_time * 0.52);
  }

  vec3 col = palette(0.5 + 0.5 * sin(q.x + q.y));
  col += grain(gl_FragCoord.xy) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

const silkColors = ["--silk-1", "--silk-2", "--silk-3", "--silk-4"]

/**
 * Current's shader backdrop of folded, lacquered silk. Place it inside a
 * `relative isolate` container; it fills it and sits behind the content.
 * Decorative only (aria-hidden). It pauses off screen; with reduced motion it
 * is one still frame, and without WebGL a still gradient.
 */
export function Silk({
  colors = silkColors,
  scale = 1.5,
  intensity = 0.55,
  speed = 1,
  grain = 0.042,
  twist = 0.65,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Two to six colours, shadow to highlight: CSS colours or token names. */
  colors?: readonly string[]
  /** Zoom. Higher shows more, smaller folds. */
  scale?: number
  /** How deep the folds are, 0 to 1. */
  intensity?: number
  /** Multiplies time. Changes ease in; 0 holds it still. */
  speed?: number
  /** Film grain, 0 to 1. */
  grain?: number
  /** How far the pointer twists the cloth, 0 to 1. */
  twist?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTarget = useBackdropTarget(wrapRef)
  const running = useShader(canvasRef, silk, {
    colors,
    speed,
    hoverTarget,
    uniforms: { u_scale: scale, u_intensity: intensity, u_grain: grain, u_twist: twist },
  })

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-slot="silk"
      data-running={running ? "" : undefined}
      className={cn("group/silk pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      {...props}
    >
      {/* Still cloth, for no WebGL. */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,var(--silk-1)_18%,var(--silk-2)_38%,var(--silk-3)_52%,var(--silk-4)_62%,var(--silk-2)_80%,var(--silk-1))]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 group-data-running/silk:opacity-100"
      />
    </div>
  )
}
