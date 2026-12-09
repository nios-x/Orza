"use client"

import { useCallback, useEffect, useRef, useState, type ComponentProps } from "react"

import { usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"

/**
 * Text as water: a ripple travels out from the pointer and bends the letters
 * it passes, splitting their edges into the iris colours. It reads the text
 * from a texture drawn with the element's own font, so it matches the DOM
 * text exactly. One draw per frame, only while hovered or settling.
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
uniform vec2 u_pointer;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_strength;
uniform vec3 u_iris1;
uniform vec3 u_iris3;

void main() {
  vec2 uv = v_uv;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 d = (uv - u_pointer) * aspect;
  float dist = length(d);

  // A travelling ring, damped with distance.
  float wave = sin(dist * 34.0 - u_time * 7.0) * exp(-dist * 5.5);
  vec2 offset = normalize(d + 1e-5) / aspect * wave * 0.018 * u_strength;

  // Split the channels where the wave is, for an iridescent fringe.
  float split = 0.009 * u_strength * exp(-dist * 4.0) * abs(wave);
  float a = texture2D(u_text, uv + offset).a;
  float a1 = texture2D(u_text, uv + offset * 1.0 + vec2(split, 0.0)).a;
  float a3 = texture2D(u_text, uv + offset * 1.0 - vec2(split, 0.0)).a;
  vec4 base = texture2D(u_text, uv + offset);

  vec3 col = base.rgb;
  col = mix(col, u_iris1, max(a1 - a, 0.0));
  col = mix(col, u_iris3, max(a3 - a, 0.0));
  float alpha = max(a, max(a1, a3) * u_strength);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

const PAD = 24

/**
 * Current's water text: hover and the letters ripple out from the pointer,
 * edges splitting into the iris colours, then settle flat. Single line.
 * The real text stays in the DOM for screen readers, selection and search;
 * the canvas draws over it. Without WebGL, and with reduced motion, it is
 * plain text.
 */
export function RippleText({
  children,
  strength = 1,
  className,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  children: string
  /** How far the ripple bends the letters, 0–2. */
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
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false })
    if (!gl) return () => {}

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
      pointer: where("u_pointer"),
      resolution: where("u_resolution"),
      time: where("u_time"),
      strength: where("u_strength"),
      iris1: where("u_iris1"),
      iris3: where("u_iris3"),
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
      const [r1, g1, b1] = rgb("--iris-1")
      const [r3, g3, b3] = rgb("--iris-3")
      gl.uniform3f(u.iris1, r1, g1, b1)
      gl.uniform3f(u.iris3, r3, g3, b3)
    }

    let pointer = [0.5, 0.5]
    let target = 0
    let amount = 0
    let clock = 0
    let last = performance.now()
    let frame = 0

    const render = () => {
      gl.uniform2f(u.pointer, pointer[0], pointer[1])
      gl.uniform1f(u.time, clock)
      gl.uniform1f(u.strength, amount * strength)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    // Animate only while hovered or settling back to flat.
    const tick = (now: number) => {
      const delta = Math.min(now - last, 100) / 1000
      last = now
      clock += delta
      amount += (target - amount) * Math.min(1, delta * 5)
      render()
      frame = target > 0 || amount > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer = [(event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height]
      target = 1
      wake()
    }
    const onLeave = () => {
      target = 0
      wake()
    }

    // Fonts load asynchronously; skip if this run was torn down meanwhile
    // (for example, reduced motion switched on during hydration).
    let disposed = false
    void document.fonts.ready.then(() => {
      if (disposed) return
      draw2d()
      render()
      setRunning(true)
    })
    wrap.addEventListener("pointermove", onMove)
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
      wrap.removeEventListener("pointermove", onMove)
      wrap.removeEventListener("pointerleave", onLeave)
      sizeObserver.disconnect()
      themeObserver.disconnect()
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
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
