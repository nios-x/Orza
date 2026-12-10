"use client"

import { useRef, type ComponentProps } from "react"

import { useBackdropTarget, useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * Light moving under water: soft blobs of the aurora colours drift on a
 * slow warped field, with caustic veins where they meet. On paper it is a
 * pastel wash; on ink it glows. The pointer pulls the light gently towards
 * it. A few sines and one exp per blob: cheap enough for a full-width hero.
 */
const water = `
float blob(vec2 p, vec2 c, float r) {
  float d = length(p - c);
  return exp(-d * d / (r * r));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;
  float t = u_time * 0.12;

  // Slow warp so the light never moves in straight lines.
  vec2 w = p + 0.12 * vec2(sin(p.y * 3.0 + t * 2.0), cos(p.x * 2.5 - t * 1.7));
  vec2 pull = (u_pointer - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0) * 0.25 * u_hover;

  float b1 = blob(w, vec2(-0.55 + 0.25 * sin(t * 1.3), 0.15 + 0.2 * cos(t * 1.1)) + pull, 0.55);
  float b2 = blob(w, vec2(0.05 + 0.3 * cos(t * 0.9), -0.15 + 0.2 * sin(t * 1.4)) + pull * 0.6, 0.6);
  float b3 = blob(w, vec2(0.6 + 0.2 * sin(t * 1.2 + 2.0), 0.1 + 0.25 * cos(t * 0.8)) + pull * 0.8, 0.5);
  float b4 = blob(w, vec2(-0.1 + 0.4 * sin(t * 0.7 + 4.0), 0.45 + 0.1 * sin(t * 1.5)) + pull * 0.4, 0.45);

  vec3 light = u_colors[0] * b1 + u_colors[1] * b2 + u_colors[2] * b3 + u_colors[1] * b4;
  float energy = b1 + b2 + b3 + b4;

  // Caustic veins where the field folds.
  float veins = pow(abs(sin((w.x + w.y) * 9.0 + t * 6.0 + sin(w.x * 4.0 - t * 3.0) * 2.0)), 18.0);
  light += veins * energy * mix(0.22, 0.12, u_dark);

  // Paper: a pastel wash. Ink: a glow.
  float strength = mix(0.55, 0.62, u_dark);
  float alpha = clamp(energy * strength, 0.0, 1.0);
  vec3 col = light / max(energy, 0.001);
  col = mix(col, vec3(1.0), (1.0 - u_dark) * 0.35);

  // Fade at the edges so it sits inside a section.
  float vignette = smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.7, uv.y);
  alpha *= vignette;
  gl_FragColor = vec4(col * alpha, alpha);
}
`

const waterColors = ["--aurora-3", "--aurora-4", "--aurora-2"]

/**
 * Current's shader backdrop: slow light under water in the aurora colours.
 * Place it inside a relative container; it fills it and sits behind the
 * content. Decorative only (aria-hidden). Pauses off screen; with reduced
 * motion, or without WebGL, it is a still gradient.
 */
export function Bioluminescence({
  colors = waterColors,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Three colours of light: CSS colours or token names. */
  colors?: readonly string[]
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTarget = useBackdropTarget(wrapRef)
  const running = useShader(canvasRef, water, { colors, maxPixelRatio: 1, hoverTarget })

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-slot="bioluminescence"
      data-running={running ? "" : undefined}
      className={cn("group/bio pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
      {...props}
    >
      {/* Still light for no WebGL and reduced motion. */}
      <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_25%_45%,color-mix(in_oklab,var(--aurora-3)_22%,transparent),transparent),radial-gradient(40%_50%_at_55%_60%,color-mix(in_oklab,var(--aurora-4)_30%,transparent),transparent),radial-gradient(35%_45%_at_80%_45%,color-mix(in_oklab,var(--aurora-2)_14%,transparent),transparent)] transition-opacity duration-500 group-data-running/bio:opacity-0" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 group-data-running/bio:opacity-100"
      />
    </div>
  )
}
