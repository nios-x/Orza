"use client"

import { PauseIcon, PlayIcon } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react"

import { useSail } from "@/components/site/home/sail-state"
import { useCopy } from "@/components/site/home/use-copy"
import { isPaused, usePrefersReducedMotion } from "@/lib/orza-motion"
import { cn } from "@/lib/orza-utils"
import { Button } from "@/registry/orza/ui/button"
import { Sail } from "@/registry/orza/ui/sail"

/** The names along the foot of the sail, and the tour: one lap, then it rests on the first. */
const picks = ["sail", "dock", "toast", "compass", "sonar-button", "pricing", "quicksilver", "build-log"]
const TOUR_MS = 3400

const footLink =
  "flex min-h-11 cursor-pointer items-center border-b-3 border-transparent decoration-2 underline-offset-6 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare"

/**
 * The homepage is one install command, printed on a sail. Its last word is the
 * component you choose, as large as the cloth allows. The word is also real
 * text in the same place: it shows without WebGL, and is what screen readers
 * get.
 */
export function SailHero({ header, title, lead }: { header: ReactNode; title: string; lead: string }) {
  const { entries, entry, print, wind } = useSail()
  const sectionRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLParagraphElement>(null)
  const inView = useRef(true)
  const [copied, copy] = useCopy()
  // Until someone chooses, the tour plays unless they prefer reduced motion.
  const [choice, setChoice] = useState<"play" | "stop">()
  const reduceMotion = usePrefersReducedMotion()
  const touring = choice ? choice === "play" : !reduceMotion
  const command = `npx shadcn@latest add @orza/${entry.registry}`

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
      if (!inView.current || isPaused(sectionRef.current)) return
      step += 1
      print(picks[step % picks.length])
      if (step === picks.length) setChoice("stop")
    }, TOUR_MS)
    return () => clearInterval(timer)
  }, [touring, print])

  /** Anyone using the hero takes over from the tour. */
  const takeOver = (event: SyntheticEvent) => {
    if (touring && !(event.target as Element).closest("[data-tour-control]")) setChoice("stop")
  }

  return (
    <section
      ref={sectionRef}
      id="sail"
      aria-labelledby="hero-title"
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
      onFocusCapture={takeOver}
      className="on-cloth relative isolate flex min-h-[max(680px,100svh)] flex-col overflow-hidden px-(--gutter) pb-5 text-primary"
    >
      <Sail text={entry.registry} textRef={wordRef} wind={wind} className="peer/sail" />
      {header}

      <p className="mt-[clamp(12px,2vw,28px)] font-sail text-[clamp(21px,3.6vw,52px)] leading-[1.1] font-bold tracking-[-0.035em]">
        npx shadcn@latest add @orza/
      </p>
      <p
        ref={wordRef}
        data-slot="printed-word"
        className="my-[clamp(4px,1vw,14px)] flex min-h-[clamp(130px,min(28vw,36svh),400px)] flex-auto items-center overflow-hidden font-sail text-[clamp(38px,11vw,190px)] leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap font-stretch-expanded peer-data-printed/sail:text-transparent"
      >
        {entry.registry}
      </p>

      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-5 pb-5.5">
        <div className="flex max-w-155 flex-[1_1_320px] flex-col gap-3">
          <h1 id="hero-title" className="font-sail text-[clamp(27px,2.9vw,42px)] leading-[1.06] font-bold tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="max-w-[52ch] text-[17px] leading-6.5 font-medium text-pretty">{lead}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button variant="flare" size="lg" className="h-15 min-w-46 px-7.5 text-[17px] font-semibold" onClick={() => copy(command)}>
            {copied ? "Copied" : "Copy command"}
          </Button>
          <span role="status" className="sr-only">
            {copied ? `Copied ${command}` : ""}
          </span>
          <Link
            href="#setup"
            className="flex min-h-11 items-center rounded-sm text-[17px] font-semibold decoration-2 underline-offset-5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
          >
            Set up the registry
          </Link>
        </div>
      </div>

      <div
        role="group"
        aria-label="Print another name on the sail"
        className="flex flex-wrap items-center gap-x-6.5 border-t-2 border-primary pt-1.5 font-sail text-[17px] font-semibold tracking-[-0.01em]"
      >
        {picks.map((slug) => {
          const pick = entries.find((item) => item.slug === slug)
          return pick ? (
            <button
              key={slug}
              type="button"
              aria-pressed={slug === entry.slug}
              onClick={() => print(slug)}
              className={cn(footLink, "aria-pressed:border-primary aria-pressed:no-underline")}
            >
              {pick.registry}
            </button>
          ) : null
        })}
        <Link href="#all" className={footLink}>
          and {entries.length - picks.length} more
        </Link>
        <button
          type="button"
          data-tour-control
          aria-label={touring ? "Pause the tour" : "Play the tour"}
          onClick={() => setChoice(touring ? "stop" : "play")}
          className="ml-auto grid size-11 cursor-pointer place-items-center rounded-md hover:bg-flare-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-flare [&>svg]:size-4.5 [&>svg]:fill-current"
        >
          {touring ? <PauseIcon aria-hidden strokeWidth={0} /> : <PlayIcon aria-hidden strokeWidth={0} />}
        </button>
      </div>
    </section>
  )
}
