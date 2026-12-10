"use client"

import { ArrowDownIcon, ArrowUpIcon, PauseIcon, PlayIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react"

import { LazyDemo } from "@/components/demos/lazy"
import { BlockFrame } from "@/components/docs/block-frame"
import type { DemoSummary } from "@/components/docs/demo-stage"
import { NameWheel } from "@/components/site/home/name-wheel"
import type { FamilySlug } from "@/lib/docs/types"
import { isPaused, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"
import { Aurora } from "@/registry/orza/ui/aurora"
import { Bioluminescence } from "@/registry/orza/ui/bioluminescence"
import { Button } from "@/registry/orza/ui/button"
import { QuicksilverButton } from "@/registry/orza/ui/quicksilver-button"
import { Silk } from "@/registry/orza/ui/silk"

export type HeroEntry = DemoSummary & { registry: string; family: FamilySlug }

/** What the cloth is dyed for each family. Tokens, shadow to highlight. */
const dyes: Record<FamilySlug, readonly string[]> = {
  hull: ["--silk-1", "--silk-2", "--silk-3", "--silk-4"],
  rigging: ["--aurora-1", "--aurora-3", "--aurora-4", "--silk-4"],
  current: ["--silk-1", "--silk-2", "--silk-3", "--silk-4"],
  deck: ["--aurora-1", "--aurora-3", "--silk-4", "--silk-2"],
  signal: ["--aurora-1", "--aurora-2", "--silk-3", "--silk-4"],
  logbook: ["--aurora-1", "--aurora-2", "--aurora-3", "--aurora-4"],
}

/** Shaders that take the stage themselves. Silk is the cloth that is always there. */
const backdrops: Record<string, ReactNode> = {
  aurora: <Aurora />,
  bioluminescence: <Bioluminescence />,
}

/** One lap, then it rests where it began: a piece from each family, with the shaders between. */
const tour = ["silk", "sonar-button", "dock", "aurora", "flip-text", "pricing", "bioluminescence", "build-log"]
const TOUR_MS = 3600
/** Wait for the wheel to settle on a name before loading its demo. */
const SETTLE_MS = 180
/** How long the cloth moves faster after a change. */
const STIR_MS = 700

/** Shows a demo at `zoom`, or smaller if it is taller than the sheet, so all of it is always in view. */
function FitHeight({ maxWidth, zoom = 1, children }: { maxWidth?: number; zoom?: number; children: ReactNode }) {
  const roomRef = useRef<HTMLDivElement>(null)
  const demoRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(zoom)

  useEffect(() => {
    const room = roomRef.current
    const demo = demoRef.current
    if (!room || !demo) return
    const observer = new ResizeObserver(() => setScale(Math.min(zoom, room.clientHeight / Math.max(1, demo.offsetHeight))))
    observer.observe(room)
    observer.observe(demo)
    return () => observer.disconnect()
  }, [zoom])

  return (
    <div ref={roomRef} className="flex size-full items-center justify-center">
      {/* No scale at all at 1: any value would trap the demo's fixed elements, such as toasts. */}
      <div
        ref={demoRef}
        className="flex shrink-0 justify-center"
        style={{ width: `${100 / Math.max(1, zoom)}%`, maxWidth, scale: scale === 1 ? undefined : scale }}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * The homepage is one install command. Its last word is a wheel of every
 * component; whatever is in that slot is on the stage above. A shader fills
 * the stage itself, and anything else comes up on a sheet of the page, over
 * cloth dyed for its family.
 */
export function CommandHero({ entries, title, lead }: { entries: HeroEntry[]; title: string; lead: string }) {
  const indexOf = useCallback((slug: string) => entries.findIndex((entry) => entry.slug === slug), [entries])
  const [index, setIndex] = useState(() => Math.max(0, indexOf(tour[0])))
  const [settled, setSettled] = useState(index)
  const [stirred, setStirred] = useState(0)
  const [copied, setCopied] = useState(false)
  // Until someone chooses, the tour plays unless they prefer reduced motion.
  const [choice, setChoice] = useState<"play" | "stop">()
  const reduceMotion = usePrefersReducedMotion()
  const touring = choice ? choice === "play" : !reduceMotion

  const sectionRef = useRef<HTMLElement>(null)
  const held = useRef(false)
  const inView = useRef(true)

  const entry = entries[index]
  const command = `npx shadcn@latest add @orza/${entry.registry}`

  const select = useCallback((next: number) => {
    setIndex(next)
    setCopied(false)
    setStirred((count) => count + 1)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setSettled(index), SETTLE_MS)
    return () => clearTimeout(timer)
  }, [index])

  useEffect(() => {
    if (!stirred) return
    const timer = setTimeout(() => setStirred(0), STIR_MS)
    return () => clearTimeout(timer)
  }, [stirred])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([view]) => (inView.current = view.isIntersecting), { threshold: 0.4 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!touring) return
    let step = 0
    const timer = setInterval(() => {
      if (held.current || !inView.current || isPaused(sectionRef.current)) return
      step += 1
      select(indexOf(tour[step % tour.length]))
      if (step === tour.length) setChoice("stop")
    }, TOUR_MS)
    return () => clearInterval(timer)
  }, [touring, select, indexOf])

  /** Anyone using the hero takes over from the tour. */
  const takeOver = (event: SyntheticEvent) => {
    if (touring && !(event.target as Element).closest("[data-tour-control]")) setChoice("stop")
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      return
    }
    setCopied(true)
    setStirred((count) => count + 1)
  }

  // The sheet keeps the last component while it slides away under a shader.
  const shown = entries[settled]
  const isShader = shown.slug === "silk" || shown.slug in backdrops
  const [onSheet, setOnSheet] = useState<HeroEntry>()
  if (!isShader && onSheet !== shown) setOnSheet(shown)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
      onFocusCapture={takeOver}
      className={cn(
        "@container flex min-h-[calc(100svh-56px)] flex-col-reverse",
        // --type: the longest name, quicksilver-button, just fits on the line.
        "[--type:calc(min(100cqw-32px,1152px)/14.5)] sm:[--type:calc(min(100cqw-48px,1152px)/27.7)]",
        "[--lead:0] [--row:calc(var(--type)*1.5)] lg:[--lead:2]"
      )}
    >
      <div className="mx-auto w-full max-w-page px-4 pt-6 pb-8 sm:px-6 lg:py-8">
        <div className="grid grid-cols-[max-content_minmax(0,1fr)] lg:grid-rows-[calc(var(--row)*2)_var(--row)_calc(var(--row)*2)] sm:grid-cols-[max-content_max-content_minmax(0,1fr)]">
          <div className="col-span-full flex flex-col gap-2 pb-6 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:pr-10">
            <h1 id="hero-title" className="text-headline-sm text-balance text-primary xl:text-headline-md">
              {title}
            </h1>
            <p className="max-w-[60ch] text-body-md text-pretty text-secondary xl:text-body-lg">{lead}</p>
          </div>

          <code className="col-span-full font-mono text-[length:var(--type)] leading-(--row) whitespace-pre text-tertiary sm:col-span-1 lg:row-start-2">
            {"npx shadcn@latest add "}
          </code>
          <code className="font-mono text-[length:var(--type)] leading-(--row) font-medium text-primary lg:row-start-2">@orza/</code>
          <NameWheel
            names={entries.map((item) => item.registry)}
            index={index}
            onIndexChange={select}
            onEnter={copy}
            className="h-[calc(var(--row)*3)] font-mono text-[length:var(--type)] font-medium lg:row-span-3 lg:row-start-1 lg:h-[calc(var(--row)*5)]"
          />

          <div className="col-span-full flex flex-wrap items-center gap-x-3 gap-y-3 pt-6 lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:self-end lg:pt-0 lg:pr-10">
            <QuicksilverButton size="lg" onClick={copy}>
              <span className="grid justify-items-center [&>*]:[grid-area:1/1]">
                <span className={cn(copied && "invisible")}>Copy command</span>
                <span className={cn(!copied && "invisible")}>Copied</span>
              </span>
            </QuicksilverButton>
            <span role="status" className="sr-only">
              {copied ? `Copied ${command}` : ""}
            </span>
            <Button variant="ghost" size="lg" asChild>
              <Link href={`/components/${entry.slug}`} aria-label={`Open docs for ${entry.name}`}>
                Open docs
              </Link>
            </Button>
            <div className="ml-auto flex items-center">
              <Button variant="ghost" size="icon" aria-label="Previous component" disabled={index === 0} onClick={() => select(index - 1)}>
                <ArrowUpIcon aria-hidden strokeWidth={1.5} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Next component"
                disabled={index === entries.length - 1}
                onClick={() => select(index + 1)}
              >
                <ArrowDownIcon aria-hidden strokeWidth={1.5} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                data-tour-control
                aria-label={touring ? "Pause the tour" : "Play the tour"}
                onClick={() => setChoice(touring ? "stop" : "play")}
              >
                {touring ? <PauseIcon aria-hidden strokeWidth={1.5} /> : <PlayIcon aria-hidden strokeWidth={1.5} />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div
        data-slot="hero-stage"
        onPointerEnter={() => (held.current = true)}
        onPointerLeave={() => (held.current = false)}
        className="relative isolate min-h-85 flex-1 overflow-hidden bg-background"
      >
        <Silk colors={dyes[entry.family]} scale={1.2} speed={stirred ? 5 : 1} />
        <AnimatePresence>
          {backdrops[shown.slug] ? (
            <motion.div
              key={shown.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.7 }}
              className="pointer-events-none absolute inset-0 -z-10 bg-background"
            >
              {backdrops[shown.slug]}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* The sheet: page colour, square, flush with the page below and to the right, its left edge on the names. */}
        <div
          inert={isShader}
          data-slot="hero-sheet"
          data-orza-paused={isShader ? "" : undefined}
          className={cn(
            "absolute top-14 right-0 bottom-0 left-10 bg-background transition-[translate,visibility] duration-700 ease-reveal motion-reduce:transition-none sm:left-24 lg:top-20",
            "lg:left-[calc(max(24px,(100cqw-1152px)/2)+var(--type)*16.8)]",
            isShader && "invisible translate-y-full"
          )}
        >
          {onSheet ? (
            <div key={onSheet.slug} className={cn("size-full motion-safe:animate-fade-in", onSheet.kind !== "block" && "p-6 lg:p-8")}>
              {onSheet.kind === "block" ? (
                <BlockFrame src={`/preview/${onSheet.slug}/${onSheet.demo}`} title={`${onSheet.name} preview`} fit="crop" />
              ) : (
                <FitHeight maxWidth={onSheet.tile?.width} zoom={onSheet.family === "hull" ? 1.2 : 1}>
                  <LazyDemo component={onSheet.slug} demo={onSheet.demo} />
                </FitHeight>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
