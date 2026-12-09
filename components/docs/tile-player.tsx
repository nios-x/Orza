"use client"

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"

/**
 * Gallery playback (DESIGN.md, Motion): a tile mounts its demo only once it
 * is near the viewport, then plays while hovered and pauses on mouse leave.
 * On touch screens it plays while in view. Each hover remounts the demo, so
 * one-shot effects such as Reveal or Number Ticker play again.
 *
 * Pausing uses `data-orza-paused`, which orza's looping components honour.
 */
export function TilePlayer({
  stage,
  stageClassName,
  className,
  replay = true,
  children,
}: {
  stage: ReactNode
  /** Remount the demo on each hover so one-shot effects play again. */
  replay?: boolean
  stageClassName?: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const canHover = window.matchMedia("(hover: hover)").matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
        if (!canHover) setPlaying(entry.isIntersecting)
      },
      { rootMargin: "200px 0px" }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      data-playing={playing ? "" : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return
        setPlaying(true)
        if (replay) setRun((value) => value + 1)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setPlaying(false)
      }}
      className={className}
    >
      <div inert data-slot="tile-stage" data-orza-paused={playing ? undefined : ""} className={stageClassName}>
        {inView ? <Fragment key={run}>{stage}</Fragment> : null}
      </div>
      {children}
    </article>
  )
}
