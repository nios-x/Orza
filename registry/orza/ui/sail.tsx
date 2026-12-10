"use client"

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties, type RefObject } from "react"

import { useBackdropTarget, useShader } from "@/lib/orza-gl"
import { cn } from "@/lib/orza-utils"

/**
 * Spinnaker nylon with the sun behind it: three layers of noise for the folds,
 * a ripstop grid, and bowed panels joined by zigzag stitching. The print is a
 * texture read through the folds, so it bends with the cloth. The light side
 * goes to gold and the dark side stops early, so ink reads on all of it.
 */
const sail = `
uniform float u_wind;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

mat2 turn(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

// The height of the cloth: folds run down from the head, and the far edge flutters.
float cloth(vec2 p) {
  float t = u_time;
  vec2 q = turn(0.5) * p;
  float belly = noise(vec2(q.x * 0.7 - t * 0.5, q.y * 1.25 + t * 0.12) + 3.1);
  float folds = noise(vec2(q.x * 0.75 - t * 0.9 + 7.0, q.y * 4.2 + belly * 2.6));
  float fine = noise(vec2(q.x * 1.6 - t * 1.6, q.y * 9.0 + folds * 2.0));
  vec2 d = p - u_pointer * u_resolution / u_resolution.y;
  float gust = exp(-dot(d, d) * 5.0) * 0.22 * u_hover;
  float leech = smoothstep(0.75, 1.7, p.x) * (0.2 + u_wind);
  return belly * 1.05 + folds * (0.28 + 0.16 * u_wind) + fine * 0.05 + gust + sin(q.x * 13.0 - t * 9.0 + belly * 5.0) * 0.022 * leech;
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution.y;
  float e = 0.004;
  float h = cloth(p);
  vec2 slope = vec2(cloth(p + vec2(e, 0.0)) - h, cloth(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-slope * 0.55, 1.0));
  float light = smoothstep(0.18, 1.0, dot(n, normalize(vec3(-0.5, 0.62, 0.75))));

  vec3 base = u_colors[0];
  vec3 shade = base * vec3(0.97, 0.8, 0.66);
  vec3 glow = mix(base, vec3(1.0, 0.88, 0.62), 0.6);
  vec3 col = mix(shade, base, smoothstep(0.0, 0.55, light));
  col = mix(col, glow, smoothstep(0.62, 1.0, light) * 0.85);

  // Ripstop.
  vec2 s = p + n.xy * 0.035;
  vec2 g = abs(fract(s * 92.0) - 0.5);
  col *= 1.0 - 0.05 * smoothstep(0.43, 0.5, max(g.x, g.y));

  // Panels: where two overlap the cloth is darker, between two rows of holes.
  float px = 1.0 / u_resolution.y;
  vec2 c = turn(-0.16) * s;
  c.y += 0.05 * c.x * c.x;
  float seam = (fract(c.y / 0.235) - 0.5) * 0.235;
  col *= mix(vec3(1.0), vec3(0.985, 0.9, 0.82), smoothstep(0.0105 + px, 0.0105, abs(seam)));
  col *= mix(vec3(1.0), vec3(0.97, 0.86, 0.78), smoothstep(px * 1.6, 0.0, abs(abs(seam) - 0.0105)));
  float zigzag = (abs(fract(c.x * 70.0) - 0.5) * 2.0 - 0.5) * 0.0115;
  col = mix(col, glow, 0.6 * smoothstep(px * 1.7, 0.0, abs(seam - zigzag)) * step(abs(seam), 0.0105));

  // The print, wiped on from the left when it changes.
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 bend = n.xy * vec2(0.016 * u_resolution.y / u_resolution.x, 0.03);
  float ink = texture2D(u_texture, uv + bend).a * smoothstep(uv.x - 0.14, uv.x, u_textureAge * 1.7);
  col = mix(col, u_colors[1] + vec3(0.15, 0.09, 0.06) * pow(light, 5.0), ink * 0.97);

  col += grain(gl_FragCoord.xy) * 0.02;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

/** What the 2D canvas calls each CSS font-stretch. */
const stretches: [number, CanvasFontStretch][] = [
  [50, "ultra-condensed"],
  [62.5, "extra-condensed"],
  [75, "condensed"],
  [87.5, "semi-condensed"],
  [100, "normal"],
  [112.5, "semi-expanded"],
  [125, "expanded"],
  [150, "extra-expanded"],
  [200, "ultra-expanded"],
]

/** Draws one line of text as large as fits in `box`, centred on its height, in `element`'s font. */
function printText(context: CanvasRenderingContext2D, text: string, element: Element, box: { x: number; y: number; width: number; height: number }) {
  const style = getComputedStyle(element)
  const tracking = (Number.parseFloat(style.letterSpacing) || 0) / Number.parseFloat(style.fontSize)
  const stretch = Number.parseFloat(style.fontStretch) || 100
  const setSize = (size: number) => {
    context.font = `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`
    // Setting the font resets the stretch, so it comes after. Older browsers have neither.
    if ("fontStretch" in context) context.fontStretch = stretches.filter(([percent]) => percent <= stretch).at(-1)?.[1] ?? "normal"
    if ("letterSpacing" in context) context.letterSpacing = `${tracking * size}px`
    return context.measureText(text)
  }
  const trial = setSize(200)
  const width = trial.actualBoundingBoxLeft + trial.actualBoundingBoxRight
  const height = trial.actualBoundingBoxAscent + trial.actualBoundingBoxDescent
  if (!width || !height) return
  const ink = setSize(200 * Math.min(box.width / width, box.height / height))
  context.fillText(
    text,
    box.x + ink.actualBoundingBoxLeft,
    box.y + box.height / 2 + (ink.actualBoundingBoxAscent - ink.actualBoundingBoxDescent) / 2
  )
}

/**
 * Current's shader backdrop of spinnaker cloth, filled by the wind, with
 * anything you like printed on it. Place it inside a `relative isolate`
 * container; it fills it and sits behind the content. The pointer pushes the
 * cloth. Decorative only (aria-hidden), so keep the printed words in the page
 * too. It pauses off screen; with reduced motion it is one still frame, and
 * without WebGL plain cloth.
 */
export function Sail({
  text,
  textRef,
  color = "--sail",
  ink = "--on-sail",
  wind = 14,
  className,
  style,
  ...props
}: ComponentProps<"div"> & {
  /** One line to print on the cloth, as large as fits. */
  text?: string
  /** The element to print in place of: the text fills its box and takes its font. Defaults to the whole cloth. */
  textRef?: RefObject<HTMLElement | null>
  /** The cloth: a CSS colour or token name. Light enough for `ink` to read on. */
  color?: string
  /** The print: a CSS colour or token name. */
  ink?: string
  /** Wind in knots, 0 to 30: how fast the cloth moves and how deep it folds. */
  wind?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const hoverTarget = useBackdropTarget(wrapRef)

  // Fonts load late: print nothing until they are in, or the first print is in the wrong face.
  const [fontsReady, setFontsReady] = useState(false)
  useEffect(() => {
    let current = true
    void document.fonts.ready.then(() => current && setFontsReady(true))
    return () => {
      current = false
    }
  }, [])

  // A new print comes with a gust.
  const [printed, setPrinted] = useState(text)
  const [gust, setGust] = useState(false)
  if (printed !== text) {
    setPrinted(text)
    setGust(true)
  }
  useEffect(() => {
    if (!gust) return
    const timer = window.setTimeout(() => setGust(false), 600)
    return () => window.clearTimeout(timer)
  }, [gust, printed])

  const running = useShader(canvasRef, sail, {
    colors: [color, ink],
    speed: wind * 0.022 + (gust ? 1.2 : 0),
    hoverTarget,
    uniforms: { u_wind: wind / 28 },
    texture: {
      key: fontsReady ? (text ?? "") : "",
      draw: (context) => {
        const wrap = wrapRef.current
        if (!wrap || !text || !fontsReady) return
        const target = textRef?.current
        if (!target) {
          const { clientWidth: width, clientHeight: height } = wrap
          printText(context, text, wrap, { x: width * 0.06, y: height * 0.1, width: width * 0.88, height: height * 0.8 })
          return
        }
        const from = wrap.getBoundingClientRect()
        const box = target.getBoundingClientRect()
        // Back to layout pixels, in case an ancestor is scaled.
        const unscale = wrap.clientWidth / (from.width || 1)
        printText(context, text, target, {
          x: (box.left - from.left) * unscale,
          y: (box.top - from.top) * unscale,
          width: box.width * unscale,
          height: box.height * unscale,
        })
      },
    },
  })

  const token = (value: string) => (value.startsWith("--") ? `var(${value})` : value)

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-slot="sail"
      data-running={running ? "" : undefined}
      data-printed={running && fontsReady && text ? "" : undefined}
      className={cn("group/sail pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-(--cloth)", className)}
      style={{ "--cloth": token(color), ...style } as CSSProperties}
      {...props}
    >
      {/* Still cloth, for no WebGL. */}
      <div className="absolute inset-0 bg-[linear-gradient(152deg,color-mix(in_oklab,var(--cloth)_65%,white),transparent_26%,transparent_44%,color-mix(in_oklab,var(--cloth)_70%,white)_52%,transparent_60%,transparent_78%,color-mix(in_oklab,var(--cloth)_65%,white))]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 group-data-running/sail:opacity-100"
      />
    </div>
  )
}
