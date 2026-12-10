"use client"

import { useCallback, useEffect, useRef, useState, type ComponentProps } from "react"

import { claimContext, releaseContext } from "@/lib/orza-gl"
import { isPaused, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/** Drops alive at once, and how long one lasts, in seconds. */
const DROPS = 6
const LIFE = 1.7
/** Pixels the pointer travels between two drops. */
const TRAVEL = 110

/**
 * Text as water. Every drop sends one ring out through the letters: the ring
 * pushes them aside, and whatever part of a letter is under it turns to liquid
 * metal with an orange core. It reads the text from a texture drawn with the element's own font,
 * so it matches the DOM text exactly, and it draws only while a ring is moving.
 */
const vertex = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const fragment = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_text;
uniform vec2 u_resolution;
uniform float u_strength;
uniform vec3 u_sail;
uniform vec4 u_drops[${DROPS}]; // x, y, age, size

void main() {
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 push = vec2(0.0);
  float hot = 0.0;
  float across = 0.0;

  for (int i = 0; i < ${DROPS}; i++) {
    vec4 drop = u_drops[i];
    float left = 1.0 - drop.z / float(${LIFE});
    if (drop.w <= 0.0 || left <= 0.0) continue;
    vec2 d = (v_uv - drop.xy) * aspect;
    float dist = length(d);
    float radius = drop.z * 3.4;
    float from = dist - radius;
    // The push: one wave riding on the ring.
    float ride = exp(-from * from * 16.0) * left * drop.w;
    push += d / (dist + 1e-4) * sin(from * 9.0) * ride * 0.16;
    // The ring itself, thinner as it goes, with a hard edge.
    float width = 0.34 * left * drop.w;
    float on = smoothstep(width, width - 0.03, abs(from)) * step(0.02, width);
    if (on > hot) {
      hot = on;
      across = from / max(width, 0.001);
    }
  }

  vec4 ink = texture2D(u_text, v_uv + push / aspect * u_strength);
  // Across the ring: bright on the leading side, dark on the trailing one, orange between.
  float shine = smoothstep(-1.0, 0.9, across);
  vec3 metal = mix(vec3(0.1, 0.1, 0.12), vec3(0.82, 0.82, 0.86), shine);
  metal = mix(metal, u_sail * (0.72 + 0.5 * shine), smoothstep(0.95, 0.5, abs(across + 0.05)));
  gl_FragColor = vec4(mix(ink.rgb, metal, hot) * ink.a, ink.a);
}
`

const PAD = 24

/**
 * Current's water text: a ring of liquid metal runs out through the letters,
 * bending them as it passes, and leaves them flat and inked again. One drop
 * falls when the text comes into view; after that they follow the pointer, and
 * a press makes a bigger one. Single line. The real text stays in the DOM for
 * screen readers, selection and search; the canvas draws over it. Without
 * WebGL, and with reduced motion, it is plain text.
 */
export function RippleText({
  children,
  strength = 1,
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  children: string
  /** How far the rings push the letters, 0–2. */
  strength?: number
}) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const baselineRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [running, setRunning] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  const start = useCallback(() => {
    const wrap = wrapRef.current
    const text = textRef.current
    const baseline = baselineRef.current
    const canvas = canvasRef.current
    if (!wrap || !text || !baseline || !canvas) return () => {}
    const gl = claimContext(canvas)
    if (!gl || gl.isContextLost()) return () => {}

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
    }
    const vs = compile(gl.VERTEX_SHADER, vertex)
    const fs = compile(gl.FRAGMENT_SHADER, fragment)
    const program = gl.createProgram()
    if (!vs || !fs || !program) return () => {}
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {}
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    const where = (name: string) => gl.getUniformLocation(program, name)
    const u = {
      resolution: where("u_resolution"),
      strength: where("u_strength"),
      sail: where("u_sail"),
      drops: where("u_drops[0]"),
    }

    // Draw the text into a 2D canvas with the element's own font and colour,
    // on its real baseline, so the shader starts from an exact copy.
    const paint = document.createElement("canvas")
    const probe = paint.getContext("2d")!
    const rgb = (token: string) => {
      probe.fillStyle = getComputedStyle(wrap).getPropertyValue(token).trim() || "#000000"
      const n = Number.parseInt(String(probe.fillStyle).slice(1), 16)
      return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const
    }
    const draw2d = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      // Layout sizes, not client rects: a scaled ancestor (such as a gallery
      // tile) must not shrink the texture under an unscaled font.
      const style = getComputedStyle(text)
      const width = Math.ceil((wrap.offsetWidth + PAD * 2) * ratio)
      const height = Math.ceil((wrap.offsetHeight + PAD * 2) * ratio)
      canvas.width = paint.width = width
      canvas.height = paint.height = height
      gl.viewport(0, 0, width, height)
      const ctx = paint.getContext("2d")!
      ctx.scale(ratio, ratio)
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      ctx.letterSpacing = style.letterSpacing
      ctx.fillStyle = getComputedStyle(wrap).color
      ctx.textBaseline = "alphabetic"
      // The wrapper is positioned, so offsets are relative to it.
      ctx.fillText(children, PAD + text.offsetLeft, PAD + baseline.offsetTop)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint)
      gl.uniform2f(u.resolution, width, height)
      gl.uniform3f(u.sail, ...rgb("--sail"))
    }

    // x, y, age and size of each drop; the oldest gives way to a new one.
    const drops = new Float32Array(DROPS * 4)
    let next = 0
    let last = performance.now()
    let frame = 0

    const render = () => {
      gl.uniform4fv(u.drops, drops)
      gl.uniform1f(u.strength, strength)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    // Runs only while a ring is still going out.
    const tick = (now: number) => {
      const delta = Math.min(now - last, 100) / 1000
      last = now
      let alive = false
      for (let i = 0; i < drops.length; i += 4) {
        if (drops[i + 3] <= 0) continue
        if (!isPaused(wrap)) drops[i + 2] += delta
        if (drops[i + 2] >= LIFE) drops[i + 3] = 0
        else alive = true
      }
      render()
      frame = alive ? requestAnimationFrame(tick) : 0
    }
    const drop = (x: number, y: number, size: number) => {
      drops.set([x, y, 0, size], next * 4)
      next = (next + 1) % DROPS
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    let travelled: { x: number; y: number } | null = null
    const onPointer = (event: PointerEvent) => {
      const pressed = event.type === "pointerdown"
      if (!pressed && travelled && Math.hypot(event.clientX - travelled.x, event.clientY - travelled.y) < TRAVEL) return
      travelled = { x: event.clientX, y: event.clientY }
      const box = canvas.getBoundingClientRect()
      drop((event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height, pressed ? 1.5 : 1)
    }
    const onLeave = () => {
      travelled = null
    }

    // The first drop falls near the start of the line, once it can be seen.
    const viewObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      viewObserver.disconnect()
      drop(0.12, 0.45, 1.2)
    })

    // Fonts load asynchronously; skip if this run was torn down meanwhile
    // (for example, reduced motion switched on during hydration).
    let disposed = false
    void document.fonts.ready.then(() => {
      if (disposed) return
      draw2d()
      render()
      setRunning(true)
      viewObserver.observe(wrap)
    })
    wrap.addEventListener("pointermove", onPointer)
    wrap.addEventListener("pointerdown", onPointer)
    wrap.addEventListener("pointerleave", onLeave)
    const sizeObserver = new ResizeObserver(() => {
      draw2d()
      render()
    })
    sizeObserver.observe(wrap)
    const themeObserver = new MutationObserver(() => {
      draw2d()
      render()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      viewObserver.disconnect()
      wrap.removeEventListener("pointermove", onPointer)
      wrap.removeEventListener("pointerdown", onPointer)
      wrap.removeEventListener("pointerleave", onLeave)
      sizeObserver.disconnect()
      themeObserver.disconnect()
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      releaseContext(canvas, gl)
      setRunning(false)
    }
  }, [children, strength])

  useEffect(() => {
    if (reduceMotion) return
    return start()
  }, [start, reduceMotion])

  return (
    <span
      ref={wrapRef}
      data-slot="ripple-text"
      data-running={running ? "" : undefined}
      className={cn("group/ripple relative inline-block whitespace-nowrap", className)}
      {...props}
    >
      {/* The real text: read by screen readers and selectable; transparent while the canvas draws it. */}
      <span ref={textRef} className="group-data-running/ripple:text-transparent">
        {children}
        <span ref={baselineRef} aria-hidden className="inline-block size-0 align-baseline" />
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute opacity-0 group-data-running/ripple:opacity-100"
        style={{ inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)` }}
      />
    </span>
  )
}
