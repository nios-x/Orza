"use client"

import { useEffect, useState, type RefObject } from "react"

import { isPaused, usePrefersReducedMotion } from "@/lib/orza-motion"

/**
 * A tiny WebGL runner for orza's shader components: one full-screen triangle,
 * one fragment shader, no dependencies.
 *
 * Every shader gets these uniforms:
 *   u_time        seconds since start (frozen under reduced motion)
 *   u_resolution  canvas size in device pixels
 *   u_pointer     pointer position, 0–1 across the canvas, y up
 *   u_hover       0–1, eased towards 1 while the pointer is over the element
 *   u_iris1..4    orza's iris tokens as RGB, re-read when the theme changes
 *   u_ink         the primary token as RGB
 *   u_dark        1 in the dark theme, else 0
 *
 * It renders only while the canvas is on screen, the tab is visible and no
 * ancestor has data-orza-paused. With reduced motion it draws one still frame.
 */

export type Uniforms = Record<string, number | readonly number[]>

const vertex = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`

const header = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_hover;
uniform vec3 u_iris1;
uniform vec3 u_iris2;
uniform vec3 u_iris3;
uniform vec3 u_iris4;
uniform vec3 u_ink;
uniform float u_dark;
`

/** Reads a CSS colour token as linear 0–1 RGB, using a 2D canvas to normalise it. */
function readColour(element: Element, token: string, probe: CanvasRenderingContext2D) {
  const value = getComputedStyle(element).getPropertyValue(token).trim() || "#000000"
  probe.fillStyle = "#000000"
  probe.fillStyle = value
  const hex = String(probe.fillStyle)
  const match = hex.match(/^#([0-9a-f]{6})$/i)
  if (match) {
    const n = Number.parseInt(match[1], 16)
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
  }
  const parts = hex.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0]
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255]
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Runs `fragment` on `canvasRef`. Returns true once WebGL is running, so the
 * component can hide its CSS fallback. `uniforms` is read every frame: keep
 * live values in refs and return them from it.
 */
export function useShader(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  fragment: string,
  {
    uniforms,
    maxPixelRatio = 1.5,
    hoverTarget,
  }: {
    uniforms?: () => Uniforms
    maxPixelRatio?: number
    /** The element whose hover drives u_hover and u_pointer. Defaults to the canvas's parent. */
    hoverTarget?: RefObject<HTMLElement | null>
  } = {}
) {
  const [running, setRunning] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true })
    const probe = document.createElement("canvas").getContext("2d")
    if (!gl || !probe) return

    const vs = compile(gl, gl.VERTEX_SHADER, vertex)
    const fs = compile(gl, gl.FRAGMENT_SHADER, header + fragment)
    const program = gl.createProgram()
    if (!vs || !fs || !program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    // One triangle that covers the viewport.
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const locations = new Map<string, WebGLUniformLocation | null>()
    const set = (name: string, value: number | readonly number[]) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
      const location = locations.get(name)
      if (!location) return
      if (typeof value === "number") gl.uniform1f(location, value)
      else if (value.length === 2) gl.uniform2f(location, value[0], value[1])
      else if (value.length === 3) gl.uniform3f(location, value[0], value[1], value[2])
      else if (value.length === 4) gl.uniform4f(location, value[0], value[1], value[2], value[3])
    }

    // Theme colours, re-read when <html> changes class.
    const readTheme = () => {
      ;[1, 2, 3, 4].forEach((n) => set(`u_iris${n}`, readColour(canvas, `--iris-${n}`, probe)))
      set("u_ink", readColour(canvas, "--primary", probe))
      set("u_dark", document.documentElement.classList.contains("dark") ? 1 : 0)
    }
    readTheme()
    const themeObserver = new MutationObserver(() => {
      readTheme()
      if (reduceMotion) draw()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    // Size in device pixels, capped so big canvases stay cheap.
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, maxPixelRatio)
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio))
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      set("u_resolution", [width, height])
    }
    const sizeObserver = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw()
    })
    sizeObserver.observe(canvas)
    resize()

    // Pointer and hover, eased so u_hover never jumps.
    const target = hoverTarget?.current ?? canvas.parentElement ?? canvas
    const pointer = [0.5, 0.5]
    let hovering = false
    let hover = 0
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer[0] = (event.clientX - box.left) / box.width
      pointer[1] = 1 - (event.clientY - box.top) / box.height
    }
    const onEnter = () => (hovering = true)
    const onLeave = () => (hovering = false)
    target.addEventListener("pointermove", onMove)
    target.addEventListener("pointerenter", onEnter)
    target.addEventListener("pointerleave", onLeave)
    target.addEventListener("focusin", onEnter)
    target.addEventListener("focusout", onLeave)

    let visible = true
    const viewObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    viewObserver.observe(canvas)

    const start = performance.now()
    let frame = 0
    let last = start
    let clock = 0

    function draw() {
      set("u_time", clock)
      set("u_pointer", pointer)
      set("u_hover", hover)
      if (uniforms) for (const [name, value] of Object.entries(uniforms())) set(name, value)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop)
      const delta = Math.min(now - last, 100) / 1000
      last = now
      if (!visible || isPaused(canvas!)) return
      clock += delta
      hover += ((hovering ? 1 : 0) - hover) * Math.min(1, delta * 6)
      draw()
    }

    if (reduceMotion) {
      // One still frame, a little way in, so the pattern is not at its origin.
      clock = 4
      draw()
    } else {
      frame = requestAnimationFrame(loop)
    }
    setRunning(true)

    const onLost = (event: Event) => {
      event.preventDefault()
      cancelAnimationFrame(frame)
      setRunning(false)
    }
    canvas.addEventListener("webglcontextlost", onLost)

    return () => {
      cancelAnimationFrame(frame)
      themeObserver.disconnect()
      sizeObserver.disconnect()
      viewObserver.disconnect()
      target.removeEventListener("pointermove", onMove)
      target.removeEventListener("pointerenter", onEnter)
      target.removeEventListener("pointerleave", onLeave)
      target.removeEventListener("focusin", onEnter)
      target.removeEventListener("focusout", onLeave)
      canvas.removeEventListener("webglcontextlost", onLost)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
      setRunning(false)
    }
  }, [canvasRef, fragment, uniforms, maxPixelRatio, hoverTarget, reduceMotion])

  return running
}
