"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/orza-utils"

/**
 * A Deck block rendered at desktop width in a same-origin frame, scaled to
 * fit its container, so its breakpoints see 1280px wherever it is shown.
 *
 * `fit="content"` sizes the frame to the block's height (docs pages);
 * `fit="crop"` fills the container from the top (gallery tiles).
 *
 * The frame follows the page: it copies the `light` class from the parent
 * <html>, and `data-orza-paused` from the nearest tile stage, so the block
 * switches theme and pauses its loops along with everything else.
 */
export function BlockFrame({
  src,
  title,
  width = 1280,
  fit = "content",
  className,
}: {
  src: string
  title: string
  width?: number
  fit?: "content" | "crop"
  className?: string
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0)
  const [height, setHeight] = useState(720)
  const [loaded, setLoaded] = useState(false)

  // Scale to the container's width.
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    observer.observe(box)
    return () => observer.disconnect()
  }, [width])

  // A frame can finish loading before hydration, so check once on mount.
  useEffect(() => {
    const doc = frameRef.current?.contentDocument
    if (doc && doc.readyState === "complete" && doc.URL !== "about:blank") setLoaded(true)
  }, [])

  // Once loaded: follow the block's height, the theme and the pause state.
  useEffect(() => {
    const frame = frameRef.current
    const doc = frame?.contentDocument
    const view = frame?.contentWindow as (Window & typeof globalThis) | null
    if (!loaded || !frame || !doc || !view) return

    const root = doc.documentElement
    const content = doc.querySelector<HTMLElement>("[data-preview]")
    const stage = frame.closest<HTMLElement>("[data-slot='tile-stage']")

    const sync = () => {
      root.classList.toggle("light", document.documentElement.classList.contains("light"))
      root.toggleAttribute("data-orza-paused", stage?.hasAttribute("data-orza-paused") ?? false)
    }
    sync()
    const attributes = new MutationObserver(sync)
    attributes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    if (stage) attributes.observe(stage, { attributes: true, attributeFilter: ["data-orza-paused"] })

    // The frame's own ResizeObserver, so it runs with the frame's rendering.
    const sizes = new view.ResizeObserver(() => {
      if (content) setHeight(Math.ceil(content.getBoundingClientRect().height))
    })
    if (content && fit === "content") sizes.observe(content)

    return () => {
      attributes.disconnect()
      sizes.disconnect()
    }
  }, [loaded, fit])

  return (
    <div
      ref={boxRef}
      data-slot="block-frame"
      className={cn("relative w-full overflow-hidden", fit === "crop" && "h-full", className)}
      style={fit === "content" ? { height: scale ? height * scale : undefined, aspectRatio: scale ? undefined : "16 / 9" } : undefined}
    >
      <iframe
        ref={frameRef}
        src={src}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={cn(
          "absolute top-0 left-0 origin-top-left border-0 bg-background transition-opacity duration-150",
          loaded && scale ? "opacity-100" : "opacity-0"
        )}
        style={{
          width,
          height: fit === "content" ? height : scale ? `${100 / scale}%` : "100%",
          scale: scale || 1,
        }}
      />
    </div>
  )
}
